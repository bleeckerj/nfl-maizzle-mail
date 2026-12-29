#!/usr/bin/env node

import fs from 'fs';
import { itemContainerStyles } from './template-schema-contracts/item-container-styles.mjs';
import path from 'path';
import { singleColumnBorderRadius } from './template-schema-contracts/single-column-border-radius.mjs';
import { shortTakeSourceSectionSchema } from './template-schema-contracts/short-take.mjs';
import { socialCardFooterProperties } from './template-schema-contracts/social-card-footer.mjs';
import { socialCardLogoPositionSchema } from './template-schema-contracts/social-card-logo-position.mjs';

const USAGE = `
Generate a JSON Schema from a Maizzle template by scanning templates/components for data reads.

Usage:
  node scripts/generate-template-schema.mjs --entry templates/<template>/newsletter.html --output templates/<template>/newsletter.schema.discovered.json

Options:
  --entry <path>     Entry template HTML (required)
  --output <path>    Output schema path (required)
  --root <path>      Repo root (default: process.cwd())
`;

function parseArgs(argv) {
  const args = {};
  for (let i = 2; i < argv.length; i++) {
    const arg = argv[i];
    if (arg === '--help' || arg === '-h') args.help = true;
    else if (arg === '--entry') args.entry = argv[++i];
    else if (arg === '--output') args.output = argv[++i];
    else if (arg === '--root') args.root = argv[++i];
    else throw new Error(`Unknown arg: ${arg}`);
  }
  return args;
}

function readText(filePath) {
  return fs.readFileSync(filePath, 'utf8');
}

function fileExists(filePath) {
  try {
    fs.accessSync(filePath, fs.constants.R_OK);
    return true;
  } catch {
    return false;
  }
}

function resolveRepoPath(repoRoot, maybeRelativePath) {
  if (!maybeRelativePath) return null;
  if (path.isAbsolute(maybeRelativePath)) return maybeRelativePath;
  return path.resolve(repoRoot, maybeRelativePath);
}

function extractSrcAttributes(html) {
  const sources = [];
  const patterns = [
    /<component\b[^>]*\bsrc="([^"]+)"[^>]*>/gi,
    /<extends\b[^>]*\bsrc="([^"]+)"[^>]*>/gi,
  ];
  for (const pattern of patterns) {
    let match;
    while ((match = pattern.exec(html)) !== null) {
      sources.push(match[1]);
    }
  }
  return sources;
}

function collectTemplateGraph(entryAbsPath, repoRoot) {
  const visited = new Set();
  const queue = [entryAbsPath];

  while (queue.length) {
    const current = queue.pop();
    const normalized = path.resolve(current);
    if (visited.has(normalized)) continue;
    if (!fileExists(normalized)) continue;

    visited.add(normalized);
    const html = readText(normalized);
    const srcs = extractSrcAttributes(html);

    for (const src of srcs) {
      const resolved = resolveRepoPath(repoRoot, src);
      if (resolved) queue.push(resolved);
    }
  }

  return [...visited].sort();
}

function extractExpressions(html) {
  const expressions = [];
  const tokenRe =
    /(\{\{\{[\s\S]*?\}\}\}|\{\{[\s\S]*?\}\}|<\/if>|<\/each>|<if\b[^>]*\bcondition="[^"]+"[^>]*>|<each\b[^>]*\bloop="[^"]+"[^>]*>)/g;

  let match;
  while ((match = tokenRe.exec(html)) !== null) {
    const token = match[1];

    if (token.startsWith('{{{')) {
      const expr = token.slice(3, -3).trim();
      if (expr) expressions.push({ kind: 'mustache', expr });
      continue;
    }

    if (token.startsWith('{{')) {
      const expr = token.slice(2, -2).trim();
      if (expr) expressions.push({ kind: 'mustache', expr });
      continue;
    }

    if (token.startsWith('<if')) {
      const m = /<if\b[^>]*\bcondition="([^"]+)"[^>]*>/.exec(token);
      const expr = m?.[1]?.trim();
      if (expr) expressions.push({ kind: 'if_open', expr });
      continue;
    }

    if (token === '</if>') {
      expressions.push({ kind: 'if_close' });
      continue;
    }

    if (token.startsWith('<each')) {
      const m = /<each\b[^>]*\bloop="([^"]+)"[^>]*>/.exec(token);
      const expr = m?.[1]?.trim();
      if (expr) expressions.push({ kind: 'each_open', expr });
      continue;
    }

    if (token === '</each>') {
      expressions.push({ kind: 'each_close' });
      continue;
    }
  }

  return expressions;
}

const IDENT = /[A-Za-z_$][0-9A-Za-z_$]*/.source;

// Matches chains like:
//   section.containerStyles.backgroundColor
//   themeColors['books-accessories']
//   item.images[0].src  (indexes are ignored; we only keep property key)
const MEMBER_CHAIN = new RegExp(
  `(${IDENT})(?:\\s*(?:\\.${IDENT}|\\[\\s*(['\\\"])\\s*([^'\\\"]+)\\s*\\2\\s*\\]|\\[\\s*\\d+\\s*\\]))+`,
  'g'
);

