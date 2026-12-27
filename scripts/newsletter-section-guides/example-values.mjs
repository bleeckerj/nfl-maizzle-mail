// Build small, distinct example values from schema annotations and constraints.
// Validate each candidate before merging it into an example. Branches that
// cannot share one object remain separate options instead of invalid YAML.
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { resolveSchemaRef } from '../../lib/newsletter-core/schema-resolution.mjs';
import { examplePaths, schemaShapes } from './schema-fields.mjs';

const defined = value => value !== undefined;
const object = value => value && typeof value === 'object' && !Array.isArray(value);
const unique = values => [...new Map(values.filter(defined).map(value => [JSON.stringify(value), value])).values()];
const annotationValues = rule => [rule.const, ...(rule.enum || []), ...(rule.examples || []), rule.example, rule.default];

export function validators(root) {
  const ajv = new Ajv({ allErrors: true, strict: false, allowUnionTypes: true });
  addFormats(ajv);
  const whole = ajv.compile(root);
  const fragments = new Map();
  return {
    whole,
    fragment(rule) {
      const key = JSON.stringify(rule);
      if (!fragments.has(key)) fragments.set(key, ajv.compile({
        definitions: root.definitions, $defs: root.$defs, ...rule,
      }));
      return fragments.get(key);
    },
  };
}

// Prefer reusable inventory references and reserved-domain media over broken
// placeholders such as a literal "Example Job ref" or a made-up live link.
export function sampleString(key, rule = {}) {
  const name = key.replaceAll('_', '').toLowerCase();
  if (/gradient/.test(name)) return 'linear-gradient(135deg, #ffffff 0%, #e6f1ff 100%)';
  if (/color|background/.test(name)) return '#e6f1ff';
  if (/fontfamily/.test(name)) return 'Georgia, serif';
  if (/fontsize|lineheight/.test(name)) return name.includes('size') ? '18px' : '24px';
  if (/padding|margin|spacing|radius/.test(name)) return '16px';
  if (name === 'adid') return 'the-manual-pb-interstitial-01';
  if (name === 'shorttakeid') return 'handbook-of-homemade-compute';
  if (name === 'jobref') return 'fdaa/platform-counter-inference-analyst';
  if (name === 'rendererkey') return 'appleish';
  if (name === 'timezone') return 'America/Los_Angeles';
  if (rule.format === 'email' || /emailaddress|^email$/.test(name)) return 'editor@example.com';
  if (rule.format === 'date-time' || /^(starts?at|ends?at|start|end)$/.test(name)) return '2026-06-12T09:00:00-07:00';
  if (rule.format === 'date' || /date$/.test(name)) return '2026-06-12';
  if (/alt(text)?$/.test(name)) return 'A drafting table beside an open studio window.';
  if (/caption/.test(name)) return 'The studio in the afternoon.';
  if (/pixelshtml/.test(name)) return '<td><img src="https://example.com/pixel.gif" width="2" height="6" alt=""></td>';
  if (/html$/.test(name)) return '<p>Read the notes from the first field trial.</p>';
  if (/^src$|src$|imageurl|imagehref/.test(name)) return 'https://example.com/studio.jpg';
  if (rule.format === 'uri' || /url$|href$|link$/.test(name) || rule.pattern?.includes('https')) return 'https://example.com/field-notes';
  if (/^(id|slug)$/.test(name)) return 'field-notes';
  if (/label|cta(text)?$/.test(name)) return 'Read the field notes';
  if (/headline|heading|title/.test(name)) return 'Field Notes';
  if (/body|summary|description|text|statement|copy|lede|message/.test(name)) return 'The first field trial begins in June.';
  return 'Field Notes';
}

