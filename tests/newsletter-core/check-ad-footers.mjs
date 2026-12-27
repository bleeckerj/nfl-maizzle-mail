// After npm run build:newsletter nfl-dh-w52-y26 -- --no-open, run
// node tests/newsletter-core/check-ad-footers.mjs to check the four live cards.
// Load only the local HTML. No requests or email sends are needed.
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { chromium } from 'playwright-core';
import { measureAdFooters } from './helpers/measure-ad-footers.mjs';

const html = readFileSync('build_production/nfl-dh-w52-y26.html', 'utf8');
const browser = await chromium.launch();
try {
  const page = await browser.newPage({ offline: true, javaScriptEnabled: false });
  await page.setContent(html);
  for (const width of [320, 375, 390, 430, 600, 900]) {
    await page.setViewportSize({ width, height: 900 });
    for (const enlarged of [false, true]) {
      const cards = await page.evaluate(measureAdFooters, enlarged);
      assert.equal(cards.length, 4);
      for (const card of cards) {
        const context = JSON.stringify({ width, enlarged, card });
        assert.ok(card.mono, context);
        assert.ok(Math.max(card.left, card.right, card.overflow) <= 1, context);
        if (card.stacked !== null) assert.equal(card.stacked, width < 600, context);
      }
    }
    console.log(`Verified all four ad footers at ${width}px`);
  }
} finally {
  await browser.close();
}
