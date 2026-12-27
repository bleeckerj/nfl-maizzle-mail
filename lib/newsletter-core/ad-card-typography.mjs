// Insert one mobile rule set per message before Maizzle removes unused selectors.
// The shared card owns its text scale even inside a template's article wrapper.
const mobileStyles = `<style>
    @media screen and (max-width: 599px) {
      .nfl-ad-card .ad-card-copy,
      .nfl-ad-card .ad-card-copy p,
      .nfl-ad-card .ad-card-copy a,
      .nfl-ad-card .ad-card-copy span,
      .nfl-ad-card .ad-card-copy strong,
      .nfl-ad-card .ad-card-copy em {
        font-size: 13px !important;
        line-height: 16px !important;
      }
      .nfl-ad-card .ad-card-label,
      .nfl-ad-card .ad-card-title,
      .nfl-ad-card .ad-card-title a {
        font-size: 9px !important;
        line-height: 13px !important;
      }
      .nfl-ad-card .ad-card-footer td {
        display: block !important;
        width: auto !important;
        padding: 0 !important;
        overflow-wrap: anywhere;
      }
      .nfl-ad-card .ad-card-footer td + td {
        padding-top: 4px !important;
      }
      .nfl-ad-card .ad-card-footer td,
      .nfl-ad-card .ad-card-footer a {
        font-size: 10.4px !important;
        line-height: 11.44px !important;
      }
      .nfl-ad-card .ad-card-footer span {
        font-size: 9px !important;
        line-height: 11px !important;
      }
    }
  </style>`;

export function addAdCardStyles(html) {
  if (!html.includes('data-ad-card=')) return html;
  return html.replace(/<\/head>/i, mobileStyles + '$&');
}

// Template preprocessing can put an explicit font on paragraphs and links.
// Keep the shared card's family and desktop scale on those runs. The mobile
// rules above still override size and leading. Leave commerce artwork alone.
export function styleAdCopy(dom, edits) {
  // Pasted ad fragments retain the size rules of their host template.
  const selectors = [
    '[data-ad-card-copy]', '[data-ad-fragment]', '.mob-ad-copy',
    '.wirecutter-mobile-ad-copy', '.wirecutter-mobile-ad-label',
    '.wirecutter-mobile-ad-meta', '.wirecutter-mobile-ad-sponsor',
    '.review-mobile-ad-copy', '.review-mobile-ad-label', '.review-mobile-ad-meta',
  ];
  const styled = new Set();
  for (const copy of dom.window.document.querySelectorAll(selectors.join(','))) {
    if (copy.closest('.review-mobile-context-note') || styled.has(copy)) continue;
    const shared = copy.hasAttribute('data-ad-card-copy');
    const { fontSize, lineHeight } = copy.style;
    const fontFamily = shared ? copy.style.fontFamily : 'Share Tech Mono, Courier New, Courier, monospace';
    const runs = [...copy.querySelectorAll('p, a, span, em, strong, b, i, li, div, font')];
    if (!shared) runs.unshift(copy);
    for (const run of runs) {
      styled.add(run);
      const tag = dom.nodeLocation(run)?.startTag;
      if (!tag) continue;
      const before = run.style.cssText;
      run.style.setProperty('font-family', fontFamily, 'important');
      if (shared && fontSize && lineHeight) {
        run.style.setProperty('font-size', fontSize);
        run.style.setProperty('line-height', lineHeight);
      }
      if (before === run.style.cssText) continue;
      // Patch the style alone so links, tracking attributes and text retain their original bytes.
      const attr = tag.attrs?.style;
      const end = attr?.endOffset ?? tag.endOffset - 1;
      const css = run.style.cssText.replaceAll('&', '&amp;').replaceAll('"', '&quot;');
      edits.push({ start: attr?.startOffset ?? end, end, value: `${attr ? '' : ' '}style="${css}"` });
    }
  }
}