function primitiveValues(key, rule) {
  const types = [].concat(rule.type || (rule.pattern || rule.format ? 'string' : []));
  return types.flatMap(type => {
    if (type === 'boolean') return [true, false];
    if (type === 'number' || type === 'integer') {
      const minimum = rule.minimum ?? (Number.isFinite(rule.exclusiveMinimum) ? rule.exclusiveMinimum + 1 : 1);
      const maximum = rule.maximum ?? (Number.isFinite(rule.exclusiveMaximum) ? rule.exclusiveMaximum - 1 : Infinity);
      const unit = rule.multipleOf || 1;
      const modal = /width|height/.test(key.toLowerCase()) ? 600 : 16;
      return [modal, minimum, Math.min(maximum, minimum + unit), maximum].filter(Number.isFinite);
    }
    if (type === 'null') return [null];
    if (type !== 'string') return [];
    const value = sampleString(key, rule);
    return [value, 'Field Notes', 'Studio Notes', '2026-06-12', '#ffffff', '16px', '16', '1', 'full', 'public'];
  });
}

function kindTokens(value, path = '', tokens = new Set()) {
  for (const field of examplePaths(value, path)) tokens.add(field);
  if (Array.isArray(value)) {
    for (const item of value) kindTokens(item, `${path}[]`, tokens);
  } else if (object(value)) {
    for (const [key, child] of Object.entries(value)) {
      const next = path ? `${path}.${key}` : key;
      tokens.add(`${next}:${Array.isArray(child) ? 'array' : typeof child}`);
      if (/^(type|kind|mode|renderFor|rendererKey|article_layout|adRenderMode|itemTitlePlacement)$/.test(key)) tokens.add(`${next}=${child}`);
      if (typeof child === 'boolean') tokens.add(`${next}=${child}`);
      if (object(child) || Array.isArray(child)) kindTokens(child, next, tokens);
    }
  }
  return tokens;
}

// Prefer the candidate covering the most new fields and choices. Keep three
// starting examples even when all fields fit in a single compact section.
export function selectExamples(candidates, initial = []) {
  const selected = unique(initial);
  const remaining = unique(candidates).filter(value => !selected.some(other => JSON.stringify(value) === JSON.stringify(other)))
    .map(value => ({ value, tokens: kindTokens(value) }));
  const seen = new Set(selected.flatMap(value => [...kindTokens(value)]));
  while (remaining.length) {
    let best = 0;
    let score = -1;
    for (const [index, choice] of remaining.entries()) {
      const fresh = [...choice.tokens].filter(token => !seen.has(token)).length;
      if (fresh > score) {
        best = index;
        score = fresh;
      }
    }
    if (score === 0 && selected.length >= 3) break;
    const [choice] = remaining.splice(best, 1);
    selected.push(choice.value);
    for (const token of choice.tokens) seen.add(token);
  }
  return selected;
}

// Extra examples should highlight the option they add. Remove repeated fields
// from later drafts only when the whole issue still validates and the new
// field, value shape, or discriminator is still present.
export function focusExtraExamples(examples, valid) {
  const covered = new Set();
  return examples.map((original, index) => {
    let value = original;
    if (index >= 3) {
      const novel = [...kindTokens(value)].filter(token => !covered.has(token));
      const paths = [];
      function visit(node, prefix = []) {
        if (!node || typeof node !== 'object') return;
        for (const key of Object.keys(node)) {
          const target = [...prefix, key];
          if (!Array.isArray(node)) paths.push(target);
          visit(node[key], target);
        }
      }
      visit(value);
      for (const path of paths) {
        const candidate = structuredClone(value);
        const parent = path.slice(0, -1).reduce((node, key) => node?.[key], candidate);
        if (!parent || !Object.hasOwn(parent, path.at(-1))) continue;
        delete parent[path.at(-1)];
        if (!valid(candidate)) continue;
        const tokens = kindTokens(candidate);
        if (novel.every(token => tokens.has(token))) value = candidate;
      }
    }
    for (const token of kindTokens(value)) covered.add(token);
    return value;
  });
}

