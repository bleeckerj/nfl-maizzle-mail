// Resolve Short Take IDs against the editorial inventory. Validate all source
// photos before preparing the selected images and text for email templates.
import fs from 'node:fs';
import path from 'node:path';
import { shortTakeDimensions, shortTakeTypography } from './short-take-typography.mjs';

const TRACKING_CATEGORY = 'short-take';
const DEFAULT_SHORT_TAKE_BOTTOM_LEFT = 'DO YOU WANT TO KNOW MORE?';
const EDITORIAL_SITE_ORIGIN = 'https://nearfuturelaboratory.com';
const RECORD_KEYS = new Set([
  'id',
  'headline',
  'image',
  'images',
  'caption',
  'url',
  'maxWidth',
  'lockup',
  'topLeft',
  'topRight',
  'bottomLeft',
  'bottomRight',
]);
const IMAGE_KEYS = new Set(['url', 'altText']);
const IMAGE_WITH_ALTERNATIVES_KEYS = new Set([...IMAGE_KEYS, 'alternatives', 'presets']);
const PHOTO_CHOICES = {
  alternatives: new Set(['portrait', 'square', 'landscape']),
  presets: new Set(['1x1', '3x2', '4x5', '5x4', '9x16', '16x9']),
};
const MAX_WIDTH_KEYS = new Set(['base', 'sm', 'md', 'lg', 'xl']);
const DESTINATION_KEYS = new Set(['href', 'label', 'category', 'interests', 'intent']);
const LOCKUP_KEYS = new Set(['brandRail', 'mediaSizing', 'imageAlignment']);
const MEDIA_SIZING_VALUES = new Set(['natural', 'copy-first']);
const IMAGE_ALIGNMENT_VALUES = new Set(['top', 'center', 'bottom']);

function isRecord(value) {
  return Boolean(value) && typeof value === 'object' && !Array.isArray(value);
}

function nonEmptyString(value) {
  return typeof value === 'string' && value.trim() ? value.trim() : '';
}

function assertOnlyKeys(value, allowedKeys, prefix) {
  const extras = Object.keys(value).filter((key) => !allowedKeys.has(key));
  if (extras.length) {
    throw new Error(`${prefix} contains unsupported field${extras.length === 1 ? '' : 's'}: ${extras.join(', ')}`);
  }
}

function resolveInventoryPath(repoRoot) {
  if (nonEmptyString(process.env.NFL_EDITORIAL_SHORT_TAKES_PATH)) {
    return path.resolve(process.env.NFL_EDITORIAL_SHORT_TAKES_PATH.trim());
  }

  const editorialRoot = nonEmptyString(process.env.NFL_EDITORIAL_ROOT)
    ? path.resolve(process.env.NFL_EDITORIAL_ROOT.trim())
    : path.resolve(repoRoot, '..', 'nfl-editorial');
  return path.join(editorialRoot, 'src', 'content', 'shortTakes.json');
}

function validatePhotariumUrl(value, prefix) {
  const candidate = nonEmptyString(value);
  try {
    const url = new URL(candidate);
    if (url.protocol === 'https:' && url.hostname === 'imagedelivery.net') return candidate;
  } catch {
    // The shared error below includes the inventory field path.
  }
  throw new Error(`${prefix} must be a public Photarium Cloudflare Image Delivery URL`);
}

function resolveDestinationUrl(value, prefix) {
  const candidate = nonEmptyString(value);
  if (!candidate) {
    throw new Error(`${prefix} must be an HTTPS URL or a site-relative path beginning with /`);
  }
  if (candidate.startsWith('/') && !candidate.startsWith('//')) {
    return new URL(candidate, EDITORIAL_SITE_ORIGIN).href;
  }
  try {
    const url = new URL(candidate);
    if (url.protocol === 'https:') return url.href;
  } catch {
    // The shared error below includes the inventory field path.
  }
  throw new Error(`${prefix} must be an HTTPS URL or a site-relative path beginning with /`);
}

