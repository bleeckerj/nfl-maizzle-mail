import assert from 'node:assert/strict';
import test from 'node:test';
import { fileURLToPath } from 'node:url';

import { prepareNewsletterData } from '../../lib/newsletter-core/prepare-newsletter.mjs';

const repoRoot = fileURLToPath(new URL('../../', import.meta.url));
const image = {
  src: 'https://example.com/chart.jpg',
  alt: 'A line chart with two series',
  caption: 'The two forecasts diverge in 2027.',
};
const nested = { image };
const flat = { image_src: image.src, image_alt: image.alt, image_caption: image.caption };

function prepare(source) {
  return prepareNewsletterData(source, { repoRoot, templateName: source.template, logger: { log() {} } });
}

function dense(fields) {
  return {
    template: 'dense-discovery',
    intro: { ...fields },
    sections: [
      { type: 'feature', title: 'Features', items: [{ title: 'Chart', description: 'Two forecasts.', ...fields }] },
      { type: 'visual_dingbat', ...fields },
    ],
  };
}

function daily(fields, bodyFields = fields) {
  return {
    template: 'near-future-lab-daily-headlines',
    sections: [
      { type: 'intro_statement', ...fields, body_blocks: [{ type: 'image', ...bodyFields }] },
      { type: 'visual_dingbat', ...fields },
      {
        type: 'section_article_group',
        title: 'Features',
        articles: [{ headline: 'Chart', description: 'Two forecasts.', ...fields, body_blocks: [{ type: 'image', ...bodyFields }] }],
      },
    ],
  };
}

test('Dense Discovery validates both image forms and preserves alt text and captions', () => {
  const prepared = prepare(dense(flat));
  assert.deepEqual(prepared, prepare(dense(nested)));
  assert.deepEqual(prepared.intro.image, image);
  assert.deepEqual(prepared.sections[0].items[0].image, image);
  assert.deepEqual(prepared.sections[1], { type: 'visual_dingbat', ...flat });
  const legacyItem = dense(nested);
  legacyItem.sections[0].items[0].image = image.src;
  assert.equal(prepare(legacyItem).sections[0].items[0].image, image.src);
  const gallery = dense(nested);
  gallery.sections[0].items[0] = { title: 'Chart', description: 'Two forecasts.', images: [image] };
  assert.deepEqual(prepare(gallery).sections[0].items[0].images, [image]);
});

test('Daily Headlines validates both lead image forms and all three body block forms', () => {
  const prepared = prepare(daily(nested));
  assert.deepEqual(prepared, prepare(daily(flat)));
  assert.deepEqual(prepared, prepare(daily(flat, image)));
  const [intro, divider, group] = prepared.sections;
  for (const item of [intro, divider, group.articles[0]]) {
    for (const [key, value] of Object.entries(flat)) assert.equal(item[key], value);
  }
  assert.deepEqual(intro.body_blocks[0], { type: 'image', ...image });
});

test('mixing representations or omitting required alt text fails source validation', () => {
  for (const source of [
    dense({ ...nested, ...flat }),
    dense({ ...flat, images: [image] }),
    dense({ image_caption: image.caption }),
    daily({ ...nested, ...flat }),
    daily(nested, { ...image, ...flat }),
    daily({ image: { src: image.src } }),
  ]) {
    assert.throws(() => prepare(source), /schema/i);
  }
});
