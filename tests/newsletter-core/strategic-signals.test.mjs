import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import matter from 'gray-matter';
import { JSDOM } from 'jsdom';

import { prepareNewsletterData } from '../../lib/newsletter-core/prepare-newsletter.mjs';
import { normalizeNewsletterLinkTracking } from '../../lib/newsletter-core/link-tracking-metadata.mjs';
import { injectStrategicSignalsShare, resolveStrategicSignalsPublication } from '../../lib/newsletter-core/strategic-signals-publication.mjs';
import { renderStrategicSignalsText } from '../../lib/newsletter-core/strategic-signals-text.mjs';

const repoRoot = fileURLToPath(new URL('../../', import.meta.url));
const templateName = 'nfl-strategic-signals';
const samplePath = path.join(repoRoot, 'templates', templateName, 'signals-w47-y25.md');
const sample = matter(readFileSync(samplePath, 'utf8')).data;
const quiet = { log() {}, warn() {} };

function tempDirectory(t) {
  const directory = mkdtempSync(path.join(tmpdir(), 'strategic-signals-'));
  t.after(() => rmSync(directory, { recursive: true, force: true }));
  return directory;
}

test('the schema starter validates, opens with a signal, and ends with the legal footer', () => {
  const starter = spawnSync(process.execPath, [
    'scripts/generate-skeleton-from-schema.mjs', '--template', templateName, '--minimal',
  ], { cwd: repoRoot, encoding: 'utf8' });
  assert.equal(starter.status, 0, starter.stderr);
  const draft = matter(starter.stdout.slice(starter.stdout.indexOf('---'))).data;
  assert.deepEqual(draft.sections.map(({ type }) => type), ['signal', 'share_this', 'community', 'email_footer']);
  assert.equal(draft.strategicSignals, undefined);
  assert.equal(draft.sections[1].shareUrl, undefined);
  assert.doesNotThrow(() => prepareNewsletterData(draft, { repoRoot, templateName, logger: quiet }));
});

test('missing source links, issue IDs, bad coverage, and misplaced legal footers fail preparation', () => {
  const textOnly = { ...sample, sections: sample.sections.filter(({ type }) => type !== 'ad-block') };
  const prepare = (issue) => prepareNewsletterData(issue, { repoRoot, templateName, logger: quiet });
  const withoutLink = structuredClone(textOnly);
  delete withoutLink.sections[0].link;
  assert.throws(() => prepare(withoutLink), /required property 'link'/);
  assert.throws(() => prepare({ ...textOnly, issueId: undefined }), /required property 'issueId'/);
  assert.throws(() => prepare({ ...textOnly, coverageStart: '2025-11-22' }), /coverageEnd/);
  assert.throws(() => prepare({ ...textOnly, sections: [...textOnly.sections].reverse() }), /open with a signal/);
});