// A Short Take destination is either a bare URL string or a tracked-link object
// carrying analytics metadata ({ href, label, category, interests, intent }).
// Both forms normalize to the object shape; the string form yields just { href }.
function resolveShortTakeDestination(value, prefix) {
  if (typeof value === 'string') {
    return { href: resolveDestinationUrl(value, prefix) };
  }
  if (!isRecord(value)) {
    throw new Error(`${prefix} must be a URL string or a tracked-link object`);
  }
  assertOnlyKeys(value, DESTINATION_KEYS, prefix);
  const destination = { href: resolveDestinationUrl(value.href, `${prefix}.href`) };
  for (const field of ['label', 'category', 'intent']) {
    if (value[field] === undefined) continue;
    const scalar = nonEmptyString(value[field]);
    if (!scalar) throw new Error(`${prefix}.${field} must be a non-empty string`);
    destination[field] = scalar;
  }
  if (value.interests !== undefined) {
    if (!Array.isArray(value.interests) || value.interests.length === 0) {
      throw new Error(`${prefix}.interests must be a non-empty array of strings`);
    }
    destination.interests = value.interests.map((entry, entryIndex) => {
      const scalar = nonEmptyString(entry);
      if (!scalar) throw new Error(`${prefix}.interests[${entryIndex}] must be a non-empty string`);
      return scalar;
    });
  }
  return destination;
}

function validateMaxWidth(value, prefix) {
  if (value === undefined) return undefined;
  const scalar = nonEmptyString(value);
  if (scalar) return scalar;
  if (!isRecord(value)) {
    throw new Error(`${prefix} must be a non-empty string or a responsive width object`);
  }
  assertOnlyKeys(value, MAX_WIDTH_KEYS, prefix);
  const normalized = {};
  for (const key of MAX_WIDTH_KEYS) {
    if (value[key] === undefined) continue;
    const width = nonEmptyString(value[key]);
    if (!width) throw new Error(`${prefix}.${key} must be a non-empty string`);
    normalized[key] = width;
  }
  return normalized;
}

// Validate the shared lockup options. Email honors the complete brand-rail opt-out
// while retaining uncropped, natural-height images for inbox compatibility.
function validateLockup(value, prefix) {
  if (!isRecord(value)) throw new Error(`${prefix} must be an object`);
  assertOnlyKeys(value, LOCKUP_KEYS, prefix);
  if (value.brandRail !== undefined && typeof value.brandRail !== 'boolean') {
    throw new Error(`${prefix}.brandRail must be a boolean`);
  }
  if (value.mediaSizing !== undefined && !MEDIA_SIZING_VALUES.has(value.mediaSizing)) {
    throw new Error(`${prefix}.mediaSizing must be natural or copy-first`);
  }
  if (value.imageAlignment !== undefined && !IMAGE_ALIGNMENT_VALUES.has(value.imageAlignment)) {
    throw new Error(`${prefix}.imageAlignment must be top, center, or bottom`);
  }
  return { ...value };
}

function validateImage(value, prefix, allowAlternatives = true) {
  if (!isRecord(value)) throw new Error(`${prefix} must be an object`);
  assertOnlyKeys(value, allowAlternatives ? IMAGE_WITH_ALTERNATIVES_KEYS : IMAGE_KEYS, prefix);
  // Keep each preset's validated URL and alt text together. Email displays
  // the whole photo at its natural height, regardless of the preset name.
  const presets = {};
  for (const [key, choices] of Object.entries(PHOTO_CHOICES)) {
    if (value[key] === undefined) continue;
    const field = `${prefix}.${key}`;
    if (!isRecord(value[key])) throw new Error(`${field} must be an object`);
    assertOnlyKeys(value[key], choices, field);
    for (const [name, photo] of Object.entries(value[key])) {
      const validated = validateImage(photo, `${field}.${name}`, false);
      if (key === 'presets') presets[name] = validated;
    }
  }
  const url = validatePhotariumUrl(value.url, `${prefix}.url`);
  const altText = nonEmptyString(value.altText);
  if (!altText) throw new Error(`${prefix}.altText must be a non-empty string`);
  return { url, altText, ...(value.presets && { presets }) };
}

