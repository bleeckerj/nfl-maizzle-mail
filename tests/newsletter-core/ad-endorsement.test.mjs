// Build all five email layouts with one ordered ad block. The temporary inventory
// carries controlled endorsements and retains real source image URLs.
import test from 'node:test';
import assert from 'node:assert/strict';
import { execFile } from 'node:child_process';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { promisify } from 'node:util';
import matter from 'gray-matter';
import { JSDOM } from 'jsdom';

const run = promisify(execFile);
const root = fileURLToPath(new URL('../../', import.meta.url));
const headline = '#3 Holiday Gift According To Algorithms!';
const shoyuId = 'shoyu-4.8-llm-interstitial-01';
const bedtimeId = 'bedtime-coherence-amplifier-skyscraper-01';

function makeInventory(directory) {
  const editorial = path.resolve(root, '../nfl-editorial');
  const originals = JSON.parse(fs.readFileSync(path.join(editorial, 'src/content/ads.json'), 'utf8'));
  const shoyu = originals.find((ad) => ad.id === shoyuId);
  const bedtime = originals.find((ad) => ad.id === bedtimeId);
  const inventory = [
    { ...shoyu, endorsement: { text: headline, style: 'gift-card', fontFamily: 'Georgia', backgroundColor: '#b2182b' } },
    { ...bedtime, endorsement: { text: 'Bedtime gift & charging cable', style: 'rubber-stamp', fontFamily: 'Input Mono' } },
    {
      ...shoyu,
      id: `${shoyuId}-coupon-fixture`,
      title: 'Shoyu coupon edition',
      commerce: { ...shoyu.commerce, priceText: '$329.50/EA' },
      endorsement: { text: 'Holiday coupon', style: 'coupon' },
    },
    {
      ...bedtime,
      id: `${bedtimeId}-evergreen-fixture`,
      title: 'Bedtime evergreen edition',
      endorsement: { text: 'Holiday gift selection', style: 'evergreen' },
    },
  ];
  const file = path.join(directory, 'src/content/ads.json');
  const iconPath = path.join(directory, 'shared/ads/commerce-icons.json');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.mkdirSync(path.dirname(iconPath), { recursive: true });
  fs.copyFileSync(path.join(editorial, 'shared/ads/commerce-icons.json'), iconPath);
  fs.writeFileSync(file, JSON.stringify(inventory));
  return { file, inventory };
}

function fixtureSource(template, inventory) {
  const ads = { type: 'ad-block', items: inventory.map(({ id: adId }) => ({ adId })) };
  if (template === 'standard-correspondence') {
    return {
      template, subject: 'Endorsement layout check', body: 'Personal correspondence body.',
      showSubject: true,
      signature: { name: 'Correspondence Signature', lines: ['[https://nearfuturelaboratory.com](https://nearfuturelaboratory.com)'] },
      sections: [ads],
    };
  }
  if (template === 'near-future-lab-daily-headlines') {
    // Exercise a nested placement that previously supported composed snapshots.
    ads.items[1].adRenderMode = 'snapshot';
    ads.items[1].adSnapshotPreset = 'native';
    return {
      template, title: 'Endorsement layout check', sections: [{
        type: 'section_article_group', section_label: 'Article', articles: [{
          headline: 'Nested sponsor', lede: '<p>Before the endorsement.</p>',
          body_blocks: [ads, { type: 'text', html: '<p>After the endorsement.</p>' }],
        }],
      }],
    };
  }
  if (template === 'nfl-strategic-signals') {
    const source = matter(fs.readFileSync(path.join(root, `templates/${template}/signals-w47-y25.md`), 'utf8')).data;
    source.sections = source.sections.map((section) => section.type === 'ad-block' ? ads : section);
    return source;
  }

  const source = matter(fs.readFileSync(path.join(root, `templates/${template}/campaign-starter.md`), 'utf8')).data;
  source.sections.push(ads);
  if (template === 'dense-discovery') source.header = { adId: shoyuId };
  return source;
}

function assertAdOrder(document, inventory) {
  const cards = [...document.querySelectorAll('[data-ad-card]')];
  assert.deepEqual(cards.map((card) => card.getAttribute('data-ad-card')), inventory.map((ad) => ad.id));
  return cards;
}

