import { templateOrigin } from './template-origin.mjs';
import crypto from 'node:crypto';
import { execFileSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';

export const MOBILE_TYPOGRAPHY_LEDGER_PATH = path.join(
  'config',
  'mobile-typography-locks.jsonl',
);
const REQUIRED_LOCKED_TEMPLATES = new Set(['dense-discovery', 'near-future-lab-daily-headlines']);

function stableValue(value) {
  if (Array.isArray(value)) {
    return value.map(stableValue);
  }

  if (value && typeof value === 'object') {
    return Object.fromEntries(
      Object.keys(value)
        .sort()
        .map((key) => [key, stableValue(value[key])]),
    );
  }

  return value;
}

export function computeMobileTypographyEntryHash(entry) {
  const { hash: _storedHash, ...payload } = entry;
  return crypto
    .createHash('sha256')
    .update(JSON.stringify(stableValue(payload)))
    .digest('hex');
}

export function loadMobileTypographyLedger(repoRoot) {
  const ledgerPath = path.join(repoRoot, MOBILE_TYPOGRAPHY_LEDGER_PATH);
  const ledgerRaw = fs.readFileSync(ledgerPath, 'utf8');
  assertLedgerExtendsGitParent(repoRoot, ledgerRaw);
  const lines = ledgerRaw
    .split(/\r?\n/)
    .filter((line) => line.trim() && !line.trimStart().startsWith('#'));
  const entries = lines.map((line, index) => {
    try {
      return JSON.parse(line);
    } catch (error) {
      throw new Error(
        `Invalid mobile typography ledger JSON on line ${index + 1}: ${error.message}`,
      );
    }
  });

  const latestHashByTemplate = new Map();
  const latestSequenceByTemplate = new Map();

  entries.forEach((entry, index) => {
    const lineNumber = index + 1;
    if (!entry.template || !Number.isInteger(entry.sequence)) {
      throw new Error(
        `Mobile typography ledger line ${lineNumber} requires template and integer sequence`,
      );
    }

    const expectedSequence = (latestSequenceByTemplate.get(entry.template) || 0) + 1;
    if (entry.sequence !== expectedSequence) {
      throw new Error(
        `Mobile typography ledger ${entry.template} sequence ${entry.sequence} should be ${expectedSequence}`,
      );
    }

    const expectedPreviousHash = latestHashByTemplate.get(entry.template) || null;
    if (entry.previousHash !== expectedPreviousHash) {
      throw new Error(
        `Mobile typography ledger ${entry.template} sequence ${entry.sequence} breaks the append-only hash chain`,
      );
    }

    const computedHash = computeMobileTypographyEntryHash(entry);
    if (entry.hash !== computedHash) {
      throw new Error(
        `Mobile typography ledger ${entry.template} sequence ${entry.sequence} has been edited in place`,
      );
    }

    latestHashByTemplate.set(entry.template, entry.hash);
    latestSequenceByTemplate.set(entry.template, entry.sequence);
  });

  return { ledgerPath, entries };
}

function assertLedgerExtendsGitParent(repoRoot, ledgerRaw) {
  ['HEAD', 'HEAD^'].forEach((gitRef) => {
    let committedLedgerRaw;
    try {
      committedLedgerRaw = execFileSync(
        'git',
        ['show', `${gitRef}:${MOBILE_TYPOGRAPHY_LEDGER_PATH}`],
        {
          cwd: repoRoot,
          encoding: 'utf8',
          stdio: ['ignore', 'pipe', 'ignore'],
        },
      );
    } catch {
      // The ledger is new at this ref, or the checkout has no accessible
      // parent (for example, a depth-one clone). The hash chain still applies.
      return;
    }

    const committedPrefix = committedLedgerRaw.endsWith('\n')
      ? committedLedgerRaw
      : `${committedLedgerRaw}\n`;
    if (ledgerRaw !== committedLedgerRaw && !ledgerRaw.startsWith(committedPrefix)) {
      throw new Error(
        'Mobile typography ledger is write-once: committed records may not be edited or removed; append a new hash-chained record',
      );
    }
  });
}

export function getLatestMobileTypographyLock(repoRoot, templateName) {
  const ledgerPath = path.join(repoRoot, MOBILE_TYPOGRAPHY_LEDGER_PATH);
  if (!fs.existsSync(ledgerPath)) {
    const isRealCheckout = fs.existsSync(path.join(repoRoot, '.git'));
    if (isRealCheckout && REQUIRED_LOCKED_TEMPLATES.has(templateName)) {
      throw new Error(
        `${templateName} requires the write-once mobile typography ledger at ${ledgerPath}`,
      );
    }
    return { ledgerPath, entry: null };
  }

  const { entries } = loadMobileTypographyLedger(repoRoot);
  const matchingEntries = entries.filter((entry) => entry.template === templateName);
  return {
    ledgerPath,
    entry: matchingEntries.at(-1) || null,
  };
}

function normalizeSelector(selector) {
  return selector
    .replace(/\/\*[\s\S]*?\*\//g, '')
    .split(',')
    .map((part) => part.trim().replace(/\s+/g, ' '))
    .filter(Boolean)
    .join(',');
}

function extractMediaQueryBody(css, breakpoint) {
  const mediaPattern = new RegExp(
    `@media\\s+screen\\s+and\\s*\\(max-width\\s*:\\s*${breakpoint.replace('.', '\\.')}\\s*\\)`,
    'i',
  );
  const match = mediaPattern.exec(css);
  if (!match) {
    throw new Error(`Missing mobile media query for max-width ${breakpoint}`);
  }

  const openingBrace = css.indexOf('{', match.index + match[0].length);
  if (openingBrace === -1) {
    throw new Error(`Malformed mobile media query for max-width ${breakpoint}`);
  }

  let depth = 1;
  for (let index = openingBrace + 1; index < css.length; index += 1) {
    if (css[index] === '{') depth += 1;
    if (css[index] === '}') depth -= 1;
    if (depth === 0) {
      return css.slice(openingBrace + 1, index);
    }
  }

  throw new Error(`Unclosed mobile media query for max-width ${breakpoint}`);
}

function parseDeclarations(body) {
  return Object.fromEntries(
    body
      .split(';')
      .map((declaration) => declaration.trim())
      .filter(Boolean)
      .map((declaration) => {
        const colonIndex = declaration.indexOf(':');
        if (colonIndex === -1) return [declaration, ''];
        return [
          declaration.slice(0, colonIndex).trim().toLowerCase(),
          normalizeDeclarationValue(declaration.slice(colonIndex + 1)),
        ];
      }),
  );
}

function normalizeDeclarationValue(value) {
  return value
    .trim()
    .replace(/\s+/g, ' ')
    .replace(/\s*!important\b/i, ' !important');
}

function expectedValues(expectedValue) {
  return Array.isArray(expectedValue) ? expectedValue : [expectedValue];
}

function matchesExpectedDeclaration(actualValue, expectedValue) {
  return expectedValues(expectedValue).some(
    (candidate) => actualValue === normalizeDeclarationValue(candidate),
  );
}

function parsePixelValue(value) {
  const match = /^(-?\d+(?:\.\d+)?)px(?:\s*!important)?$/i.exec(
    normalizeDeclarationValue(value),
  );
  return match ? Number(match[1]) : null;
}

function matchesMobileFontSize(actualValue, expectedValue, policy = 'ceiling') {
  const normalizedActual = normalizeDeclarationValue(actualValue || '');
  const actualPixels = parsePixelValue(normalizedActual);
  if (actualPixels === null) return false;

  const actualImportant = /\s*!important$/i.test(normalizedActual);
  return expectedValues(expectedValue).some((candidate) => {
    const normalizedCandidate = normalizeDeclarationValue(candidate);
    const candidatePixels = parsePixelValue(normalizedCandidate);
    const candidateImportant = /\s*!important$/i.test(normalizedCandidate);
    const matchesPixels = policy === 'exact'
      ? actualPixels === candidatePixels
      : actualPixels <= candidatePixels;
    return (
      candidatePixels !== null &&
      actualImportant === candidateImportant &&
      matchesPixels
    );
  });
}

function formatExpectedValues(expectedValue) {
  return expectedValues(expectedValue).map((value) => `"${value}"`).join(' or ');
}

function parseCssRules(css) {
  const rules = new Map();
  const rulePattern = /([^{}]+)\{([^{}]*)\}/g;
  let match;

  while ((match = rulePattern.exec(css)) !== null) {
    const declarations = parseDeclarations(match[2]);
    normalizeSelector(match[1])
      .split(',')
      .map((selector) => selector.trim())
      .filter(Boolean)
      .forEach((selector) => rules.set(selector, declarations));
  }

  return rules;
}

function selectorMatchesRenderedMarkup(document, selector) {
  const applicabilitySelector = selector.split(',')[0].trim();
  try {
    return document.querySelector(applicabilitySelector) !== null;
  } catch (error) {
    throw new Error(
      `Invalid locked mobile typography selector "${applicabilitySelector}": ${error.message}`,
    );
  }
}

function parseRenderedMarkup(html) {
  const markup = html
    .replace(/<style\b[^>]*>[\s\S]*?<\/style>/gi, '')
    .replace(/<script\b[^>]*>[\s\S]*?<\/script>/gi, '');
  return new JSDOM(markup).window.document;
}

function verifyRoleRules(css, lock, sourceLabel, { renderedHtml = null } = {}) {
  const mobileCss = extractMediaQueryBody(css, lock.breakpoint);
  const rules = parseCssRules(mobileCss);
  const renderedDocument = renderedHtml === null || renderedHtml === undefined
    ? null
    : parseRenderedMarkup(renderedHtml);

  lock.roles.forEach((role) => {
    const selector = normalizeSelector(role.selector);
    const applicabilitySelector = selector.split(',')[0].trim();
    const declarations = rules.get(applicabilitySelector);
    if (!declarations) {
      if (renderedDocument && !selectorMatchesRenderedMarkup(renderedDocument, selector)) return;

      throw new Error(
        `${sourceLabel} is missing locked mobile typography selector for ${role.id}: ${role.selector}`,
      );
    }

    Object.entries(role.declarations).forEach(([property, expectedValue]) => {
      const actualValue = declarations[property.toLowerCase()];
      const matchesExpected =
        property.toLowerCase() === 'font-size'
          ? matchesMobileFontSize(actualValue, expectedValue, lock.fontSizePolicy)
          : matchesExpectedDeclaration(actualValue, expectedValue);
      if (!matchesExpected) {
        const expectation =
            property.toLowerCase() === 'font-size'
            ? lock.fontSizePolicy === 'exact'
              ? `exactly ${formatExpectedValues(expectedValue)}`
              : `at most ${formatExpectedValues(expectedValue)}`
            : formatExpectedValues(expectedValue);
        throw new Error(
          `${sourceLabel} mobile typography drift for ${role.id} ${property}: expected ${expectation}, found "${actualValue || 'missing'}"`,
        );
      }
    });
  });
}

function verifySectionStyleTokens(sectionStyles, lock, sourceLabel) {
  Object.entries(lock.sectionStyleTokens || {}).forEach(([pathExpression, expectedValue]) => {
    const actualValue = pathExpression
      .split('.')
      .reduce((value, key) => value?.[key], sectionStyles);
    const acceptedValues = expectedValues(expectedValue);
    const isFontSizeToken = pathExpression.startsWith('globalOverrides.mobileAdjustments.') &&
      pathExpression.endsWith('.fontSize');
    const matchesToken = isFontSizeToken
      ? matchesMobileFontSize(actualValue, expectedValue, lock.fontSizePolicy)
      : acceptedValues.includes(actualValue);
    if (!matchesToken) {
        const expectation = isFontSizeToken
        ? lock.fontSizePolicy === 'exact'
          ? `exactly ${formatExpectedValues(expectedValue)}`
          : `at most ${formatExpectedValues(expectedValue)}`
        : formatExpectedValues(expectedValue);
      throw new Error(
        `${sourceLabel} mobile typography token drift for ${pathExpression}: expected ${expectation}, found "${actualValue ?? 'missing'}"`,
      );
    }
  });
}

// Share the same source checks with the MCP before it writes a proposed
// layout or style file. The build also checks the final rendered email.
export function verifyMobileTypographySource(templateName, layout, sectionStyles, entry) {
  const mobileAd = sectionStyles.sectionStyles?.['ad-block']?.mobileDescriptionStyles;
  const layoutCss = layout.replace(
    /{{\s*mobileAdCopy(FontSize|LineHeight|FontWeight|FontFamily)\s*\|\|\s*'([^']+)'\s*}}/g,
    (_, name, fallback) => mobileAd?.[name[0].toLowerCase() + name.slice(1)] || fallback,
  );
  verifyRoleRules(layoutCss, entry, `${templateName} layout`);
  verifySectionStyleTokens(sectionStyles, entry, `${templateName} section-styles.json`);
}

export function verifyMobileTypographyLock({
  repoRoot,
  templateName,
  renderedHtml,
  sourcePath,
  outputHtmlPath,
  outputName,
  ignoredAuthoredOverrides = [],
}) {
  const own = getLatestMobileTypographyLock(repoRoot, templateName);
  const origin = templateOrigin(repoRoot, templateName);
  const { ledgerPath, entry } = own.entry || origin === templateName
    ? own : getLatestMobileTypographyLock(repoRoot, origin);
  if (!entry) return null;

  const layoutPath = path.join(repoRoot, 'templates', templateName, 'layouts', 'main.html');
  const sectionStylesPath = path.join(
    repoRoot,
    'templates',
    templateName,
    'section-styles.json',
  );
  const layout = fs.readFileSync(layoutPath, 'utf8');
  const sectionStyles = JSON.parse(fs.readFileSync(sectionStylesPath, 'utf8'));

  verifyMobileTypographySource(templateName, layout, sectionStyles, entry);
  verifyRoleRules(renderedHtml, entry, `${outputName} rendered HTML`, {
    renderedHtml,
  });

  return {
    schemaVersion: 2,
    status: 'verified',
    template: templateName,
    outputName,
    sourcePath,
    outputHtmlPath,
    verifiedAt: new Date().toISOString(),
    lock: {
      ledgerPath,
      sequence: entry.sequence,
      hash: entry.hash,
      fontSizePolicy: entry.fontSizePolicy || 'ceiling',
      recordedAt: entry.recordedAt,
      reason: entry.reason,
      breakpoint: entry.breakpoint,
    },
    roles: entry.roles.map((role) => ({
      id: role.id,
      selector: role.selector,
      declarations: role.declarations,
    })),
    baseRoles: (entry.baseRoles || []).map((role) => ({
      id: role.id,
      selector: role.selector,
      declarations: role.declarations,
    })),
    // Historical ledger entries may contain baseRoles, but rendered base
    // typography is intentionally advisory metadata rather than a build gate.
    warnings: [],
    ignoredAuthoredOverrides,
  };
}