function validateRecord(record, index) {
  const prefix = `shortTakes[${index}]`;
  if (!isRecord(record)) throw new Error(`${prefix} must be an object`);
  assertOnlyKeys(record, RECORD_KEYS, prefix);

  const normalized = {};
  for (const field of ['id', 'headline', 'caption']) {
    normalized[field] = nonEmptyString(record[field]);
    if (!normalized[field]) throw new Error(`${prefix}.${field} must be a non-empty string`);
  }

  const singleImage = record.image === undefined ? undefined : validateImage(record.image, `${prefix}.image`);
  let images;
  if (record.images !== undefined) {
    if (!Array.isArray(record.images) || record.images.length === 0) throw new Error(`${prefix}.images must be a non-empty array`);
    images = record.images.map((image, imageIndex) => validateImage(image, `${prefix}.images[${imageIndex}]`));
  }
  normalized.image = images?.[0] ?? singleImage;
  if (!normalized.image) throw new Error(`${prefix}.image must be an object or images must be a non-empty array`);

  if (record.url !== undefined) normalized.url = resolveShortTakeDestination(record.url, `${prefix}.url`);
  if (record.maxWidth !== undefined) normalized.maxWidth = validateMaxWidth(record.maxWidth, `${prefix}.maxWidth`);
  if (record.lockup !== undefined) normalized.lockup = validateLockup(record.lockup, `${prefix}.lockup`);
  for (const field of ['topLeft', 'topRight', 'bottomLeft', 'bottomRight']) {
    if (record[field] === undefined) continue;
    normalized[field] = nonEmptyString(record[field]);
    if (!normalized[field]) throw new Error(`${prefix}.${field} must be a non-empty string`);
  }
  return normalized;
}

function loadInventory(repoRoot) {
  const inventoryPath = resolveInventoryPath(repoRoot);
  let source;
  try {
    source = fs.readFileSync(inventoryPath, 'utf8');
  } catch (error) {
    throw new Error(`Failed to read Short Take inventory at ${inventoryPath}: ${error.message}`);
  }

  let inventory;
  try {
    inventory = JSON.parse(source);
  } catch (error) {
    throw new Error(`Failed to parse Short Take inventory at ${inventoryPath}: ${error.message}`);
  }
  if (!Array.isArray(inventory)) throw new Error(`Short Take inventory must be a JSON array: ${inventoryPath}`);

  const index = new Map();
  inventory.forEach((sourceRecord, recordIndex) => {
    let record;
    try {
      record = validateRecord(sourceRecord, recordIndex);
    } catch (error) {
      throw new Error(`Invalid Short Take inventory at ${inventoryPath}: ${error.message}`);
    }
    if (index.has(record.id)) {
      throw new Error(`Invalid Short Take inventory at ${inventoryPath}: Duplicate Short Take ids: ${record.id}`);
    }
    index.set(record.id, record);
  });
  return { inventoryPath, index };
}

function captionWithoutNestedAnchors(caption) {
  return caption
    .replace(/<a\b([^>]*)>/gi, (_match, attributes) => `<span${attributes.replace(/\s+href=(?:"[^"]*"|'[^']*')/gi, '')}>`)
    .replace(/<\/a>/gi, '</span>');
}

function preserveCaptionParagraphs(caption) {
  const normalized = caption.trim();
  if (/<(?:p|div)\b/i.test(normalized)) {
    return normalized
      .replace(/<div\b/gi, '<p')
      .replace(/<\/div>/gi, '</p>');
  }

  return normalized
    .split(/\r?\n+/)
    .map((paragraph) => paragraph.trim())
    .filter(Boolean)
    .map((paragraph) => `<p>${paragraph}</p>`)
    .join('');
}

function validateSourceSection(section, sectionIndex, isDailyHeadlines) {
  const prefix = `Section ${sectionIndex + 1} (short-take)`;
  if (!isRecord(section)) throw new Error(`${prefix} must be an object`);
  assertOnlyKeys(section, new Set(['type', 'items']), prefix);
  if (!Array.isArray(section.items) || section.items.length !== 1) {
    throw new Error(`${prefix} must contain exactly one item`);
  }
  const sourceItem = section.items[0];
  if (!isRecord(sourceItem)) throw new Error(`${prefix} items[0] must be an object`);
  const itemKeys = isDailyHeadlines ? ['shortTakeId', 'imagePreset', 'snapshotImage', 'imageCaption', 'headline', 'bodyText'] : ['shortTakeId'];
  assertOnlyKeys(sourceItem, new Set([...itemKeys, ...Object.keys(shortTakeDimensions)]), `${prefix} items[0]`);
  const shortTakeId = nonEmptyString(sourceItem.shortTakeId);
  if (!shortTakeId) throw new Error(`${prefix} is missing required items[0].shortTakeId`);
  const authoredItem = {
    shortTakeId,
    imageCaption: nonEmptyString(sourceItem.imageCaption),
    typography: shortTakeTypography(sourceItem, `${prefix} items[0]`),
  };
  if (sourceItem.imagePreset !== undefined) {
    if (!PHOTO_CHOICES.presets.has(sourceItem.imagePreset)) {
      throw new Error(`${prefix} items[0].imagePreset must be a supported Short Take preset`);
    }
    authoredItem.imagePreset = sourceItem.imagePreset;
  }
  for (const field of ['headline', 'bodyText']) {
    if (sourceItem[field] === undefined) continue;
    const copy = nonEmptyString(sourceItem[field]);
    if (!copy) throw new Error(`${prefix} items[0].${field} must be non-empty text`);
    authoredItem[field] = copy;
  }
  const snapshot = sourceItem.snapshotImage;
  if (snapshot === undefined) return authoredItem;
  const imagePath = `${prefix} items[0].snapshotImage`;
  if (!isRecord(snapshot)) throw new Error(`${imagePath} must be an object`);
  assertOnlyKeys(snapshot, IMAGE_KEYS, imagePath);
  const altText = nonEmptyString(snapshot.altText);
  if (!altText) throw new Error(`${imagePath}.altText must be a non-empty string`);
  return { ...authoredItem, snapshot: { url: validatePhotariumUrl(snapshot.url, `${imagePath}.url`), altText } };
}