function assertPlainTextOrder(plainText, texts) {
  let previous = -1;
  for (const text of texts) {
    const position = plainText.indexOf(text);
    assert.ok(position > previous, `Expected "${text}" after the previous ad in plain text`);
    previous = position;
  }
}

function assertGiftCardGraphic(endorsement) {
  const card = endorsement.querySelector('[data-ad-endorsement-card]');
  const ribbon = endorsement.querySelector('[data-ad-endorsement-ribbon]');
  const edge = endorsement.querySelector('[data-ad-endorsement-ribbon-edge]');
  const frame = endorsement.querySelector('[data-ad-endorsement-frame]');
  const copy = endorsement.querySelector('[data-ad-endorsement-copy]');
  assert.ok(card && ribbon && edge && frame && copy, 'Gift-card artwork and live copy must survive inlining');
  assert.ok(card.contains(ribbon) && card.contains(edge));
  assert.ok(card.contains(frame) && frame.contains(copy));
  assert.equal(card.getAttribute('bgcolor'), '#b2182b');
  assert.equal(card.style.padding, '4px');
  assert.equal(frame.style.borderStyle, 'solid');
  assert.equal(frame.style.width, '100%');
  assert.equal(ribbon.getAttribute('bgcolor'), '#972239');
  assert.equal(ribbon.getAttribute('width'), '10');
  assert.equal(edge.getAttribute('bgcolor'), '#e5a472');
  assert.equal(edge.getAttribute('width'), '1');
  assert.equal(ribbon.getAttribute('aria-hidden'), 'true');
  assert.equal(edge.getAttribute('aria-hidden'), 'true');
  assert.match(copy.style.fontFamily, /^Georgia/);
  assert.equal(copy.textContent.trim(), headline);
  assert.equal(endorsement.querySelector('img'), null);
  return copy;
}

