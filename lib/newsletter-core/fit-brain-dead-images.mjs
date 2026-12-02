import { JSDOM } from 'jsdom';

const copyWidthAttribute = 'data-bd-copy-width';

function readWidth(value, unit) {
  const match = new RegExp('^([0-9]+(?:\\.[0-9]+)?)' + unit + '$', 'i').exec(value ?? '');
  return match ? Number(match[1]) : Infinity;
}

/** Fit embedded images in the image area declared by the Brain Dead template. */
export function fitBrainDeadImages(html) {
  if (!html.includes(copyWidthAttribute)) return html;

  const dom = new JSDOM(html);
  const { document } = dom.window;
  for (const copy of document.querySelectorAll('[data-bd-copy-width]')) {
    const limit = Number(copy.getAttribute(copyWidthAttribute));
    copy.removeAttribute(copyWidthAttribute);

    for (const figure of copy.querySelectorAll('figure')) {
      // Remove default browser insets while preserving explicit figure margins.
      figure.style.marginLeft ||= '0px';
      figure.style.marginRight ||= '0px';
    }

    for (const image of copy.querySelectorAll('img')) {
      const width = Math.floor(Math.min(
        limit,
        readWidth(image.getAttribute('width'), '(?:px)?'),
        readWidth(image.style.width, 'px'),
        readWidth(image.style.maxWidth, 'px'),
      ));
      const percent = Math.min(
        100,
        readWidth(image.getAttribute('width'), '%'),
        readWidth(image.style.width, '%'),
        readWidth(image.style.maxWidth, '%'),
      );

      // Keep an HTML width for older mail clients and allow the image to shrink
      // with the column in clients that support inline CSS.
      image.setAttribute('width', String(width));
      image.removeAttribute('height');
      image.style.width = percent + '%';
      image.style.maxWidth = width + 'px';
      image.style.height = 'auto';
    }
  }

  const output = dom.serialize();
  dom.window.close();
  return output;
}
