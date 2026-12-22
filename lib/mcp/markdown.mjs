// Work on YAML nodes to retain comments and quoting. Verify the resulting
// Markdown with the renderer's parser before replacing any source file.
import fs from 'node:fs';
import path from 'node:path';
import { createHash, randomUUID } from 'node:crypto';
import { isDeepStrictEqual } from 'node:util';
import matter from 'gray-matter';
import { parseDocument, isSeq, isMap } from 'yaml';
import { validateNewsletterDataAgainstSchema } from '../newsletter-core/schema.mjs';
import { resolveGenerationSchema } from '../newsletter-core/schema-resolution.mjs';
import { readContract } from './authoring.mjs';

export const fingerprint = text => createHash('sha256').update(text).digest('hex');

export function markdownPath(repoRoot, file) {
  if (typeof file !== 'string' || !file.endsWith('.md')) throw new Error('Expected a .md file');
  const target = path.resolve(repoRoot, file);
  if (fs.existsSync(target) && !fs.lstatSync(target).isFile()) throw new Error('Expected a regular Markdown file');
  return target;
}

export function parseSource(source, template) {
  const match = source.match(/^(---\r?\n)([\s\S]*?\n)(---[ \t]*(?:\r?\n|$))/);
  if (!match) throw new Error('Expected YAML frontmatter between --- lines');
  const data = matter(source).data;
  if (template && data.template && template !== data.template) throw new Error('Template mismatch');
  const name = data.template || template;
  if (!name) throw new Error('Missing template');
  return { data, name, match };
}

export function validateSource(repoRoot, source, template) {
  const { data, name } = parseSource(source, template);
  readContract(repoRoot, name);
  validateNewsletterDataAgainstSchema(data, name, { repoRoot, logger: { log() {} } });
  return { template: name, sha256: fingerprint(source), sectionCount: data.sections?.length ?? 0 };
}

// A compatibility schema can admit extra keys. Only offer declared fields
// for edits, while allowing explicit dictionaries such as themeColors.
function checkAuthored(value, schema, contract, location = [], focus = []) {
  if (location.length === 2 && location[0] === 'sections' && contract.sections.length) {
    schema = contract.sections.find(section => section.type === value?.type)?.authoringSchema;
    if (!schema) throw new Error(`Unknown section type: ${value?.type}`);
  }
  if (!value || typeof value !== 'object') return;
  const rule = resolveGenerationSchema(schema, { schema: contract.authoringSchema, value });
  for (const [key, child] of Object.entries(value)) {
    if (focus.length && String(focus[0]) !== key) continue;
    const field = [...location, key];
    let next = Array.isArray(value) ? rule.items
      : Object.hasOwn(rule.properties || {}, key) ? rule.properties[key] : undefined;
    if (!next && !Array.isArray(value)) {
      if (rule.properties || rule.additionalProperties === false) {
        throw new Error(`Undeclared authoring field: ${field.join('.')}`);
      }
      next = rule.additionalProperties;
    }
    checkAuthored(child, next || {}, contract, field, focus.slice(1));
  }
}

function checkPath(parts) {
  if (parts?.length === 3 && parts[0] === 'sections' && parts[2] === 'type') {
    throw new Error('Replace the whole section when changing its type');
  }
  if (!Array.isArray(parts) || !parts.length || parts[0] === 'template' ||
    parts.some(key => !(typeof key === 'string' && key && !['__proto__', 'prototype', 'constructor'].includes(key))
      && !(Number.isSafeInteger(key) && key >= 0))) throw new Error('Invalid edit path');
}

// Resolve each operation against the preceding edit. Insertion indexes refer
// to the destination list after any move has removed its original node.
function applyEdit(doc, { op, path: parts, from, value }, contract) {
  checkPath(parts);
  const listOp = ['copy', 'move', 'insert'].includes(op);
  const key = parts.at(-1);
  let node;
  if (op === 'move' || op === 'copy') {
    checkPath(from);
    node = doc.getIn(from, true)?.clone();
    if (!node) throw new Error('Missing copy or move source');
    if (op === 'move') doc.deleteIn(from);
  } else if (op === 'set' || op === 'insert') {
    if (value === undefined) throw new Error('Missing edit value');
    node = doc.createNode(value);
  } else if (op !== 'remove') throw new Error('Unknown edit operation');

  const parent = doc.getIn(parts.slice(0, -1), true);
  if (isSeq(parent)) {
    if (!Number.isSafeInteger(key) || key > parent.items.length || (!listOp && key === parent.items.length)) {
      throw new Error('Invalid list index');
    }
  } else if (listOp || !isMap(parent) || typeof key !== 'string') {
    throw new Error('Invalid parent. Set the enclosing object first.');
  }
  if (op === 'remove') {
    if (!doc.deleteIn(parts)) throw new Error('Missing removal target');
    return;
  }
  if (listOp) parent.items.splice(key, 0, node);
  else doc.setIn(parts, value);
  checkAuthored(doc.toJS(), contract.authoringSchema, contract, [], parts);
}

export function revise(repoRoot, source, edits, template) {
  const { name, match, data } = parseSource(source, template);
  const contract = readContract(repoRoot, name);
  const doc = parseDocument(match[2]);
  if (doc.errors.length) throw doc.errors[0];
  if (!isDeepStrictEqual(doc.toJS(), data)) throw new Error('YAML parser disagreement. Quote ambiguous scalars first.');
  if (!Array.isArray(edits) || !edits.length) throw new Error('At least one edit is required');
  for (const edit of edits) applyEdit(doc, edit, contract);
  const yaml = doc.toString({ lineWidth: 0 }).replace(/\n/g, match[1].slice(3));
  const result = match[1] + yaml + source.slice(match[1].length + match[2].length);
  if (!isDeepStrictEqual(parseSource(result, template).data, doc.toJS())) {
    throw new Error('YAML serialization changed values. No changes saved.');
  }
  return result;
}

// A new draft is linked exclusively so even a concurrent create cannot be
// overwritten. In-place edits check the original bytes just before rename.
export function saveMarkdown(file, markdown, previous) {
  const temporary = path.join(path.dirname(file), '.mail-' + randomUUID());
  const mode = previous === undefined ? 0o600 : fs.statSync(file).mode & 0o777;
  fs.writeFileSync(temporary, markdown, { flag: 'wx', mode });
  try {
    if (previous === undefined) fs.linkSync(temporary, file);
    else {
      if (fs.readFileSync(file, 'utf8') !== previous) throw new Error('Source changed during edit');
      fs.renameSync(temporary, file);
    }
  } finally {
    if (fs.existsSync(temporary)) fs.unlinkSync(temporary);
  }
}
