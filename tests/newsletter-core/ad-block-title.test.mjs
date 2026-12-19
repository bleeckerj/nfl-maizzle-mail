import test, { after } from 'node:test';
import assert from 'node:assert/strict';
import { execFileSync } from 'node:child_process';
import { mkdtempSync, mkdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { renderNewsletterComponent } from './helpers/render-newsletter-component.mjs';
import { hydrateAdBlockSections } from '../../lib/newsletter-core/hydrate-ad-blocks.mjs';
import { validateNewsletterDataAgainstSchema } from '../../lib/newsletter-core/schema.mjs';

// Exercise the source schema, registry hydration, and actual ad component together.
// Temporary JSON fixtures isolate inventory changes; no media is downloaded or sent.
const REPO_ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', '..');
const TEMPLATE_ROOT = path.join(REPO_ROOT, 'templates', 'dense-discovery');
const tempRoot = mkdtempSync(path.join(os.tmpdir(), 'ad-block-title-'));
const fixtureRepo = path.join(tempRoot, 'nfl-maizzle-mail');
const inventoryDir = path.join(tempRoot, 'nfl-editorial', 'src', 'content');
mkdirSync(inventoryDir, { recursive: true });
const ad = {
  id: 'ad-heading-fixture', label: 'Advertisement', title: 'Inventory headline',
  copy: 'Inventory copy.', sponsor: 'Sponsor',
  media: { src: 'https://imagedelivery.net/example/fixture/full', altText: 'Complete ad image' },
};
writeFileSync(path.join(inventoryDir, 'ads.json'), JSON.stringify([ad]));
after(() => rmSync(tempRoot, { recursive: true, force: true }));

async function hydrateAndRender(item = {}) {
  const data = { template: 'dense-discovery', sections: [{
    type: 'ad-block', title: "Today's Sponsor", items: [{ adId: ad.id, ...item }],
  }] };
  validateNewsletterDataAgainstSchema(data, 'dense-discovery', { repoRoot: REPO_ROOT, logger: { log() {} } });
  hydrateAdBlockSections(data, fixtureRepo, { logger: { log() {} } });
  const section = { ...data.sections[0], containerStyles: {}, contentStyles: {}, descriptionStyles: {} };
  const html = await renderNewsletterComponent(path.join(TEMPLATE_ROOT, 'components', 'AdBlock.html'), { section });
  return { section, document: new JSDOM(html).window.document };
}

test('authored ad title replaces the label above the image and preserves inventory content', async () => {
  const { section, document } = await hydrateAndRender({ title: 'Hello', label: 'Other label' });
  const heading = document.querySelector('[data-ad-card-label]');
  const image = document.querySelector('img');
  assert.equal(heading?.textContent, 'Hello');
  assert.ok(heading.compareDocumentPosition(image) & 4);
  assert.equal(document.querySelector('h1')?.textContent.trim(), "Today's Sponsor");
  assert.equal(image.getAttribute('src'), ad.media.src);
  assert.equal(section.items[0].title, ad.title);
  assert.equal(section.items[0].sponsor, ad.sponsor);
  assert.match(document.body.textContent, /Inventory headline/);
  assert.match(document.body.textContent, /Inventory copy/);
  assert.doesNotMatch(document.body.textContent, /Advertisement/);
});

test('positional ads.json names render the same newsletter ad and respect placement overrides', async () => {
  const inventory = path.join(inventoryDir, 'ads.json');
  const prior = readFileSync(inventory);
  const { label, sponsor, ...body } = ad;
  const aliases = { 'top-text': label, 'bottom-text': sponsor };
  try {
    const original = await hydrateAndRender();
    writeFileSync(inventory, JSON.stringify([{ ...body, ...aliases }]));
    const result = await hydrateAndRender();
    assert.equal(result.document.body.innerHTML, original.document.body.innerHTML);
    assert.equal(result.section.items[0].sponsor, sponsor);
    assert.equal((await hydrateAndRender({ title: 'Override' })).section.items[0].label, 'Override');
    writeFileSync(inventory, JSON.stringify([{ ...ad, ...aliases, label: '', sponsor: '' }]));
    const blank = (await hydrateAndRender()).section.items[0];
    assert.equal(blank.label, '');
    assert.equal(blank.sponsor, '');
  } finally {
    writeFileSync(inventory, prior);
  }
});

test('missing or null ad titles retain authored labels and registry defaults', async () => {
  for (const [item, expected] of [[{}, 'Advertisement'], [{ title: null }, 'Advertisement'],
    [{ label: 'Placement label' }, 'Placement label'], [{ title: null, label: 'Placement label' }, 'Placement label']]) {
    assert.equal((await hydrateAndRender(item)).document.querySelector('[data-ad-card-label]')?.textContent, expected);
  }
});

test('blank ad titles omit the heading above the image', async () => {
  for (const title of ['', '   ']) {
    const { document } = await hydrateAndRender({ title });
    assert.equal(document.querySelector('[data-ad-card-label]'), null);
    assert.ok(document.querySelector('img'));
  }
});

test('ad titles render as escaped plain text', async () => {
  const title = '<strong>Hello & partners</strong>';
  const { document } = await hydrateAndRender({ title });
  const heading = document.querySelector('[data-ad-card-label]');
  assert.equal(heading?.textContent, title);
  assert.equal(heading.querySelector('strong'), null);
});

test('schema discovery retains the canonical ad title authoring contract', () => {
  const output = path.join(tempRoot, 'newsletter.schema.discovered.json');
  execFileSync(process.execPath, [path.join(REPO_ROOT, 'scripts', 'generate-template-schema.mjs'),
    '--entry', path.join(TEMPLATE_ROOT, 'newsletter.html'), '--output', output, '--root', REPO_ROOT],
  { cwd: REPO_ROOT, encoding: 'utf8' });
  const field = (schema) => schema.properties.sections.items.allOf
    .find(branch => branch.if.properties.type.const === 'ad-block').then.properties.items.items.properties.title;
  assert.deepEqual(field(JSON.parse(readFileSync(output, 'utf8'))),
    field(JSON.parse(readFileSync(path.join(TEMPLATE_ROOT, 'newsletter.schema.json'), 'utf8'))));
});

// A placement may hide the text beneath the image without removing its link.
test('ad footer can be hidden while the image remains linked', async () => {
  const data = { template: 'near-future-lab-daily-headlines', sections: [{ type: 'ad-block', items: [{ adId: ad.id, hideAdFooter: true }] }] };
  ad.link = { url: 'https://example.com/sponsor', label: 'Visit sponsor' };
  writeFileSync(path.join(inventoryDir, 'ads.json'), JSON.stringify([ad]));
  validateNewsletterDataAgainstSchema(data, 'near-future-lab-daily-headlines', { repoRoot: REPO_ROOT, logger: { log() {} } });
  hydrateAdBlockSections(data, fixtureRepo, { logger: { log() {} } });
  const section = { ...data.sections[0], containerStyles: {}, contentStyles: {}, descriptionStyles: {} };
  const html = await renderNewsletterComponent(path.join(TEMPLATE_ROOT, 'components', 'AdBlock.html'), { section });
  const document = new JSDOM(html).window.document;
  assert.equal(document.querySelector('[data-ad-card-sponsor]'), null);
  assert.equal(JSON.parse(document.querySelector('img').closest('a').getAttribute('href')).href, ad.link.url);
  assert.doesNotMatch(document.body.textContent, /Visit sponsor/);
  assert.ok(document.querySelector('[data-ad-card-label]'));
});

test('a linked media-only image needs no default footer, while authored actions remain visible', async () => {
  const artwork = {
    id: 'image-only', snapshotPresentation: 'media-only', media: { ...ad.media, type: 'image' },
    link: { url: 'https://example.com/shop' },
  };
  const inventory = path.join(inventoryDir, 'ads.json');
  const prior = readFileSync(inventory);
  try {
    writeFileSync(inventory, JSON.stringify([artwork, { ...artwork, id: 'standard', snapshotPresentation: 'layout' }]));
    const { document } = await hydrateAndRender({ adId: artwork.id });
    const card = document.querySelector('[data-ad-card]');
    assert.equal(card.textContent.trim(), '');
    assert.equal(card.querySelectorAll('a').length, 1);
    const image = card.querySelector('img');
    assert.equal(image.alt, artwork.media.altText);
    assert.equal(JSON.parse(image.closest('a').getAttribute('href')).href, artwork.link.url);
    const custom = await hydrateAndRender({ adId: artwork.id, readMoreText: 'Buy the set' });
    assert.match(custom.document.body.textContent, /Buy the set/);
    const standard = await hydrateAndRender({ adId: 'standard' });
    assert.match(standard.document.body.textContent, /Learn more/);
  } finally {
    writeFileSync(inventory, prior);
  }
});
