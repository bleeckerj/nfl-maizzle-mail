// Finish compiled HTML locally. Keep untouched bytes (including tracking and
// Outlook comments) intact by applying only edits mapped to source locations.
import { JSDOM } from 'jsdom';
import { chromium } from 'playwright-core';
import { measureCopy } from './measure-copy.mjs';
import { styleAdCopy } from './ad-card-typography.mjs';

const widths = [320, 375, 390, 430, 600, 900];
const space = /[ \t\r\n]+/g;

function applyEdits(html, edits) {
  for (const { start, end, value } of edits.sort((a, b) => b.start - a.start)) {
    html = html.slice(0, start) + value + html.slice(end);
  }
  return html;
}

// Reserve the natural width of a short action. Leave long custom labels free
// to wrap. Never force an entire article or image link onto one line.
function protectActions(html) {
  const dom = new JSDOM(html, { includeNodeLocations: true });
  const edits = [];
  function style(element, css) {
    const location = dom.nodeLocation(element)?.startTag;
    if (!location) return;
    const attr = location.attrs?.style;
    if (attr && !/["']/.test(html[attr.endOffset - 1])) return;
    const start = (attr || location).endOffset - 1;
    edits.push({
      start,
      end: start,
      value: attr ? (html[start - 1] === ';' ? '' : ';') + css : ' style="' + css + '"',
    });
  }

  for (const a of dom.window.document.querySelectorAll('a')) {
    if (a.closest('pre,code,[hidden],template') || a.querySelector('img,br,table,div,p,svg')) continue;
    const label = a.textContent.trim().replace(/\s+/g, ' ');
    const cell = a.closest('td');
    const ad = cell?.closest('[data-ad-card]') && cell.textContent.trim() === a.textContent.trim();
    if (label.length > 18 || !label.includes(' ')) continue;
    if (
      !ad &&
      !/^(learn|read|find|see|view|show) more\b/i.test(label) &&
      !a.matches('[class*="cta"],[class*="button"],[role="button"]')
    )
      continue;
    if (/^(learn|read) more$/i.test(label) && a.childNodes.length === 1) {
      const loc = dom.nodeLocation(a.firstChild);
      if (loc) {
        const value = html
          .slice(loc.startOffset, loc.endOffset)
          .replace(/(learn|read)[ \t\r\n]+more/i, (m) => m.replace(/[ \t\r\n]+/, '\u00a0'));
        edits.push({ start: loc.startOffset, end: loc.endOffset, value });
      }
    }
    if (a.style.whiteSpace !== 'nowrap') style(a, 'white-space:nowrap!important');
    if (ad && cell.previousElementSibling && cell.style.whiteSpace !== 'nowrap') {
      style(cell, 'width:1%;padding-left:8px;white-space:nowrap!important');
    }
  }
  dom.window.close();
  return applyEdits(html, edits);
}

// Compare the same text at every width. Reject new overflow, extra lines,
// or a worse last line even if another viewport would benefit.
function selectTrial(rows) {
  let best = 0;
  let lowest = Infinity;
  for (const [i, edits] of rows[0].variants.entries()) {
    let score = edits.length * 0.001;
    for (const row of rows) {
      const base = row.scores[0];
      const s = row.scores[i];
      if (
        i &&
        (s.overflow ||
          s.lines > base.lines ||
          s.orphan > base.orphan ||
          s.width > base.width + 1 ||
          s.short > base.short + 0.001 ||
          s.dash > base.dash)
      ) {
        score = Infinity;
        break;
      }
      score += Number(s.orphan) * 10 + Number(s.dash) * 3 + s.short;
    }
    if (!i && rows[0].variants[1].length) score += 0.1;
    if (score < lowest) {
      best = i;
      lowest = score;
    }
  }
  return best;
}

// Use whitespace ordinals to account for entities such as &amp; before a
// candidate. If the source and browser disagree, skip the node safely.
function mapSpace(dom, html, node, edit, expected) {
  if (!node || node.data !== expected) return;
  const location = dom.nodeLocation(node);
  if (!location) return;
  const raw = html.slice(location.startOffset, location.endOffset);
  const source = [...raw.matchAll(space)];
  const decoded = [...expected.matchAll(space)];
  if (source.length !== decoded.length) return;
  const slot = decoded.findIndex((m) => m.index === edit.start && m.index + m[0].length === edit.end);
  if (slot < 0) return;
  const start = location.startOffset + source[slot].index;
  return { start, end: start + source[slot][0].length, value: '\u00a0' };
}

export async function finishTypography(input) {
  // Normalize rich ad copy before protecting short links in the same style attributes.
  if (/data-ad-card-copy|data-ad-fragment|mob-ad-copy|(?:wirecutter|review)-mobile-ad-/.test(input)) {
    const dom = new JSDOM(input, { includeNodeLocations: true });
    const edits = [];
    styleAdCopy(dom, edits);
    dom.window.close();
    input = applyEdits(input, edits);
  }
  const html = protectActions(input);
  const browser = await chromium.launch({ headless: true });
  try {
    const page = await browser.newPage({
      javaScriptEnabled: false,
      offline: true,
      serviceWorkers: 'block',
    });
    await page.route('**/*', (route) => route.abort());
    await page.setContent(html);
    const groups = new Map();
    for (const width of widths) {
      await page.setViewportSize({ width, height: 900 });
      const runs = await page.evaluate(measureCopy);
      for (const run of runs) {
        if (!groups.has(run.id)) groups.set(run.id, []);
        groups.get(run.id).push({ ...run, width });
      }
    }
    const dom = new JSDOM(html, { includeNodeLocations: true });
    const doc = dom.window.document;
    const walker = doc.createTreeWalker(doc.body, dom.window.NodeFilter.SHOW_TEXT);
    const nodes = [];
    while (walker.nextNode()) nodes.push(walker.currentNode);
    const edits = new Map();
    const warnings = [];

    for (const [id, rows] of groups) {
      const first = rows[0];
      const indices = id.split(',').map(Number);
      let trial = selectTrial(rows);
      const mapped = first.variants[trial].map((edit) =>
        mapSpace(dom, html, nodes[edit.index], edit, first.source[indices.indexOf(edit.index)]),
      );
      if (mapped.every(Boolean)) {
        for (const edit of mapped) edits.set(edit.start, edit);
      } else trial = 0;
      for (const row of rows) {
        const s = row.scores[trial];
        if (s.orphan || s.short || s.dash || s.overflow) {
          warnings.push({
            label: first.label,
            node: indices[0],
            width: row.width,
            issue: s.overflow ? 'overflow' : s.orphan ? 'orphan' : s.dash ? 'dash' : 'short line',
          });
        }
      }
    }
    dom.window.close();
    console.log(
      'Typography: ' +
        edits.size +
        ' spaces joined across ' +
        widths.length +
        ' widths. Remaining layout warnings: ' +
        warnings.length,
    );
    if (warnings.length) console.warn('Typography review:', JSON.stringify(warnings.slice(0, 20)));
    return { html: applyEdits(html, [...edits.values()]), warnings };
  } finally {
    await browser.close();
  }
}
