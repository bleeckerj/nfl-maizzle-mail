import { JSDOM } from 'jsdom';

const OUTLOOK_BLOCK = /(<!--\s*\[if\s+[^\]]+\]>)(?!\s*<!--)([\s\S]*?)(<!\[endif\]\s*-->)/gi;

function linkName(anchor) {
  const imageAlts = [...anchor.querySelectorAll('img[alt]')].map(image => image.getAttribute('alt'));
  const names = [
    anchor.getAttribute('aria-label'),
    anchor.textContent,
    ...imageAlts,
    anchor.getAttribute('title'),
    anchor.getAttribute('data-link-label'),
  ];
  return names.find(name => name?.trim())?.trim().replace(/\s+/g, ' ');
}

// Check links visible only in Outlook too. Mask conditional comment markers
// without moving any lines, then read each href from its original source position.
export function collectHtmlLinkCandidates(html) {
  if (typeof html !== 'string' || !html.trim()) return [];

  const mask = marker => marker.replace(/[^\r\n]/g, ' ');
  const renderedHtml = html.replace(OUTLOOK_BLOCK, (_block, start, content, end) => (
    mask(start) + content + mask(end)
  ));
  const dom = new JSDOM(renderedHtml, { includeNodeLocations: true });
  try {
    return [...dom.window.document.querySelectorAll('a[href]')].map((anchor, index) => ({
      path: ['html', 'a', index, 'href'],
      url: anchor.getAttribute('href').trim(),
      name: linkName(anchor),
      line: dom.nodeLocation(anchor)?.attrs?.href?.startLine,
    }));
  } finally {
    dom.window.close();
  }
}