test('canonical Markdown builds preserve HTML and text section order with and without an ad', (t) => {
  const directory = tempDirectory(t);
  const inventoryPath = path.join(directory, 'ads.json');
  const adId = sample.sections.find(({ type }) => type === 'ad-block').items[0].adId;
  const destination = 'https://example.com/offer';
  writeFileSync(inventoryPath, JSON.stringify([{
    id: adId,
    title: 'Buy a new clock',
    label: 'Clock Shop',
    copy: '<p>Art and readable sales copy.</p><ul><li>A loaded paper tray</li><li>A large clock face</li></ul>',
    link: { url: destination, label: 'Read the offer' },
    media: { type: 'image', src: 'https://example.com/clock.png', altText: 'Clock with printed ticket' },
  }]));
  const source = path.join(directory, 'issue.md');
  for (const withAd of [true, false]) {
    const issue = { ...sample, sections: sample.sections.filter(({ type }) => withAd || type !== 'ad-block') };
    writeFileSync(source, matter.stringify('', issue));
    const output = path.join(directory, withAd ? 'with-ad' : 'text-led');
    // Preview retains canonical validation and compilation. The inventory
    // fixture keeps the test independent of a sibling Editorial checkout.
    const result = spawnSync(process.execPath, [
      'scripts/build-newsletter.mjs', source, '--preview', '--no-open', `--output-dir=${output}`,
    ], { cwd: repoRoot, encoding: 'utf8', env: { ...process.env, NFL_EDITORIAL_ADS_PATH: inventoryPath } });
    assert.equal(result.status, 0, result.stdout + result.stderr);
    const outputStem = path.join(output, issue.issueId);
    const html = readFileSync(`${outputStem}.html`, 'utf8');
    const text = readFileSync(`${outputStem}.txt`, 'utf8');
    const document = new JSDOM(html).window.document;
    const slots = [...document.querySelectorAll('[data-content-slot]')].map((node) => node.dataset.contentSlot);
    assert.deepEqual(slots, ['masthead', ...issue.sections.map(({ type }) => type)]);
    const visibleText = text.replace(/\s+/g, ' ');
    let previousPosition = 0;
    for (const section of issue.sections.filter(({ type }) => type === 'signal')) {
      const position = visibleText.indexOf(section.title);
      assert.ok(position > previousPosition, section.title);
      previousPosition = position;
      assert.ok(text.split('\n').includes(section.link.href));
      const anchor = document.querySelector(`a[href="${section.link.href}"]`);
      assert.equal(anchor.textContent.trim(), section.linkText);
      assert.equal(anchor.dataset.linkCategory, section.link.category);
    }
    assert.match(text, /- Visual layouts tailored to a query/);
    assert.match(text, /Why it matters\n/);
    assert.equal(document.querySelector('[data-content-slot=share_this] a'), null);
    assert.equal(document.querySelector('[data-content-slot=community] a').getAttribute('href'), 'https://patreon.com/nearfuturelaboratory');
    assert.match(text, /https:\/\/patreon\.com\/nearfuturelaboratory/);
    assert.equal(document.querySelector('[data-content-slot=email_footer] a').getAttribute('href'), '[unsubscribe]');
    assert.match(text, /Near Future Laboratory · Venice Beach, California\nUnsubscribe\n\[unsubscribe\]\n$/);
    assert.equal(document.querySelectorAll('[data-ad-card]').length, Number(withAd));
    if (withAd) {
      assert.equal(document.querySelector('[data-ad-card] img').alt, 'Clock with printed ticket');
      assert.match(text, /Advertisement[\s\S]*- A loaded paper tray/);
      assert.ok(text.split('\n').includes(destination));
      assert.ok(text.indexOf('Advertisement') < text.indexOf('ChatGPT expands group chats'));
    }
    assert.doesNotMatch(html, /<script\b|<form\b|<component\b/);
    assert.ok(Buffer.byteLength(html) < 100 * 1024);
    assert.equal(JSON.parse(readFileSync(`${outputStem}.link-tracking-manifest.json`, 'utf8')).totals.conflicts, 0);
    assert.ok(JSON.parse(readFileSync(`${outputStem}.content-slots.json`, 'utf8')));
  }

  writeFileSync(inventoryPath, '[]');
  const missingAd = spawnSync(process.execPath, [
    'scripts/build-newsletter.mjs', samplePath, '--preview', '--no-open', `--output-dir=${directory}`,
  ], { cwd: repoRoot, encoding: 'utf8', env: { ...process.env, NFL_EDITORIAL_ADS_PATH: inventoryPath } });
  assert.notEqual(missingAd.status, 0);
  assert.match(missingAd.stdout + missingAd.stderr, new RegExp(adId));
});

test('sharing preserves the exact active reader URL and percent-encodes the issue subject', async (t) => {
  const directory = tempDirectory(t);
  const publicationRoot = path.join(directory, 'nfl-backoffice', 'dist');
  mkdirSync(publicationRoot, { recursive: true });
  const link = 'https://nearfuturelaboratory.com/newsletters/2025/signals-w47-y25--published/';
  writeFileSync(path.join(publicationRoot, '_newsletter-publication.json'), JSON.stringify({
    version: 1, published: ['2025/signals-w47-y25--published'],
  }));
  writeFileSync(path.join(publicationRoot, 'sitemap-0.xml'), `<urlset><url><loc>${link}</loc></url></urlset>`);
  await assert.rejects(resolveStrategicSignalsPublication('other-y25', { publicationRoot }), /No active/);
  await assert.rejects(resolveStrategicSignalsPublication(sample.issueId, {
    publicationRoot, checkUrl: async () => ({ valid: false, status: 410 }),
  }), /HTTP 410/);
  t.mock.method(globalThis, 'fetch', async (url) => {
    assert.equal(url.href, link);
    return new Response(null, { status: 200, headers: { 'content-type': 'text/html' } });
  });
  const draft = {
    ...sample,
    title: 'Strategic Signals & Search',
    webPublicationStatus: 'published',
    sections: sample.sections.filter(({ type }) => type !== 'ad-block'),
  };
  const data = prepareNewsletterData(draft, { repoRoot, templateName, logger: quiet });
  await injectStrategicSignalsShare(data, {
    repoRoot: path.join(directory, 'mail'), publicationMode: 'public-issue', previewMode: false, logger: quiet,
  });
  const share = data.sections.find(({ type }) => type === 'share_this');
  assert.equal(share.shareUrl.href, link);
  assert.match(share.emailHref, /subject=Strategic%20Signals%20%26%20Search&body=/);
  assert.ok(new URL(share.emailHref).searchParams.get('body').endsWith(link));
  normalizeNewsletterLinkTracking(data);
  assert.ok(renderStrategicSignalsText(data).split('\n').includes(link));
});
