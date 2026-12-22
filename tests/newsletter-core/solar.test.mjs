// Generate real starters and exercise the Solar merge offline. The browser
// checks use a local image response and never connect to a mailing platform.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { execFileSync } from 'node:child_process';
import { render } from '@maizzle/framework';
import { chromium } from 'playwright-core';
import { JSDOM } from 'jsdom';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import matter from 'gray-matter';
import { normalizeNewsletterLinkTracking } from '../../lib/newsletter-core/link-tracking-metadata.mjs';

const read = name => readFileSync(new URL('../../templates/solar/' + name, import.meta.url), 'utf8');
const schema = JSON.parse(read('newsletter.schema.json'));
const manifest = JSON.parse(read('template.manifest.json'));
const validate = addFormats(new Ajv({ strict: false })).compile(schema);
const starter = (...args) => matter(execFileSync(process.execPath, [
  'scripts/generate-skeleton-from-schema.mjs', '--template', 'solar', '--items-per-section', '1', ...args,
], { encoding: 'utf8' })).data;
const base = starter();
const online = 'https://example.com/web/';
const action = { type: 'inline_cta', primaryAction: { label: 'Open the guide', url: { href: 'https://example.com/guide', label: 'Guide', category: 'software' } } };
const image = { src: 'https://example.com/screen.png', alt: 'Window with a map', caption: 'Map', link: 'https://example.com/map' };
const feature = { type: 'feature', items: [{ image, title: 'Map', description: 'Feature text' }] };
const text = { type: 'single-column', items: [{ description: 'One line.' }] };

async function merge(data) {
  assert.ok(validate(data), JSON.stringify(validate.errors));
  const locals = structuredClone(data);
  normalizeNewsletterLinkTracking(locals);
  return (await render(read('newsletter.html'), { maizzle: { locals, inlineCSS: true } })).html;
}

test('Solar starters match the schema and expose only the requested sections', () => {
  assert.ok(validate(base), JSON.stringify(validate.errors));
  assert.equal(Object.hasOwn(base, 'online_url'), false);
  assert.deepEqual(base.sections.map(s => s.type), ['single-column']);
  const all = starter('--sections', ...manifest.supportedSections);
  assert.ok(validate(all), JSON.stringify(validate.errors));
  assert.deepEqual(all.sections.map(s => s.type), manifest.supportedSections);
  for (const invalid of [
    { footer: {} }, { online_url: 'javascript:void(0)' },
    { sections: [{ type: 'image', items: [{ image: { src: image.src } }] }] },
    { sections: [{ type: 'inline_cta', primaryAction: { label: 'No URL' } }] },
    { sections: [{ type: 'ad-block', items: [{ adId: 'one', title: 'Duplicate copy' }] }] },
  ]) assert.equal(validate({ ...base, ...invalid }), false);
});

test('Solar omits the entire online row and preserves repeated sections and tracked links', async () => {
  const data = { ...base, sections: [text, action, { type: 'image', items: [{ image }] }, text, feature] };
  assert.doesNotMatch(await merge({ ...data, online_url: '' }), /View online/);
  const doc = new JSDOM(await merge(data)).window.document;
  const linked = new JSDOM(await merge({ ...data, online_url: online })).window.document;
  const rows = d => d.querySelector('h1').closest('table').parentElement.closest('table').rows;
  assert.equal(rows(linked).length, rows(doc).length + 1);
  assert.equal(linked.links[0].href, online);
  assert.equal(linked.links[0].textContent.trim(), 'View online');
  assert.equal(doc.links[0].textContent.trim(), action.primaryAction.label);
  assert.equal(doc.links[0].href, action.primaryAction.url.href);
  assert.deepEqual([...doc.images].map(i => [i.alt, i.closest('a').href]), [[image.alt, image.link], [image.alt, image.link]]);
  assert.deepEqual([...doc.querySelectorAll('.solar-copy')].map(e => e.textContent.trim()), ['One line.', 'One line.', 'Feature text']);
  assert.equal(doc.querySelectorAll('a[href="[unsubscribe]"]').length, 1);
  assert.doesNotMatch(await merge(base), /View online|\[object Object\]/);
});

test('Solar keeps shared edges, full images and a wrapping button at desktop and phone widths', async () => {
  const html = await merge({ ...base, title: 'A longer headline that wraps on a narrow screen',
    sections: [text, feature, { ...action, primaryAction: { ...action.primaryAction, label: 'A longer label that wraps onto another line on small screens' } }] });
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage();
    await page.route('**/*', route => route.request().resourceType() === 'image'
      ? route.fulfill({ contentType: 'image/svg+xml', body: '<svg xmlns="http://www.w3.org/2000/svg" width="600" height="400"/>' })
      : route.abort());
    await page.setContent(html);
    for (const width of [900, 390, 320]) {
      await page.setViewportSize({ width, height: 900 });
      const result = await page.evaluate(() => {
        const rect = selector => document.querySelector(selector).getBoundingClientRect();
        const img = rect('img');
        const left = rect('h1').left;
        const edges = ['.solar-copy', 'img', 'a[href$="guide"]', 'a[href="[unsubscribe]"]'].map(s => rect(s).left);
        // The image sits two pixels inside the shared frame edge.
        edges[1] -= 2;
        return { edges, left, w: document.documentElement.scrollWidth, ratio: img.width / img.height,
          stacked: rect('h3').top >= img.bottom, detail: rect('h3').left };
      });
      assert.equal(result.w, width);
      assert.ok(result.edges.every(x => Math.abs(x - result.left) <= 1), JSON.stringify(result));
      assert.ok(Math.abs(result.ratio - 1.5) < 0.01);
      assert.equal(result.stacked, width < 540);
      if (result.stacked) assert.ok(Math.abs(result.detail - result.left) <= 1);
    }
  } finally {
    await browser.close();
  }
});