const IGNORE_ROOT_IDENTIFIERS = new Set([
  'Math', 'Object', 'Array', 'String', 'Number', 'Boolean', 'Date', 'JSON',
  'console', 'process', 'require', 'module', 'exports', 'global', 'this',
  'undefined', 'null', 'true', 'false',
  'loop',
  'typeof', 'instanceof', 'new', 'return', 'if', 'else', 'for', 'while',
  'switch', 'case', 'break', 'continue', 'try', 'catch', 'finally', 'throw',
]);

function normalizeChainText(raw) {
  // Remove numeric indices like [0]
  return raw.replace(/\[\s*\d+\s*\]/g, '');
}

function chainToSegments(chainText) {
  // Example: themeColors['books-accessories'].linkAccent -> ["themeColors","books-accessories","linkAccent"]
  const segments = [];
  let i = 0;

  // leading identifier
  const leadMatch = new RegExp(`^${IDENT}`).exec(chainText);
  if (!leadMatch) return null;
  segments.push(leadMatch[0]);
  i += leadMatch[0].length;

  while (i < chainText.length) {
    const ch = chainText[i];
    if (ch === '.') {
      i++;
      const m = new RegExp(`^${IDENT}`).exec(chainText.slice(i));
      if (!m) return null;
      segments.push(m[0]);
      i += m[0].length;
      continue;
    }
    if (ch === '[') {
      const rest = chainText.slice(i);
      const m = /^\[\s*(['"])\s*([^'"]+)\s*\1\s*\]/.exec(rest);
      if (!m) return null;
      segments.push(m[2]);
      i += m[0].length;
      continue;
    }
    // Unknown token; bail
    return null;
  }

  return segments;
}

function parseEachLoop(loopExpr) {
  // PostHTML supports both "item in section.items" and indexed loops such as
  // "section, sectionIndex in sections". The index is a rendering local.
  const m = /^\s*([A-Za-z_$][0-9A-Za-z_$]*)(?:\s*,\s*([A-Za-z_$][0-9A-Za-z_$]*))?\s+in\s+(.+?)\s*$/.exec(loopExpr);
  if (!m) return null;
  return { varName: m[1], indexName: m[2], collectionExpr: m[3].trim() };
}

function parseSectionTypeConstants(expr) {
  // Detect `section.type === 'books-accessories'` patterns
  const types = [];
  const re = /\bsection\.type\s*={2,3}\s*(['"])([^'"]+)\1/g;
  let m;
  while ((m = re.exec(expr)) !== null) {
    types.push(m[2]);
  }
  return types;
}

function segmentsToPath(segments) {
  return segments.join('.');
}

function applyBindings(segments, bindings) {
  const [root, ...rest] = segments;
  const bound = bindings.get(root);
  if (!bound) return segments;
  return [...bound, ...rest];
}

function collectDataPathsFromExpression(expr, bindings) {
  const paths = new Set();
  const text = normalizeChainText(expr);

  let match;
  while ((match = MEMBER_CHAIN.exec(text)) !== null) {
    const rawChain = match[0];
    const segments = chainToSegments(rawChain);
    if (!segments) continue;

    // Ignore obvious globals unless they are loop variables/bindings
    const root = segments[0];
    if (IGNORE_ROOT_IDENTIFIERS.has(root) && !bindings.has(root)) continue;

    const withBindings = applyBindings(segments, bindings);

    // Ignore JS/engine fields that are not part of the data shape.
    if (withBindings[withBindings.length - 1] === 'length') continue;
    if (withBindings[0] === 'loop') continue;

    paths.add(segmentsToPath(withBindings));
  }

  // Also add plain identifiers like "title" when used alone.
  // Keep this conservative to reduce noise.
  const bareId = new RegExp(`\\b(${IDENT})\\b`, 'g');
  while ((match = bareId.exec(expr)) !== null) {
    const ident = match[1];
    if (IGNORE_ROOT_IDENTIFIERS.has(ident)) continue;
    if (bindings.has(ident)) continue; // loop vars are not root keys
    // Heuristic: only accept a few well-known root locals without being too loose
      if (['title', 'preheader', 'ogImage', 'header', 'intro', 'sections', 'footer', 'themeColors', 'theme'].includes(ident)) {
      paths.add(ident);
    }
  }

  return paths;
}

function addPathToSchema(schema, dottedPath) {
  const tokens = dottedPath.split('.').filter(Boolean);
  let current = schema;

  for (let i = 0; i < tokens.length; i++) {
    const token = tokens[i];
    const isArray = token.endsWith('[*]');
    const prop = isArray ? token.slice(0, -3) : token;
    const isLeaf = i === tokens.length - 1;

    if (!current.properties) current.properties = {};
    if (!current.additionalProperties && current.additionalProperties !== false) {
      // do nothing
    }

    if (!current.properties[prop]) {
      current.properties[prop] = {};
    }

    const node = current.properties[prop];

    if (isArray) {
      // If we previously inferred an object here, prefer array and clear object-specific hints.
      if (node.type !== 'array') {
        node.type = 'array';
      }
      node.items = node.items || { type: 'object', properties: {}, additionalProperties: false };
      delete node.properties;
      delete node.additionalProperties;
      current = node.items;
      continue;
    }

    if (isLeaf) {
      // Leave leaf unconstrained; we only care about allowed keys.
      if (node.type === undefined && node.properties === undefined && node.items === undefined) {
        // Keep as-is (empty schema)
      }
      continue;
    }

    // If we previously inferred an array here, keep it as an array and descend into its items.
    // This avoids accidentally converting arrays to objects because of a later expression.
    if (node.type === 'array') {
      node.items = node.items || { type: 'object', properties: {}, additionalProperties: false };
      current = node.items;
      continue;
    }

    // Intermediate object
    if (node.type !== 'object') {
      node.type = 'object';
      node.properties = node.properties || {};
      node.additionalProperties = node.additionalProperties ?? false;
    }

    current = node;
  }
}

function buildSchemaFromPaths(paths) {
  const root = {
    $schema: 'http://json-schema.org/draft-07/schema#',
    title: 'Derived Newsletter Schema',
    type: 'object',
    properties: {},
    additionalProperties: false,
  };

  for (const p of paths) {
    addPathToSchema(root, p);
  }

  // Escape hatch for freeform metadata.
  root.properties.meta = { type: 'object', additionalProperties: true };

  // Common injected objects can be treated as maps to avoid noisy false positives.
  for (const key of ['themeColors', 'sectionStyles', 'theme', 'page']) {
    if (root.properties[key]) {
      root.properties[key].type = 'object';
      root.properties[key].additionalProperties = true;
      delete root.properties[key].properties;
    }
  }

  return root;
}

function addPathsWithPrefix(targetSchema, paths, prefix) {
  for (const p of paths) {
    if (!p.startsWith(prefix)) continue;
    const stripped = p.slice(prefix.length);
    if (!stripped) continue;
    addPathToSchema(targetSchema, stripped);
  }
}

function makeTypedSectionVariant(type, baseSectionPaths, baseItemPaths, typePaths) {
  if (type === 'short-take') return shortTakeSourceSectionSchema();
  const sectionSchema = { type: 'object', properties: {}, additionalProperties: false };
  const itemSchema = { type: 'object', properties: {}, additionalProperties: false };

  addPathsWithPrefix(sectionSchema, baseSectionPaths, 'sections[*].');
  addPathsWithPrefix(itemSchema, baseItemPaths, 'sections[*].items[*].');

  addPathsWithPrefix(sectionSchema, typePaths, 'sections[*].');
  addPathsWithPrefix(itemSchema, typePaths, 'sections[*].items[*].');

  // These are injected by the build pipeline for all sections.
  sectionSchema.properties.headingStylesInline = sectionSchema.properties.headingStylesInline || {};
  sectionSchema.properties.linkStylesInline = sectionSchema.properties.linkStylesInline || {};

  sectionSchema.properties.type = { const: type };
  sectionSchema.properties.items = { type: 'array', items: itemSchema };

  // The build pipeline may inject style objects onto sections even if the template
  // mostly references their inline-string derivatives. Keep the maps extensible for
  // template-specific style keys, while reserving the CSS background property name:
  // newsletter authoring uses backgroundColor for both solid fills and gradients.
  const containerStylesSchema = {
    type: ['object', 'null'],
    properties: {
      backgroundColor: {
        description: 'Use for solid colors and CSS gradients such as linear-gradient(...).',
      },
    },
    additionalProperties: true,
    not: {
      required: ['background'],
    },
  };

  for (const styleKey of ['containerStyles', 'contentStyles', 'headingStyles', 'linkStyles']) {
    // Allow null because upstream preprocessors may explicitly set these to null.
    sectionSchema.properties[styleKey] = styleKey === 'containerStyles'
      ? containerStylesSchema
      : { type: ['object', 'null'], additionalProperties: true };
  }

  return sectionSchema;
}

function findTypedSectionVariant(schema, type) {
  const variants = schema?.properties?.sections?.items?.allOf;
  if (!Array.isArray(variants)) return null;

  return (
    variants.find((variant) => variant?.if?.properties?.type?.const === type)?.then
    || null
  );
}

function findTypedSectionVariantEntry(schema, type) {
  const variants = schema?.properties?.sections?.items?.allOf;
  if (!Array.isArray(variants)) return null;

  return variants.find((variant) => variant?.if?.properties?.type?.const === type) || null;
}

/**
 * The template scan can only see fields read directly by Maizzle templates.
 * Some authoring-only keys are valid before normalization or hydration, so we
 * layer those allowances back onto the derived schema here.
 */
function applyDerivedSchemaOverrides(schema, entryAbsPath) {
  for (const rootKey of ['newsletterFormat', 'ogImageAltText', 'pubDate', 'publicationMode', 'webPublicationStatus']) {
    if (!schema?.properties?.[rootKey]) {
      schema.properties[rootKey] = {};
    }
  }
  schema.properties.publicationMode = {
    type: 'string',
    default: 'public-issue',
  };
  schema.properties.webPublicationStatus = {
    type: 'string',
    enum: ['draft', 'published'],
    default: 'draft',
    description: 'Controls whether the built issue may be exposed on the public newsletter site.',
  };
  // socialCard is an authoring contract even though the Maizzle template
  // receives it through the social-card export path. Keep the complete
  // nested shape in the generated schema so starters cannot silently omit it.
  schema.properties.socialCard = {
    type: ['object', 'null'],
    properties: {
      topLine: { type: ['string', 'null'], description: 'First line of the lower text block.' },
      middleLine: { type: ['string', 'null'], description: 'Line below topLine in the lower text block.' },
      bottomLine: { type: ['string', 'null'], description: 'Headline below middleLine by default. With titlePosition set to top-right, the headline moves to the upper right.' },
      kicker: { type: ['string', 'null'], deprecated: true, description: 'Compatibility name for topLine.' },
      subtitle: { type: ['string', 'null'], deprecated: true, description: 'Compatibility name for middleLine.' },
      title: { type: ['string', 'null'], deprecated: true, description: 'Compatibility name for bottomLine.' },
      backgroundImage: {},
      logoUrl: {},
      logoPosition: socialCardLogoPositionSchema(),
      textNudge: {
        type: 'object',
        description: 'Translate the top, middle, and bottom lines in output pixels. Opposing directions subtract. The logo and footer stay in place.',
        properties: {
          north: { type: ['number', 'null'], minimum: 0, default: null, description: 'Output pixels up, or null for no movement.' },
          south: { type: ['number', 'null'], minimum: 0, default: null, description: 'Output pixels down, or null for no movement.' },
          east: { type: ['number', 'null'], minimum: 0, default: null, description: 'Output pixels right, or null for no movement.' },
          west: { type: ['number', 'null'], minimum: 0, default: null, description: 'Output pixels left, or null for no movement.' },
        },
        additionalProperties: false,
      },
      baseFontSizePt: { type: ['number', 'null'], exclusiveMinimum: 0, default: 33, description: "Shared point size multiplied by each line's font scale. Omit to use 33 points." },
      topLineFontSizePt: { type: ['number', 'null'], exclusiveMinimum: 0, default: null, description: "Absolute point size for the top line. Overrides the shared base and scale." },
      middleLineFontSizePt: { type: ['number', 'null'], exclusiveMinimum: 0, default: null, description: "Absolute point size for the middle line. Overrides the shared base and scale." },
      bottomLineFontSizePt: { type: ['number', 'null'], exclusiveMinimum: 0, default: null, description: "Absolute point size for the bottom line. Overrides the shared base and scale." },
      footerFontSizePt: { type: ['number', 'null'], exclusiveMinimum: 0, default: null, description: "Absolute point size for the footer. Overrides the shared base and scale." },
      topLineFont: { type: 'string', default: 'nfl-kicker' },
      topLineFontScale: { type: 'number', default: 1 },
      middleLineFont: { type: 'string', default: 'nfl-subtitle' },
      middleLineFontScale: { type: 'number', default: 0.9 },
      bottomLineFont: { type: 'string', default: 'nfl-title-untitled' },
      bottomLineFontScale: { type: 'number', default: 0.7 },
      kickerFont: { type: 'string', deprecated: true, description: 'Compatibility name for topLineFont.' },
      kickerFontScale: { type: 'number', deprecated: true, description: 'Compatibility name for topLineFontScale.' },
      subtitleFont: { type: 'string', deprecated: true, description: 'Compatibility name for middleLineFont.' },
      subtitleFontScale: { type: 'number', deprecated: true, description: 'Compatibility name for middleLineFontScale.' },
      titleFont: { type: 'string', deprecated: true, description: 'Compatibility name for bottomLineFont.' },
      titleFontScale: { type: 'number', deprecated: true, description: 'Compatibility name for bottomLineFontScale.' },
      ...socialCardFooterProperties(),
      backgroundOpacity: { type: 'number' },
      backgroundHueRotate: { type: 'number' },
      backgroundSaturation: { type: 'number' },
      overlayStrength: { type: 'number' },
      imageBrightness: { type: 'number' },
      textColor: {},
      mutedTextColor: {},
      kickerColor: {},
      animation: {
        type: 'object',
        properties: {
          mode: {},
          animeModule: {},
          durationMs: { type: 'integer' },
          duration: { type: 'integer' },
          fps: { type: 'integer' },
          loop: { type: 'boolean' },
          posterFrame: { type: 'number' },
          disableForPresets: {
            type: 'array',
            items: { type: 'string' },
          },
        },
        additionalProperties: false,
      },
    },
    additionalProperties: false,
  };
  const footerCtaSchema = schema.properties.footer?.properties?.footerCta;
  if (footerCtaSchema?.properties && !footerCtaSchema.properties.variant) {
    footerCtaSchema.properties.variant = {};
  }

  const footerProperties = schema.properties.footer?.properties;
  if (footerProperties) {
    footerProperties.workCtaLabel = {};
    footerProperties.workCtaUrl = {};
  }

  const viewOnlineLinkSchema = schema.properties.intro?.properties?.viewOnlineLink;
  if (viewOnlineLinkSchema) {
    const trackedViewOnlineLinkSchema = viewOnlineLinkSchema.type === 'object'
      ? {
          ...viewOnlineLinkSchema,
          properties: {
            ...(viewOnlineLinkSchema.properties || {}),
            label: {},
            category: {},
            intent: {},
          },
        }
      : viewOnlineLinkSchema;
    schema.properties.intro.properties.viewOnlineLink = {
      description: "Authored view-online URL or tracked link is preserved. Public builds fill missing or placeholder links from the issue id when available.",
      oneOf: [
        { type: 'string' },
        trackedViewOnlineLinkSchema,
      ],
    };
  }

  const templateId = path.basename(path.dirname(entryAbsPath));

  const calendarEventVariant = findTypedSectionVariant(schema, 'calendar_event');
  if (calendarEventVariant?.properties) {
    Object.assign(calendarEventVariant.properties, {
      id: { type: 'string' },
      slug: { type: 'string' },
      startsAt: { type: 'string' },
      start: { type: 'string' },
      date: { type: 'string' },
      endsAt: { type: 'string' },
      end: { type: 'string' },
      durationMinutes: { type: ['integer', 'number', 'string'] },
      duration: { type: ['integer', 'number', 'string'] },
      timezone: { type: 'string' },
      url: {},
      link: {},
      eventUrl: {},
      displayWeekday: { type: 'string' },
    });
    calendarEventVariant.required = [...new Set([
      ...(calendarEventVariant.required || []),
      'title',
      'startsAt',
    ])];
  }

  const speculativeJobVariant = findTypedSectionVariant(schema, 'speculative-job');
  if (speculativeJobVariant?.properties) {
    const isDailyHeadlines = templateId === 'near-future-lab-daily-headlines';
    schema.definitions = schema.definitions || {};
    schema.definitions.speculativeJobSurfaceStyles = {
      type: ['object', 'null'],
      description: isDailyHeadlines
        ? 'Surface styles for a speculative job section or card. containerStyles sets the shared background and padding around each listing. Section cardStyles sets inner defaults that individual cards can override.'
        : 'Optional surface styles for a speculative job section or card. containerStyles controls the whole jobs area; cardStyles is an optional inner job surface.',
      properties: {
        backgroundColor: { type: 'string', minLength: 1 },
        backgroundGradient: {
          type: 'string',
          pattern: '^linear-gradient\\([^;{}<>]+\\)$',
        },
        contentPadding: { type: 'string', pattern: '^[^;{}<>]+$' },
        padding: {
          type: 'string',
          pattern: '^[^;{}<>]+$',
          ...(isDailyHeadlines ? { description: 'Sets the space around each job in containerStyles and the inner copy padding in cardStyles.' } : {}),
        },
        paddingTop: { type: 'string', pattern: '^[^;{}<>]+$' },
        paddingRight: { type: 'string', pattern: '^[^;{}<>]+$' },
        paddingBottom: { type: 'string', pattern: '^[^;{}<>]+$' },
        paddingLeft: { type: 'string', pattern: '^[^;{}<>]+$' },
        border: { type: 'string', pattern: '^[^;{}<>]+$' },
        borderRadius: { type: 'string', pattern: '^[^;{}<>]+$' },
      },
      allOf: [{
        if: { required: ['backgroundGradient'] },
        then: { required: ['backgroundColor'] },
      }],
      additionalProperties: false,
    };
    Object.assign(speculativeJobVariant.properties, {
      title: { type: 'string', minLength: 1 },
      section_label: { type: 'string', minLength: 1 },
      containerStyles: { $ref: '#/definitions/speculativeJobSurfaceStyles' },
      ...(isDailyHeadlines ? { cardStyles: { $ref: '#/definitions/speculativeJobSurfaceStyles' } } : {}),
      items: {
        type: 'array',
        minItems: 1,
        items: {
          type: 'object',
          required: ['jobRef'],
          properties: {
            jobRef: { type: 'string', pattern: '^[^/]+/[^/]+$' },
            cardStyles: { $ref: '#/definitions/speculativeJobSurfaceStyles' },
            contentStyles: { type: 'object', additionalProperties: true },
            kicker: { type: 'string' },
            headline: { type: 'string' },
            lede: { type: 'string' },
            cta_label: { type: 'string' },
            sponsor: { type: 'string' },
            companyLogo: {
              type: ['object', 'null'],
              required: ['url', 'altText'],
              properties: {
                url: { type: 'string', format: 'uri' },
                altText: { type: 'string', minLength: 1 },
              },
              additionalProperties: false,
            },
            link: {
              anyOf: [
                { type: 'string' },
                { type: 'object', additionalProperties: true },
              ],
            },
            media: {
              type: ['object', 'null'],
              required: ['src', 'altText'],
              properties: {
                src: { type: 'string', format: 'uri' },
                altText: { type: 'string', minLength: 1 },
                width: { type: 'number', exclusiveMinimum: 0 },
                height: { type: 'number', exclusiveMinimum: 0 },
                aspectRatio: { type: 'string', minLength: 1 },
              },
              additionalProperties: false,
            },
          },
          additionalProperties: true,
        },
      },
    });
    speculativeJobVariant.required = ['type', 'items'];
    speculativeJobVariant.additionalProperties = true;
  }

  if (templateId !== 'dense-discovery') return;

  const adjacencyJobsVariant = findTypedSectionVariant(schema, 'adjacency-job-posting');
  if (adjacencyJobsVariant?.properties) {
    adjacencyJobsVariant.properties.brandVariant = {};
    adjacencyJobsVariant.properties.canonicalUrl = {};
    // Editorial exports job tags as a list; the renderer iterates that list.
    adjacencyJobsVariant.properties.tags = {
      type: ['array', 'null'],
      items: { type: 'string' },
      examples: [['design-technology', 'organizational-imagination', 'brand', 'prototyping']],
    };
    // Full logos are exported by Editorial separately from square company icons.
    adjacencyJobsVariant.properties.companyLogo = {
      type: 'object',
      properties: { src: { type: 'string' }, alt: { type: 'string' } },
      additionalProperties: false,
      description: 'Hosted full company logo, rendered at its natural aspect ratio in the job header.',
    };

    const listsSchema = adjacencyJobsVariant.properties.lists;
    const listProperties = listsSchema?.items?.properties;
    if (listProperties) {
      listProperties.id = {};
      // Editable job lists have one source. HTML is build output, with support
      // retained for older HTML-only inputs rather than a second authored copy.
      listProperties.items = {
        type: 'array', items: {},
        description: 'Authoritative editable job-list entries. Inline Markdown is converted to HTML during the build, replacing any stale itemsHtml copy.',
      };
      listProperties.itemsHtml = {
        type: 'array', items: {}, readOnly: true,
        description: 'Build-generated HTML derived from items. Legacy HTML-only lists are accepted when items is absent; items takes precedence when both fields exist. Do not maintain a second copy in editable sources.',
      };
    }
  }

  const adBlockVariant = findTypedSectionVariant(schema, 'ad-block');
  if (adBlockVariant?.properties) {
    adBlockVariant.properties.show_bottom_rule = {
      type: 'boolean',
      default: true,
      description: 'Render the light divider after the ad unless explicitly false.',
    };
  }
  const adBlockItemSchema = adBlockVariant?.properties?.items?.items;
  if (adBlockItemSchema?.properties) {
    adBlockItemSchema.properties.title = {
      type: ['string', 'null'],
      description: 'Heading above this ad\'s image. Overrides the inventory label; an empty string hides the heading.',
      examples: ['Sponsor message'],
    };
    delete adBlockItemSchema.properties.image;
    delete adBlockItemSchema.properties.imageAlt;
    if (!adBlockItemSchema.properties.adId) {
      adBlockItemSchema.properties.adId = {};
    }
  }

  const classifiedsVariant = findTypedSectionVariant(schema, 'classifieds');
  const classifiedsItemSchema = classifiedsVariant?.properties?.items?.items;
  if (classifiedsItemSchema?.properties) {
    const imagesSchema = classifiedsItemSchema.properties.images || {};
    classifiedsItemSchema.properties = {
      title: {},
      companyName: {
        type: 'string',
        description: 'Company name shown beside the company logo in a classifieds item.',
      },
      companyLede: {
        type: 'string',
        default: 'A SPECULATIVE ROLE AT',
        description: 'Optional lede shown above the company name when companyLogo is supplied.',
      },
      companyLogo: {
        type: 'object',
        required: ['src'],
        properties: {
          src: { type: 'string' },
          alt: { type: 'string' },
          link: {},
        },
        additionalProperties: false,
      },
      images: imagesSchema,
      image: {},
      link: {},
      content: {},
      linkText: {},
    };
  }

  const sectionTypeEnum = schema?.properties?.sections?.items?.properties?.type?.enum;
  if (Array.isArray(sectionTypeEnum) && !sectionTypeEnum.includes('image')) {
    const animatedIndex = sectionTypeEnum.indexOf('animated-image');
    sectionTypeEnum.splice(animatedIndex >= 0 ? animatedIndex + 1 : sectionTypeEnum.length, 0, 'image');
  }

  const variants = schema?.properties?.sections?.items?.allOf;
  const animatedImageEntry = findTypedSectionVariantEntry(schema, 'animated-image');
  const imageItemDescriptionSchema = {
    type: 'string',
    description: 'HTML fragment for the image item description; simple tags such as <p>, <a href>, <strong>, and <em> are supported.',
  };
  const itemTitlePlacementSchema = {
    type: 'string',
    enum: ['above-image', 'below-image-centered', 'below-image-before-description'],
    default: 'below-image-before-description',
    description: 'Controls where an image-section item title appears relative to its image and description.',
  };
  const animatedImageVariant = findTypedSectionVariant(schema, 'animated-image');
  if (animatedImageVariant?.properties) {
    const animatedImageItemProperties = animatedImageVariant.properties.items?.items?.properties;
    if (animatedImageItemProperties) {
      animatedImageItemProperties.description = imageItemDescriptionSchema;
    }
    animatedImageVariant.properties.itemTitlePlacement = itemTitlePlacementSchema;
  }
  const imageVariant = findTypedSectionVariant(schema, 'image');
  if (imageVariant?.properties) {
    const imageItemProperties = imageVariant.properties.items?.items?.properties;
    if (imageItemProperties) {
      imageItemProperties.description = imageItemDescriptionSchema;
    }
    imageVariant.properties.itemTitlePlacement = itemTitlePlacementSchema;
  }
  if (Array.isArray(variants) && animatedImageEntry && !findTypedSectionVariantEntry(schema, 'image')) {
    const imageEntry = JSON.parse(JSON.stringify(animatedImageEntry));
    imageEntry.if.properties.type.const = 'image';
    imageEntry.then.properties.type.const = 'image';
    const animatedIndex = variants.indexOf(animatedImageEntry);
    variants.splice(animatedIndex >= 0 ? animatedIndex + 1 : variants.length, 0, imageEntry);
  }

  const foodForThoughtVariant = findTypedSectionVariant(schema, 'food-for-thought');
  if (foodForThoughtVariant?.properties?.items?.items?.properties) {
    foodForThoughtVariant.properties.items.items.properties.containerStyles = structuredClone(itemContainerStyles);
  }
  const readMoreLinksItemSchema =
    foodForThoughtVariant?.properties?.items?.items?.properties?.readMoreLinks?.items;
  if (readMoreLinksItemSchema?.properties) {
    readMoreLinksItemSchema.required = ['text', 'link'];
  }

  for (const type of ['single-column', 'indie-mag-single-column']) {
    const singleColumnVariant = findTypedSectionVariant(schema, type);
    if (singleColumnVariant?.properties?.containerStyles?.properties) {
      singleColumnVariant.properties.containerStyles.properties.borderRadius = structuredClone(singleColumnBorderRadius);
    }
    const singleColumnItemSchema = singleColumnVariant?.properties?.items?.items;
    if (singleColumnItemSchema?.properties) {
      singleColumnItemSchema.properties.containerStyles = structuredClone(itemContainerStyles);
    }
    if (singleColumnItemSchema?.properties?.image && singleColumnItemSchema?.properties?.images) {
      const description = 'Images fill the text column and display the full source image at its natural aspect ratio with square corners.';
      const singleColumnImageSchema = {
        description,
        oneOf: [
          { type: 'string' },
          {
            type: 'object',
            required: ['src'],
            properties: {
              src: { type: 'string' },
              alt: { type: 'string' },
              link: {},
              caption: { type: 'string' },
            },
            additionalProperties: false,
          },
        ],
      };

      singleColumnItemSchema.properties.image = singleColumnImageSchema;
      singleColumnItemSchema.properties.images = {
        description,
        type: 'array',
        items: singleColumnImageSchema,
      };
      singleColumnItemSchema.not = { required: ['image', 'images'] };
    }
  }

  const platformLinksSchema = {
    type: 'array',
    items: {
      type: 'object',
      required: ['platform', 'label', 'url'],
      properties: {
        platform: { enum: ['spotify', 'youtube', 'apple-podcasts'] },
        label: { type: 'string' },
        url: { type: 'string' },
        category: { type: 'string' },
        intent: { type: 'string' },
        interests: {
          oneOf: [
            { type: 'array', items: { type: 'string' } },
            { type: 'string' },
          ],
        },
        interest: {
          oneOf: [
            { type: 'array', items: { type: 'string' } },
            { type: 'string' },
          ],
        },
      },
      additionalProperties: false,
    },
  };

  for (const variant of variants ?? []) {
    const typeEnum = variant?.then?.properties?.type?.enum;
    if (Array.isArray(typeEnum) && typeEnum.includes('feature') && typeEnum.includes('sponsor')) {
      const itemProperties = variant?.then?.properties?.items?.items?.properties;
      if (itemProperties) {
        itemProperties.platformLinks = platformLinksSchema;
      }
    }
  }

  for (const variant of variants ?? []) {
    const itemProperties = variant?.then?.properties?.items?.items?.properties;
    const variantType = variant?.then?.properties?.type?.const;
    if (itemProperties?.image && !['single-column', 'indie-mag-single-column'].includes(variantType)) {
      itemProperties.image = {};
    }
  }
}

async function main() {
  const args = parseArgs(process.argv);
  if (args.help) {
    console.log(USAGE.trim());
    process.exit(0);
  }

  if (!args.entry || !args.output) {
    console.error(USAGE.trim());
    process.exit(1);
  }

  const repoRoot = args.root ? path.resolve(args.root) : process.cwd();
  const entryAbs = resolveRepoPath(repoRoot, args.entry);
  const outAbs = resolveRepoPath(repoRoot, args.output);
  // Template scanning discovers property usage, not a valid authoring contract.
  // Never replace the maintained schema, even when the caller passes its path.
  if (path.basename(outAbs) === 'newsletter.schema.json') {
    throw new Error('Schema discovery cannot overwrite newsletter.schema.json. Write to newsletter.schema.discovered.json, compare it with the maintained schema, and review each field.');
  }

  if (!entryAbs || !fileExists(entryAbs)) {
    throw new Error(`Entry not found: ${entryAbs}`);
  }

  const files = collectTemplateGraph(entryAbs, repoRoot);
  const bindings = new Map();
  const loopVarStack = [];
  const typeContextStack = [];
  const typePaths = new Map(); // section.type -> Set(paths)
  const untypedPaths = new Set(); // paths collected outside any section.type context
  const paths = new Set();
  const sectionTypes = new Set();

  function currentTypeContext() {
    for (let i = typeContextStack.length - 1; i >= 0; i--) {
      const entry = typeContextStack[i];
      if (entry !== undefined) return entry;
    }
    return undefined;
  }

  function addPathsForCurrentContext(expr, localBindings) {
    const found = collectDataPathsFromExpression(expr, localBindings);
    for (const p of found) paths.add(p);

    const activeTypes = currentTypeContext();
    if (!activeTypes || activeTypes === 'AMBIGUOUS') {
      for (const p of found) untypedPaths.add(p);
      return;
    }

    for (const t of activeTypes) {
      if (!typePaths.has(t)) typePaths.set(t, new Set());
      const set = typePaths.get(t);
      for (const p of found) set.add(p);
    }
  }

  for (const file of files) {
    const html = readText(file);
    const exprs = extractExpressions(html);

    for (const { kind, expr } of exprs) {
      if (kind === 'if_open') {
        parseSectionTypeConstants(expr).forEach(t => sectionTypes.add(t));

        const foundTypes = parseSectionTypeConstants(expr);
        const next = foundTypes.length ? new Set(foundTypes) : undefined;
        const current = currentTypeContext();

        if (!next) {
          typeContextStack.push(undefined);
        } else if (!current || current === 'AMBIGUOUS') {
          typeContextStack.push(next);
        } else {
          const intersect = new Set([...current].filter(t => next.has(t)));
          typeContextStack.push(intersect.size ? intersect : 'AMBIGUOUS');
        }

        addPathsForCurrentContext(expr, bindings);
        continue;
      }

      if (kind === 'if_close') {
        typeContextStack.pop();
        continue;
      }

      if (kind === 'each_open') {
        const parsed = parseEachLoop(expr);
        if (parsed) {
          addPathsForCurrentContext(parsed.collectionExpr, bindings);

          // Bind loop var to collection path + [*]
          const chainText = normalizeChainText(parsed.collectionExpr);
          const m = new RegExp(`^${IDENT}(?:\\s*(?:\\.${IDENT}|\\[\\s*['\\\"][^'\\\"]+['\\\"]\\s*\\]|\\[\\s*\\d+\\s*\\]))*`).exec(chainText);
          const chain = m ? m[0] : null;
          const segs = chain ? chainToSegments(chain) : null;

          const prev = bindings.has(parsed.varName) ? bindings.get(parsed.varName) : null;
          const indexWasIgnored = IGNORE_ROOT_IDENTIFIERS.has(parsed.indexName);
          loopVarStack.push({ varName: parsed.varName, prev, indexName: parsed.indexName, indexWasIgnored });
          if (parsed.indexName) IGNORE_ROOT_IDENTIFIERS.add(parsed.indexName);

          if (segs) {
            const withBindings = applyBindings(segs, bindings);
            const last = withBindings[withBindings.length - 1];
            withBindings[withBindings.length - 1] = `${last}[*]`;
            bindings.set(parsed.varName, withBindings);
          }
        }
        continue;
      }

      if (kind === 'each_close') {
        const entry = loopVarStack.pop();
        if (entry) {
          if (entry.indexName && !entry.indexWasIgnored) IGNORE_ROOT_IDENTIFIERS.delete(entry.indexName);
          if (entry.prev) bindings.set(entry.varName, entry.prev);
          else bindings.delete(entry.varName);
        }
        continue;
      }

      if (kind === 'mustache') {
        addPathsForCurrentContext(expr, bindings);
      }
    }
  }

  // Ensure core locals exist
  [
    'title',
    'preheader',
    'ogImage',
    'template',
    'colorTheme',
    'sectionStylesFile',
    'sectionStyles',
    'intro',
    'header',
    'sections',
    'footer',
  ].forEach(k => paths.add(k));

  const schema = buildSchemaFromPaths(paths);

  // Replace the generic sections[*] schema with a type-discriminated union keyed by `section.type`.
  if (schema.properties.sections?.type === 'array') {
    const baseSectionPaths = new Set([...untypedPaths].filter(p => p.startsWith('sections[*].') && !p.startsWith('sections[*].items[*].')));
    const baseItemPaths = new Set([...untypedPaths].filter(p => p.startsWith('sections[*].items[*].')));

    const variants = [...sectionTypes].sort().map(t => {
      const perType = typePaths.get(t) || new Set();
      return makeTypedSectionVariant(t, baseSectionPaths, baseItemPaths, perType);
    });

    // Use an if/then discriminator instead of oneOf:
    // - avoids noisy "must equal constant" errors for non-matching types
    // - only validates the matching section.type branch
    schema.properties.sections.items = {
      type: 'object',
      required: ['type'],
      properties: {
        type: { enum: [...sectionTypes].sort() },
      },
      additionalProperties: true,
      allOf: variants.map(v => ({
        if: {
          type: 'object',
          required: ['type'],
          properties: { type: { const: v.properties.type.const } },
        },
        then: v,
      })),
    };
  }

  applyDerivedSchemaOverrides(schema, entryAbs);

  fs.mkdirSync(path.dirname(outAbs), { recursive: true });
  fs.writeFileSync(outAbs, JSON.stringify(schema, null, 2));

  console.log(`✓ Schema generated: ${path.relative(repoRoot, outAbs)}`);
  console.log(`  Files scanned: ${files.length}`);
  console.log(`  Paths found: ${paths.size}`);
  if (sectionTypes.size) console.log(`  Section types: ${[...sectionTypes].sort().join(', ')}`);
}

main().catch(err => {
  console.error(`❌ ${err.message}`);
  process.exit(1);
});