for (const template of [
  'near-future-lab-daily-headlines', 'brain-dead-template', 'standard-correspondence',
  'dense-discovery', 'nfl-strategic-signals',
]) {
  test(`${template} renders one ordered ad block with independent artwork and endorsements`, async (context) => {
    const directory = fs.mkdtempSync(path.join(os.tmpdir(), 'newsletter-ad-endorsement-'));
    context.after(() => fs.rmSync(directory, { recursive: true, force: true }));
    const { file, inventory } = makeInventory(directory);
    const source = path.join(directory, `${template}.json`);
    const authored = fixtureSource(template, inventory);
    fs.writeFileSync(source, JSON.stringify(authored));
    const correspondence = template === 'standard-correspondence';
    const script = correspondence ? 'build-correspondence-outputs.mjs' : 'build-newsletter.mjs';
    const modes = correspondence ? ['--strict-schema'] : ['--preview', '--strict-schema'];
    const build = (name) => run(process.execPath,
      [`scripts/${script}`, source, name, `--output-dir=${directory}`, '--no-open', ...modes],
      { cwd: root, env: { ...process.env, NFL_EDITORIAL_ADS_PATH: file }, maxBuffer: 4_000_000 });
    await build(template);

    // Compare wording independently of the nonbreaking spaces tested in finish-typography.
    const html = fs.readFileSync(path.join(directory, `${template}.html`), 'utf8').replaceAll('\u00a0', ' ');
    const dom = new JSDOM(html);
    context.after(() => dom.window.close());
    const { document } = dom.window;
    assert.equal(document.querySelector('[data-ad-endorsement-id]'), null);
    const cards = assertAdOrder(document, inventory);
    for (const [index, ad] of inventory.entries()) {
      const card = cards[index];
      const endorsement = card.querySelector(`[data-ad-endorsement-style="${ad.endorsement.style}"]`);
      assert.ok(endorsement, `Missing ${ad.endorsement.style} endorsement for ${ad.id}`);
      assert.equal(card.querySelectorAll('[data-ad-endorsement-style]').length, 1);
      const textCell = ad.endorsement.style === 'gift-card'
        ? assertGiftCardGraphic(endorsement)
        : endorsement.querySelector('td');
      const image = card.querySelector('img');
      assert.equal(textCell.textContent.trim(), ad.endorsement.text);
      assert.equal(image.src, ad.media.src);
      assert.equal(image.alt, ad.media.altText);
      assert.equal(image.style.height, 'auto');
      assert.equal(endorsement.getAttribute('width'), '100%');
      assert.equal(endorsement.style.width, '100%');
      assert.equal(image.style.width, '100%');
      assert.equal(endorsement.parentElement.style.padding, '0px');
      assert.equal(image.closest('td').style.padding, '0px');
      assert.equal(endorsement.closest('tr').parentElement, image.closest('tr').parentElement);
      assert.ok(endorsement.compareDocumentPosition(image) & dom.window.Node.DOCUMENT_POSITION_FOLLOWING);
      if (ad.title) assert.ok(card.textContent.includes(ad.title), `Missing title from ${ad.id}`);
      const prices = card.textContent.match(/\$\d[\d,]*\.\d{2}/g) ?? [];
      assert.deepEqual(prices, ad.commerce ? [ad.commerce.priceText.split('/')[0]] : [], `Unexpected prices for ${ad.id}`);
    }

    if (template === 'near-future-lab-daily-headlines') {
      const before = html.indexOf('Before the endorsement.');
      const after = html.indexOf('After the endorsement.');
      for (const ad of inventory) {
        const position = html.indexOf(`data-ad-card="${ad.id}"`);
        assert.ok(before >= 0 && position > before && position < after, `Expected ${ad.id} inside the article body`);
      }
    }

    if (template === 'dense-discovery') {
      const headerGift = document.querySelector('.header [data-ad-endorsement-style="gift-card"]');
      const headerImage = document.querySelector('.header img');
      assertGiftCardGraphic(headerGift);
      assert.equal(headerGift.style.width, '100%');
      assert.equal(headerImage.style.width, '100%');
      assert.equal(headerGift.parentElement, headerImage.closest('td'));
    }
    if (correspondence || template === 'nfl-strategic-signals') {
      const plainText = fs.readFileSync(path.join(directory, `${template}.txt`), 'utf8');
      assertPlainTextOrder(plainText, inventory.map((ad) => ad.endorsement.text));
      assertPlainTextOrder(plainText, ['$699.99', '$329.50']);
    }
    if (correspondence) {
      assert.equal(document.querySelector('h1').textContent.trim(), 'Endorsement layout check');
      assert.match(document.body.textContent, /Correspondence Signature/);
      const signatureLink = document.querySelector('a[href="https://nearfuturelaboratory.com"]');
      assert.equal(signatureLink.textContent.replace(/\u200b/g, '').trim(), 'https://nearfuturelaboratory.com');
    }

    if (correspondence || template === 'nfl-strategic-signals') {
      const newHeadline = 'New headline from the same ad ID';
      const editedName = `edited-${template}`;
      inventory[1].endorsement = { text: newHeadline, style: 'coupon', fontFamily: 'Arial' };
      delete inventory[0].endorsement;
      const authoredBlock = authored.sections.find((section) => section.type === 'ad-block');
      authoredBlock.items = authoredBlock.items.filter(({ adId }) => adId !== inventory[3].id);
      fs.writeFileSync(source, JSON.stringify(authored));
      fs.writeFileSync(file, JSON.stringify(inventory));
      await build(editedName);
      const edited = new JSDOM(fs.readFileSync(path.join(directory, `${editedName}.html`), 'utf8'));
      context.after(() => edited.window.close());
      const [editedShoyu, editedBedtime, editedCoupon] = assertAdOrder(edited.window.document, inventory.slice(0, 3));
      const coupon = editedBedtime.querySelector('[data-ad-endorsement-style="coupon"] td');
      assert.equal(coupon.textContent.trim().replaceAll('\u00a0', ' '), newHeadline);
      assert.match(coupon.style.fontFamily, /^Arial/);
      assert.match(editedShoyu.textContent, /\$699\.99/);
      assert.equal(editedShoyu.querySelector('img').src, inventory[0].media.src);
      assert.equal(editedShoyu.querySelector('[data-ad-endorsement-style]'), null);
      assert.equal(editedBedtime.querySelector('img').src, inventory[1].media.src);
      assert.equal(editedCoupon.querySelector('[data-ad-endorsement-style="coupon"] td').textContent.trim(), inventory[2].endorsement.text);
      const plainText = fs.readFileSync(path.join(directory, `${editedName}.txt`), 'utf8');
      assertPlainTextOrder(plainText, [newHeadline, inventory[2].endorsement.text]);
      assert.ok(!plainText.includes(headline));
      assert.ok(!plainText.includes(inventory[3].endorsement.text));
      assertPlainTextOrder(plainText, ['$699.99', '$329.50']);
    }
  });
}