/**
 * Hydrate compact `short-take` source sections from the canonical editorial inventory.
 * The inventory is read only when the newsletter contains at least one Short Take.
 */
export function hydrateShortTakeSections(newsletterData, repoRoot, { logger = console } = {}) {
  if (!Array.isArray(newsletterData?.sections)) return;
  const shortTakeCount = newsletterData.sections.filter((section) => section?.type === 'short-take').length;
  if (!shortTakeCount) return;

  const { inventoryPath, index } = loadInventory(repoRoot);
  logger.log(`🧩 Hydrating ${shortTakeCount} short-take section(s) from ${inventoryPath}`);

  newsletterData.sections.forEach((section, sectionIndex) => {
    if (section?.type !== 'short-take') return;
    const { shortTakeId, imagePreset, snapshot, imageCaption, headline, bodyText, typography } = validateSourceSection(
      section, sectionIndex, newsletterData.template === 'near-future-lab-daily-headlines',
    );
    const record = index.get(shortTakeId);
    if (!record) {
      throw new Error(`Section ${sectionIndex + 1} (short-take) references unknown shortTakeId "${shortTakeId}" in ${inventoryPath}`);
    }

    const stackedEmail = ['dense-discovery', 'near-future-lab-daily-headlines', 'solar'].includes(newsletterData.template);
    const photo = imagePreset ? record.image.presets?.[imagePreset] : record.image;
    if (!photo) {
      throw new Error(`Section ${sectionIndex + 1} (short-take) "${shortTakeId}" has no image.presets.${imagePreset} in ${inventoryPath}`);
    }
    const image = stackedEmail ? photo : (snapshot ?? photo);
    const inventoryCaption = record.url && !stackedEmail ? captionWithoutNestedAnchors(record.caption) : record.caption;
    // Issue copy is plain text. Escape it before the existing paragraph renderer handles line breaks.
    const escapedCaption = bodyText?.replaceAll('&', '&amp;').replaceAll('<', '&lt;').replaceAll('>', '&gt;');
    const hydratedItem = {
      shortTakeId,
      ...typography,
      headline: headline ?? record.headline,
      caption: preserveCaptionParagraphs(escapedCaption ?? inventoryCaption),
      image: image.url,
      imageAlt: image.altText,
      brandRail: !snapshot && record.lockup?.brandRail !== false,
      ...(snapshot && !stackedEmail ? { precomposed: true } : {}),
    };
    if (imageCaption) hydratedItem.imageCaption = imageCaption;
    if (record.url) {
      hydratedItem.link = {
        href: record.url.href,
        label: record.url.label || shortTakeId,
        category: record.url.category || TRACKING_CATEGORY,
      };
      if (record.url.interests) hydratedItem.link.interests = record.url.interests;
      if (record.url.intent) hydratedItem.link.intent = record.url.intent;
    }
    for (const field of ['topLeft', 'topRight', 'bottomLeft', 'bottomRight', 'maxWidth']) {
      if (record[field] !== undefined) hydratedItem[field] = record[field];
    }
    if (hydratedItem.bottomLeft === undefined) {
      hydratedItem.bottomLeft = DEFAULT_SHORT_TAKE_BOTTOM_LEFT;
    }
    section.items = [hydratedItem];
  });
}
