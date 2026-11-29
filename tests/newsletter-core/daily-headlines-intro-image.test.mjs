// Check optional intro images, accessibility requirements, and the dedicated image-validation path.
import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { collectNewsletterImageDeclarations, validateNewsletterImages } from '../../lib/newsletter-core/image-validation.mjs';
const root = new URL('../../templates/near-future-lab-daily-headlines/', import.meta.url);
const schema = JSON.parse(readFileSync(new URL('newsletter.schema.json', root), 'utf8'));
const ajv = new Ajv({ allErrors: true, strict: false, allowUnionTypes: true });
addFormats(ajv);
const validate = ajv.compile(schema);
const image = { image_src: 'https://example.com/intro.jpg', image_alt: 'Delegates gathered for a group photograph.' };
const issue = (fields = {}) => ({ template: 'near-future-lab-daily-headlines', title: 'Intro image test', sections: [{ type: 'intro_statement', statement: '<p>Good morning.</p>', ...fields }] });
test('intro image is optional and requires meaningful alt text when supplied', () => {
  assert.equal(validate(issue()), true, JSON.stringify(validate.errors));
  assert.equal(validate(issue(image)), true, JSON.stringify(validate.errors));
  for (const image_alt of [undefined, '', '   ']) {
    const fields = { image_src: image.image_src };
    if (image_alt !== undefined) fields.image_alt = image_alt;
    assert.equal(validate(issue(fields)), false);
  }
});
test('intro image is checked without a section items array', async () => {
  const data = issue(image);
  const images = collectNewsletterImageDeclarations(data);
  assert.equal(images.length, 1);
  assert.equal(images[0].path, 'sections[0].image_src');
  const checked = [];
  const result = await validateNewsletterImages(data, { logger: { log() {} }, checkImageUrl: async (url) => { checked.push(url); return { valid: false, status: 404 }; } });
  assert.deepEqual(checked, [image.image_src]);
  assert.equal(result.errors.length, 1);
});

// Captions use the dedicated field and remain optional for existing intros.
test('intro captions accept plain text alongside the image', () => {
  assert.equal(validate(issue({ ...image, image_caption: 'Delegates at the summit.' })), true, JSON.stringify(validate.errors));
  assert.equal(validate(issue({ ...image, image_caption: { text: 'Invalid object' } })), false);
  const template = readFileSync(new URL('newsletter.html', root), 'utf8');
  const imageStart = template.indexOf('<if condition="section.image_src">');
  const captionStart = template.indexOf('<if condition="section.image_caption">', imageStart);
  const imageEnd = template.indexOf('</td></tr></if>', imageStart);
  assert.ok(captionStart > imageStart && captionStart < imageEnd, 'Caption must be conditional within the image block');
  assert.ok(template.slice(captionStart, imageEnd).includes('{{ section.image_caption }}'), 'Caption must use escaped interpolation');
});

// Caption text must stay distinct from the larger mobile body copy.
test('Daily Headlines captions use the compact image typography at desktop and mobile widths', () => {
  const template = readFileSync(new URL('newsletter.html', root), 'utf8');
  const intro = readFileSync(new URL('components/IntroBody.html', root), 'utf8');
  const article = readFileSync(new URL('components/ArticleBody.html', root), 'utf8');
  const layout = readFileSync(new URL('layouts/main.html', root), 'utf8');
  for (const source of [template, intro, article]) {
    assert.match(source, /class="[^"]*image-caption[^"]*" style="color:#333;font:12px\/16px Arial,Helvetica,sans-serif;margin:4px 0 0;text-align:left/);
  }
  assert.match(layout, /\.mob-text p\.image-caption\s*\{\s*font-size: 12px !important;\s*line-height: 16px !important;/);
});
