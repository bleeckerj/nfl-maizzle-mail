import test from 'node:test';
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';
import { build } from '@maizzle/framework';
import { JSDOM } from 'jsdom';

const root = fileURLToPath(new URL('../../', import.meta.url));
const template = path.join(root, 'templates/brain-dead-template');
const { events } = createRequire(import.meta.url)('../../config.cjs');

// Exercise the production inliner with copied web markup and authored sizes.
test('Brain Dead keeps rich-text images inside the email column', async () => {
  const output = mkdtempSync(path.join(os.tmpdir(), 'brain-dead-width-'));
  try {
    await build('production', {
      events,
      build: {
        templates: { source: template, destination: { path: output } },
        components: { source: path.join(template, 'components') },
      },
      inlineCSS: true,
      locals: {
        template: 'brain-dead-template',
        title: 'Width regression',
        hero: {
          headline: 'Catalog',
          body: '<img src="https://example.test/hero.png" alt="Full catalog" width="1600" height="1000">',
          ctaText: 'RSVP',
          ctaLink: 'https://example.test/rsvp',
        },
        sections: [
          {
            type: 'single-column',
            items: [{
              title: 'A catalog spread',
              body: '<figure class="my-8"><img class="block h-auto w-full" src="https://example.test/spread.png" alt="Catalog spread"></figure><p>Next paragraph</p><img src="https://example.test/detail.png" alt="A small detail" style="width:96px;height:auto">',
            }],
          },
          {
            type: 'dual-column',
            items: [{
              title: 'A two-column item',
              image: 'https://example.test/side.png',
              body: '<img src="https://example.test/body.png" alt="Two-column body image">',
            }],
          },
        ],
      },
    });

    const html = readFileSync(path.join(output, 'newsletter.html'), 'utf8');
    const dom = new JSDOM(html);
    const { document } = dom.window;
    const image = (name) => document.querySelector('img[src="https://example.test/' + name + '.png"]');

    const container = document.querySelector('table.bd-container');
    assert.equal(container.getAttribute('width'), '640');
    assert.equal(container.style.tableLayout, 'fixed');
    assert.match(html, /@media[^{}]*max-width:\s*640px[\s\S]*?\.bd-container\s*\{[^}]*width:\s*100%\s*!important/);

    for (const [name, width] of [['hero', 576], ['spread', 576], ['detail', 96], ['body', 364]]) {
      const fitted = image(name);
      assert.equal(fitted.getAttribute('width'), String(width), name);
      assert.equal(fitted.hasAttribute('height'), false, name);
      assert.equal(fitted.style.width, '100%', name);
      assert.equal(fitted.style.maxWidth, width + 'px', name);
      assert.equal(fitted.style.height, 'auto', name);
    }

    assert.equal(image('side').getAttribute('width'), '188');
    assert.equal(image('spread').alt, 'Catalog spread');
    assert.equal(image('spread').closest('figure').style.marginLeft, '0px');
    assert.equal(image('spread').closest('figure').style.marginRight, '0px');
    assert.equal(image('spread').closest('figure').nextElementSibling.textContent.trim(), 'Next paragraph');
    assert.ok(document.querySelector('a.bd-button[href="https://example.test/rsvp"]'));
    assert.equal(document.querySelector('[data-bd-copy-width]'), null);
    dom.window.close();
  } finally {
    rmSync(output, { recursive: true, force: true });
  }
});
