// Backoffice's active publication manifest identifies the published issue.
// Its sitemap supplies the exact reader-facing URL, including any suffix and
// trailing slash. Reading both files never stages or publishes an issue.
import { readFile } from 'node:fs/promises';
import path from 'node:path';
import { JSDOM } from 'jsdom';

import { probePublicHttps } from './public-url-probe.mjs';
import { buildShareEmailHref, inferYearFromIssueId } from './view-online-link.mjs';

function publishedIssueKeys(manifest, issueId) {
  if (manifest.version !== 1 || !Array.isArray(manifest.published)) {
    throw new Error('Backoffice newsletter publication manifest is invalid.');
  }
  const key = `${inferYearFromIssueId(issueId)}/${issueId}`;
  return manifest.published.filter((entry) => typeof entry === 'string'
    && (entry === key || entry.startsWith(`${key}--`)));
}

function getRegisteredReaderUrl(sitemap, issueKeys) {
  const xml = new JSDOM(sitemap, { contentType: 'text/xml' });
  return [...xml.window.document.querySelectorAll('url > loc')].map((location) => location.textContent.trim())
    .filter((href) => {
      const url = URL.canParse(href) ? new URL(href) : null;
      if (url?.origin !== 'https://nearfuturelaboratory.com' || url.search || url.hash || url.username || url.password) {
        return false;
      }
      const [collection, year, slug, extra] = url.pathname.split('/').filter(Boolean);
      return collection === 'newsletters' && !extra && issueKeys.includes(`${year}/${slug}`);
    });
}

export async function resolveStrategicSignalsPublication(issueId, {
  publicationRoot,
  checkUrl = probePublicHttps,
}) {
  const manifest = JSON.parse(await readFile(path.join(publicationRoot, '_newsletter-publication.json'), 'utf8'));
  const issueKeys = publishedIssueKeys(manifest, issueId);
  if (issueKeys.length === 0) throw new Error(`No active Backoffice publication for ${issueId}.`);

  const sitemap = await readFile(path.join(publicationRoot, 'sitemap-0.xml'), 'utf8');
  const urls = new Set(getRegisteredReaderUrl(sitemap, issueKeys));
  if (urls.size !== 1) throw new Error(`Expected one registered reader URL for ${issueId}; found ${urls.size}.`);

  const [href] = urls;
  const result = await checkUrl(href);
  if (!result.valid) {
    throw new Error(`Registered reader URL for ${issueId} failed live verification (${result.error || `HTTP ${result.status}`}).`);
  }
  if (!result.contentType?.startsWith('text/html')
      || new URL(result.url).pathname.replace(/\/$/, '') !== new URL(href).pathname.replace(/\/$/, '')
      || new URL(result.url).origin !== 'https://nearfuturelaboratory.com'
      || new URL(result.url).search) {
    throw new Error(`Registered reader URL for ${issueId} did not resolve to the registered issue page.`);
  }
  return href;
}

export async function injectStrategicSignalsShare(newsletterData, {
  repoRoot, publicationMode, previewMode, logger = console,
}) {
  if (publicationMode !== 'public-issue') return;
  if (newsletterData.webPublicationStatus !== 'published') {
    if (previewMode) return;
    throw new Error('Strategic Signals is a draft. Use --preview for browser review or --publication-mode=campaign for a controlled inbox test.');
  }

  const backofficeRoot = process.env.NFL_BACKOFFICE_ROOT || path.resolve(repoRoot, '..', 'nfl-backoffice');
  let href;
  try {
    href = await resolveStrategicSignalsPublication(newsletterData.issueId, {
      publicationRoot: path.join(backofficeRoot, 'dist'),
    });
  } catch (error) {
    if (!previewMode) throw error;
    logger.warn(`Strategic Signals share actions omitted from preview: ${error.message}`);
    return;
  }

  const share = newsletterData.sections.find((section) => section.type === 'share_this');
  share.shareUrl = { href, label: `${newsletterData.issueId} | Open online`, category: 'issue-nav' };
  share.emailHref = buildShareEmailHref(href, newsletterData.title);
  share.sharePresentation.copy = 'Send the public issue link to someone who would find it useful.';
}
