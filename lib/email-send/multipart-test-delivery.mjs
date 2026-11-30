import { createHash } from 'node:crypto';
import { JSDOM } from 'jsdom';

import { probePublicHttps, requirePublicHttps } from '../newsletter-core/public-url-probe.mjs';

const UNSUBSCRIBE_PLACEHOLDER = '[unsubscribe]';
const MAX_TEST_HTML_BYTES = 100 * 1024;

function inspectHtml(html) {
  const document = new JSDOM(html).window.document;
  return {
    links: [...new Set([...document.querySelectorAll('a[href]')].map((link) => link.getAttribute('href')))],
    images: [...new Set([...document.images].map((image) => image.getAttribute('src')))],
    unsubscribes: document.querySelectorAll('a[href="[unsubscribe]"]').length,
  };
}

function requirePlainAddress(address) {
  if (!/^[^\s<>,?&@]+@[a-z0-9.-]+\.[a-z]{2,}$/i.test(address || '')) {
    throw new Error('Multipart tests require a single plain sender and recipient email address.');
  }
}

// Use the same deterministic substitutions in dry runs and dispatch. The
// test opt-out opens a message to the sender and cannot modify subscriptions.
export function prepareMultipartTestDelivery(html, text, config, expectedRecipient) {
  requirePlainAddress(config.fromAddress);
  requirePlainAddress(expectedRecipient);
  if (config.toAddresses.length !== 1 || config.toAddresses[0].toLowerCase() !== expectedRecipient.toLowerCase()) {
    throw new Error('The approved --to address must be the only address in SES_TO.');
  }
  if (!/^\[TEST\] \S/.test(config.subjectLine)) {
    throw new Error('Multipart SES tests require an explicit subject starting with [TEST].');
  }
  if (!text.trim() || text.split(/\r?\n/).filter((line) => line === UNSUBSCRIBE_PLACEHOLDER).length !== 1
      || inspectHtml(html).unsubscribes !== 1) {
    throw new Error('Multipart tests require a populated text companion and one unsubscribe placeholder in each part.');
  }

  const unsubscribeHref = `mailto:${config.fromAddress}?subject=Newsletter%20test%20unsubscribe`;
  const htmlBody = html.replace(/\bhref=(["'])\[unsubscribe\]\1/i, `href="${unsubscribeHref}"`);
  const textBody = text.replace(/^\[unsubscribe\]\r?$/m, unsubscribeHref);
  if (htmlBody.includes(UNSUBSCRIBE_PLACEHOLDER) || textBody.includes(UNSUBSCRIBE_PLACEHOLDER)) {
    throw new Error('Unresolved unsubscribe placeholder in multipart test payload.');
  }
  if (Buffer.byteLength(htmlBody, 'utf8') > MAX_TEST_HTML_BYTES) {
    throw new Error('Test HTML exceeds the 100 KiB clipping budget.');
  }
  return { htmlBody, textBody, unsubscribeHref };
}

// Validate rendered URLs in both MIME parts, plus all rendered image sources.
// Absolute URLs on their own text lines stay intact in the authored companion.
export async function verifyMultipartTestLinks({ htmlBody, textBody }, { checkUrl = probePublicHttps } = {}) {
  const { links, images } = inspectHtml(htmlBody);
  const textLinks = textBody.split(/\r?\n/).filter((line) => /^(?:https?:\/\/|mailto:)/i.test(line));
  if (!textLinks.every((link) => links.includes(link))) {
    throw new Error('Plain text contains a destination missing from the matching HTML.');
  }
  const destinations = new Set([...links, ...textLinks].filter((link) => !link.startsWith('mailto:')));
  const checks = new Set([...destinations, ...images]);
  await Promise.all([...checks].map(async (url) => {
    const publicUrl = requirePublicHttps(url);
    const result = await checkUrl(publicUrl.href);
    if (!result.valid || (images.includes(url) && !result.contentType?.startsWith('image/'))) {
      throw new Error(`Public test destination did not validate: ${publicUrl.href} (${result.error || `HTTP ${result.status}`}).`);
    }
  }));
  return { destinations: destinations.size, images: images.length };
}

export function fingerprintSesTestPayload(input) {
  return createHash('sha256').update(JSON.stringify(input), 'utf8').digest('hex');
}
