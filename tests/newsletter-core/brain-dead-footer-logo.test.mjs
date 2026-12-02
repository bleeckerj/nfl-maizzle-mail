// Render the documented footer example and verify its placements, optional
// inputs, and build-time image checks without making network requests.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import path from 'node:path';
import test from 'node:test';
import { fileURLToPath } from 'node:url';
import { render } from '@maizzle/framework';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import matter from 'gray-matter';
import { JSDOM } from 'jsdom';
import { collectNewsletterImageDeclarations } from '../../lib/newsletter-core/image-validation.mjs';
import { normalizeNewsletterLinkTracking } from '../../lib/newsletter-core/link-tracking-metadata.mjs';
import { assertDeclaredTemplateImagesRendered } from '../../lib/newsletter-core/rendered-image-validation.mjs';

const templateDir = fileURLToPath(new URL('../../templates/brain-dead-template/', import.meta.url));
const fixture = matter(readFileSync(path.join(templateDir, 'examples/footer-logo.md'), 'utf8')).data;
const template = readFileSync(path.join(templateDir, 'newsletter.html'), 'utf8');
const schema = JSON.parse(readFileSync(path.join(templateDir, 'newsletter.schema.json'), 'utf8'));
const ajv = new Ajv({ allErrors: true, strict: false, allowUnionTypes: true });
addFormats(ajv);
const validate = ajv.compile(schema);
const logoSelector = 'img[data-bd-footer-logo]';

async function renderNewsletter(newsletter) {
  assert.equal(validate(newsletter), true, JSON.stringify(validate.errors));
  const locals = structuredClone(newsletter);
  normalizeNewsletterLinkTracking(locals);
  // Render with these locals alone. The production config reads the shared build input.
  const { html } = await render(template, { maizzle: { locals, inlineCSS: false } });
  assertDeclaredTemplateImagesRendered({ newsletterData: newsletter, templateName: newsletter.template, renderedHtml: html });
  return new JSDOM(html).window.document;
}

function precedes(first, second) {
  return Boolean(first.compareDocumentPosition(second) & first.ownerDocument.defaultView.Node.DOCUMENT_POSITION_FOLLOWING);
}

for (const placement of ['top-left', 'top-center', 'beside-address', 'bottom-right']) {
  test('renders a single Brain Dead footer logo at ' + placement, async () => {
    const newsletter = structuredClone(fixture);
    const { logo } = newsletter.footer;
    logo.placement = placement;
    const document = await renderNewsletter(newsletter);
    const images = [...document.querySelectorAll(logoSelector)];
    assert.equal(images.length, 1);
    const [image] = images;
    assert.equal(image.getAttribute('src'), logo.src);
    assert.equal(image.alt, logo.alt);
    assert.equal(image.width, 64);
    assert.equal(image.style.height, 'auto');
    assert.equal(image.parentElement.getAttribute('href'), logo.link.href);

    const unsubscribe = document.querySelector('a[href="[unsubscribe]"]');
    assert.ok(unsubscribe);
    const cell = image.closest('td');
    if (placement === 'beside-address') {
      const addressCell = cell.previousElementSibling;
      assert.ok(addressCell.matches('.bd-footer-address-cell'));
      assert.match(addressCell.textContent, /Venice Beach, California/);
      assert.ok(cell.matches('.bd-footer-address-logo-cell'));
      assert.equal(cell.style.textAlign, 'right');
    } else if (placement === 'bottom-right') {
      assert.ok(precedes(unsubscribe, image));
      assert.equal(cell.style.textAlign, 'right');
    } else {
      const subscription = [...document.querySelectorAll('p')].find(p => p.textContent.includes('You are receiving'));
      assert.ok(precedes(image, subscription));
      assert.equal(cell.style.textAlign, placement === 'top-center' ? 'center' : 'left');
    }
  });
}

test('an address-free footer uses the top position and supports an unlinked logo', async () => {
  const newsletter = structuredClone(fixture);
  newsletter.footer.logo = { src: newsletter.footer.logo.src, alt: 'Near Future Laboratory', placement: 'beside-address' };
  delete newsletter.footer.address;
  const document = await renderNewsletter(newsletter);
  const logo = document.querySelector(logoSelector);
  assert.equal(logo.width, 64);
  assert.equal(logo.closest('a'), null);
  assert.equal(logo.closest('td').style.textAlign, 'left');
  assert.equal(document.querySelector('.bd-footer-address-cell'), null);
});

test('existing sources may omit the logo and unsupported logo fields fail validation', async () => {
  const newsletter = structuredClone(fixture);
  const logo = newsletter.footer.logo;
  for (const override of [{ alt: '' }, { placement: 'diagonal' }, { src: '/logo.png' }, { width: 121 }]) {
    newsletter.footer.logo = { ...logo, ...override };
    assert.equal(validate(newsletter), false);
  }
  delete newsletter.footer.logo;
  const document = await renderNewsletter(newsletter);
  assert.equal(document.querySelector(logoSelector), null);
  assert.ok(document.querySelector('a[href="[unsubscribe]"]'));
});

test('image validation distinguishes a footer logo from matching header artwork', () => {
  const newsletter = structuredClone(fixture);
  const { src } = newsletter.footer.logo;
  assert.ok(collectNewsletterImageDeclarations(newsletter).some(
    declaration => declaration.path === 'footer.logo.src' && declaration.value === src,
  ));
  assert.throws(() => assertDeclaredTemplateImagesRendered({
    newsletterData: newsletter,
    templateName: newsletter.template,
    renderedHtml: '<img src="' + src + '">',
  }), /footer\.logo\.src/);
});