export function exampleFactory(root, checks) {
  const cache = new Map();
  function options(input, name, seed, depth = 0) {
    if (!input || depth > 14) return [];
    const memo = JSON.stringify([input, name, seed]);
    if (cache.has(memo)) return cache.get(memo);
    const rule = resolveSchemaRef(root, input);
    const valid = checks.fragment(input);
    const candidates = [seed, ...annotationValues(rule)];
    for (const shape of schemaShapes(root, input)) {
      candidates.push(...annotationValues(shape), ...primitiveValues(name, shape));
      if (shape.properties || shape.type === 'object' || shape.type?.includes?.('object')) {
        candidates.push(...objectOptions(shape, valid, name, seed, depth + 1));
      }
      if (shape.items || shape.type === 'array' || shape.type?.includes?.('array')) {
        candidates.push(...arrayOptions(shape, name, seed, depth + 1));
      }
    }
    const accepted = unique(candidates).filter(value => valid(value));
    const result = accepted.some(value => object(value) || Array.isArray(value)) ? selectExamples(accepted) : accepted;
    cache.set(memo, result);
    return result;
  }

  function arrayOptions(shape, name, seed, depth) {
    const items = options(shape.items || {}, name, Array.isArray(seed) ? seed[0] : undefined, depth);
    const count = Math.max(1, shape.minItems || 0);
    const limit = shape.maxItems ?? Infinity;
    const drafts = items.map(item => Array.from({ length: count }, () => item));
    if (limit > count && items.length) drafts.push(Array.from({ length: Math.min(limit, Math.max(count + 1, items.length)) }, (_, index) => items[index % items.length]));
    if (!shape.minItems) drafts.push([]);
    return drafts;
  }

  function objectOptions(shape, valid, name, seed, depth) {
    const fields = Object.entries(shape.properties || {}).map(([key, rule]) => [key, options(rule, key, seed?.[key], depth)]);
    const required = new Set(shape.required || []);
    const sampleMap = /style/.test(name.toLowerCase()) ? { color: '#17365d' } : { example: 'Field Notes' };
    if (!fields.length) return typeof shape.additionalProperties === 'object' ? [sampleMap, {}] : [{}];
    const full = Object.fromEntries(fields.filter(([, values]) => values.length).map(([key, values]) => [key, values[0]]));
    const base = Object.fromEntries(Object.entries(full).filter(([key]) => required.has(key)));
    const drafts = [base, full];
    const exclusions = [shape.not, ...(shape.not?.anyOf || [])]
      .map(rule => rule?.required).filter(group => group?.length > 1);
    function siblingPatch(key, value) {
      const prerequisites = shape.dependencies?.[key];
      const needed = Array.isArray(prerequisites) ? prerequisites : [];
      const patch = { ...base, ...Object.fromEntries(needed.map(field => [field, full[field]])), [key]: value };
      for (const group of exclusions) {
        if (!group.includes(key) && !group.some(field => needed.includes(field))) continue;
        for (const field of group) if (field !== key && !needed.includes(field)) delete patch[field];
      }
      return patch;
    }
    const seedDraft = object(seed) ? { ...base, ...seed } : base;
    let combined = valid(seedDraft) ? seedDraft : base;
    const patches = [];
    for (const [key, values] of fields) {
      for (const value of values) {
        const patch = { [key]: value };
        patches.push(patch);
        const sibling = siblingPatch(key, value);
        drafts.push({ ...combined, ...patch }, { ...full, ...patch }, sibling);
        if (key in (shape.dependencies || {})) {
          const alternate = { ...full, ...sibling };
          for (const group of exclusions) {
            if (group.some(field => Object.hasOwn(sibling, field))) {
              for (const field of group) if (!Object.hasOwn(sibling, field)) delete alternate[field];
            }
          }
          drafts.push(alternate);
        }
      }
      const next = { ...combined, [key]: values[0] };
      if (values.length && valid(next)) combined = next;
    }
    // Revisit fields whose prerequisite may have been appended later.
    return [...drafts, combined, ...patches.map(patch => ({ ...combined, ...patch }))];
  }

  return options;
}
