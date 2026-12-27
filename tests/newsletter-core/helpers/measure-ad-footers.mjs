// Run inside the offline mail browser. Compare text and image edges in CSS
// pixels, including the case where a mail client enlarges the footer type.
export function measureAdFooters(enlarged) {
  const results = [];
  for (const card of document.querySelectorAll('[data-ad-card]')) {
    const footer = card.querySelector('.ad-card-footer');
    const image = card.querySelector('img');
    if (!footer || !image) continue;
    const guide = image.getBoundingClientRect();
    const sponsor = footer.querySelector('span');
    const link = footer.querySelector('a');
    const nodes = [sponsor, link, card.querySelector('.ad-card-label'), card.querySelector('.mob-ad-copy')].filter(Boolean);
    const original = nodes.map(node => node.style.cssText);
    if (enlarged) {
      for (const node of nodes) {
        node.style.setProperty('font-size', '17px', 'important');
        node.style.setProperty('line-height', '1.3', 'important');
      }
    }
    const rects = nodes.flatMap(node => Array.from(node.getClientRects()));
    results.push({
      id: card.dataset.adCard,
      overflow: Math.max(0, ...rects.flatMap(r => [guide.left - r.left, r.right - guide.right])),
      left: sponsor ? Math.abs(sponsor.getBoundingClientRect().left - guide.left) : 0,
      right: link ? Math.abs(link.getBoundingClientRect().right - guide.right) : 0,
      stacked: sponsor && link ? sponsor.getBoundingClientRect().bottom <= link.getBoundingClientRect().top : null,
      sizes: nodes.map(node => getComputedStyle(node).fontSize),
      mono: nodes.every(node => /monospace/i.test(getComputedStyle(node).fontFamily)),
    });
    nodes.forEach((node, i) => { node.style.cssText = original[i]; });
  }
  return results;
}
