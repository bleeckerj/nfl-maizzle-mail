// Run with node --test tests/newsletter-core/finish-typography.test.mjs.
// Exercise the compiled-mail pass without an HTTP server or remote assets.
import test from 'node:test';
import assert from 'node:assert/strict';
import { JSDOM } from 'jsdom';
import { chromium } from 'playwright-core';
import { finishTypography } from '../../lib/newsletter-core/finish-typography.mjs';

test('protects ad actions and short endings without rewriting markup or tracking', async () => {
  const untouched =
    '<!--[if mso]>Outlook only<![endif]--><pre>literal moods (board).</pre>' +
    '<div style="display:none">hidden moods (board).</div><p>forced<br>ending</p>';
  const input =
    '<!doctype html><style>body{font:13px/16px monospace}table{width:100%}</style>' +
    '<table data-ad-card="test"><tr><td colspan="2"><p>Keep your moods (board).</p></td></tr>' +
    '<tr><td>A Near Future Laboratory Software Contrivance.</td><td>' +
    '<a href="https://example.org/?a=1&amp;b=2" data-ref="Learn more">Learn more</a></td></tr></table>' +
    '<div style="width:18ch">Five &amp; six words <em>here.</em></div>' +
    untouched;
  const { html } = await finishTypography(input);
  assert.ok(html.includes(untouched));
  assert.ok(html.includes('moods\u00a0(board).'));
  assert.ok(html.includes('words\u00a0<em>here.</em>'));
  assert.ok(html.includes('href="https://example.org/?a=1&amp;b=2" data-ref="Learn more"'));
  assert.ok(html.includes('Learn\u00a0more</a>'));
  const text = (s) => new JSDOM(s).window.document.body.textContent.replace(/\s+/g, ' ');
  assert.equal(text(html), text(input));
  const browser = await chromium.launch();
  try {
    const page = await browser.newPage({ offline: true });
    await page.setContent(html);
    for (const width of [320, 390, 600, 900]) {
      await page.setViewportSize({ width, height: 800 });
      const result = await page.evaluate(() => {
        const a = document.querySelector('a');
        return [
          a.getClientRects().length,
          document.body.scrollWidth <= document.body.clientWidth,
          a.getBoundingClientRect().left >=
            a.closest('td').previousElementSibling.getBoundingClientRect().right - 1,
        ];
      });
      assert.deepEqual(result, [1, true, true], String(width));
    }
  } finally {
    await browser.close();
  }
});
