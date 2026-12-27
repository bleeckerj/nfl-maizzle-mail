// Render the same schema reference into both checked-in Markdown guides.
// Only the marked reference is refreshed. Existing editorial notes, commands,
// and worked issues remain editable outside those markers.
import { parseAllDocuments, stringify } from 'yaml';
import { endMarker, startMarker } from './catalog.mjs';
import { examplePaths, fieldReference, hasExamplePath } from './schema-fields.mjs';

const compact = value => JSON.stringify(value);
const column = value => String(value).replace(/(?<!\\)\|/g, '\\|').replace(/\r?\n/g, ' ');
const code = value => `\`${column(value).replaceAll('`', '&#96;')}\``;

function fieldType(rule) {
  if (Object.hasOwn(rule, 'const')) return code(compact(rule.const));
  if (rule.enum) return rule.enum.map(value => code(compact(value))).join(', ');
  if (rule.type) return [].concat(rule.type).join(' or ');
  if (rule.items) return 'array';
  if (rule.properties) return 'object';
  if (rule.anyOf || rule.oneOf || rule.allOf) return 'see alternatives';
  return '';
}

function fieldNotes(rule) {
  const notes = [rule.description];
  if (Object.hasOwn(rule, 'default')) notes.push(`Default ${code(compact(rule.default))}.`);
  if (rule.format) notes.push(`Format ${code(rule.format)}.`);
  if (rule.pattern) notes.push(`Pattern ${code(rule.pattern)}.`);
  if (rule.minItems !== undefined || rule.maxItems !== undefined) notes.push(`Items ${rule.minItems ?? 0}–${rule.maxItems ?? 'unlimited'}.`);
  if (rule.minimum !== undefined || rule.maximum !== undefined) notes.push(`Range ${rule.minimum ?? 'open'}–${rule.maximum ?? 'open'}.`);
  if (rule.minLength !== undefined || rule.maxLength !== undefined) notes.push(`Length ${rule.minLength ?? 0}–${rule.maxLength ?? 'unlimited'}.`);
  if (rule.not?.required?.length) notes.push(`Do not combine ${rule.not.required.map(code).join(', ')}.`);
  for (const [field, dependencies] of Object.entries(rule.dependencies || {})) {
    if (Array.isArray(dependencies)) notes.push(`${code(field)} requires ${dependencies.map(code).join(', ')}.`);
  }
  if (rule.additionalProperties === true && rule.type === 'object') notes.push('The schema allows additional keys. Use only keys the template or builder supports.');
  return notes.filter(Boolean);
}

function fieldTable(schema, entry) {
  const full = fieldReference(schema, entry.reference);
  const authorable = fieldReference(schema, entry.authored);
  const rows = [...full].map(([field, variants]) => {
    const types = [...new Set(variants.map(({ rule }) => fieldType(rule)).filter(Boolean))];
    const notes = [...new Set(variants.flatMap(({ rule }) => fieldNotes(rule)))];
    const usages = new Set(variants.map(({ usage }) => usage));
    const buildOnly = variants.some(({ rule }) => rule.readOnly);
    const legacy = variants.some(({ rule }) => rule.deprecated);
    let use = usages.has('required') && usages.has('optional') ? 'Required in some forms' : usages.has('required') ? 'Required' : 'Optional';
    if (usages.has('item')) use = 'Array item';
    if (usages.has('map value')) use = 'Map value';
    if (buildOnly) use = 'Build-supplied';
    else if (legacy) use = 'Legacy';
    else if (!authorable.has(field)) use = 'Compatibility';
    return `| ${code(field)} | ${use} | ${types.join(' / ') || 'Any allowed value'} | ${column(notes.join(' ')) || '—'} |`;
  });
  return ['| YAML path | Use | Value | Notes |', '| --- | --- | --- | --- |', ...rows].join('\n');
}

function yamlBlock(value) {
  const yaml = stringify(value, { lineWidth: 0, defaultStringType: 'PLAIN' }).trimEnd();
  return `\`\`\`yaml\n${yaml}\n\`\`\``;
}

function exampleTitle(template, entry, index, value) {
  if (template === 'near-future-lab-daily-headlines' && ['image', 'aesthetically-pleasing'].includes(entry.id)) {
    return ['Image and alt text', 'Heading and visible caption', 'Linked image with a caption, dividers, and gradient'][index] || `Additional option ${index - 2}`;
  }
  if (entry.contextual) return ['Field notes issue', 'Dispatch issue', 'Weekly review issue'][index];
  const paths = [...examplePaths(value)];
  const options = [
    [/backgroundGradient$/, 'gradient'], [/backgroundColor$/, 'background color'], [/contentPadding$/, 'content inset'],
    [/(?:[._])caption$|\.imageCaption$/i, 'caption'], [/show_top_rule|show_bottom_rule/, 'divider settings'],
    [/imagePreset$/, 'image preset'], [/adRenderMode$/, 'ad rendering mode'], [/secondaryAction\.label$/, 'second action'],
    [/\.link\.(href|url)$/, 'tracked link'], [/fontSize$|fontFamily$/, 'typography'],
  ].filter(([pattern]) => paths.some(field => pattern.test(field))).map(([, name]) => name);
  return `Example ${index + 1}${options.length ? ` with ${options.slice(0, 3).join(', ')}` : ''}`;
}

export function renderReference(template, schema, entries) {
  const toc = entries.map(({ id }) => `- [${code(id)}](#${id.toLowerCase().replace(/[^a-z0-9_\s-]/g, '').replaceAll(' ', '-')})`);
  return [
    startMarker, '## Section reference and examples',
    'Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.',
    'Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.',
    toc.join('\n'),
    ...entries.map(entry => [
      `### ${entry.location === 'sections[]' ? code(entry.id) : entry.id}`,
      entry.description || `Place this entry in ${code(entry.location)}. Use the fields below to compose the section.`,
      `**YAML location** ${code(entry.location)}.`,
      fieldTable(schema, entry),
      entry.contextual ? 'These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.' : '',
      ...entry.examples.map((value, index) => `**${exampleTitle(template, entry, index, value)}**\n\n${yamlBlock(value)}`),
    ].filter(Boolean).join('\n\n')),
    endMarker,
  ].join('\n\n');
}

export function writeReference(existing, template, filename, reference) {
  const start = existing.indexOf(startMarker);
  if (start >= 0) {
    const end = existing.indexOf(endMarker, start);
    if (end < 0) throw new Error(`${template}/${filename}: missing end marker`);
    return existing.slice(0, start) + reference + existing.slice(end + endMarker.length);
  }
  const title = filename === 'README.md' ? `# ${template} template` : `# ${template} authoring guide`;
  const guide = existing.trim() || title;
  const next = guide.indexOf('\n## ');
  const before = next >= 0 ? guide.slice(0, next).trimEnd() : guide;
  const after = next >= 0 ? guide.slice(next).trimStart() : '';
  return [before, reference, after].filter(Boolean).join('\n\n') + '\n';
}

export function referenceInMarkdown(source) {
  const start = source.indexOf(startMarker);
  const end = source.indexOf(endMarker, start + startMarker.length);
  if (start < 0 || end < 0) throw new Error('Missing section reference markers');
  return source.slice(start, end + endMarker.length);
}

export function checkReference(source, details) {
  const reference = referenceInMarkdown(source);
  const entries = reference.split(/^### /m).slice(1);
  if (entries.length !== details.data.length) throw new Error(`Expected ${details.data.length} entries, found ${entries.length}`);
  for (const [index, text] of entries.entries()) {
    const entry = details.data[index];
    const expectedHeading = entry.location === 'sections[]' ? `\`${entry.id}\`` : entry.id;
    if (text.split('\n')[0] !== expectedHeading) throw new Error(`Missing ${entry.id} entry`);
    const examples = [...text.matchAll(/^```yaml\n([\s\S]*?)^```/gm)].map(match => {
      const docs = parseAllDocuments(match[1]);
      if (docs.length !== 1 || docs[0].errors.length) throw new Error(`${entry.id}: malformed YAML`);
      return docs[0].toJS();
    });
    if (new Set(examples.map(value => JSON.stringify(value))).size < 3) throw new Error(`${entry.id}: needs three distinct examples`);
    const covered = new Set();
    for (const value of examples) {
      const payload = entry.select(value);
      if (payload === undefined) throw new Error(`${entry.id}: missing example payload`);
      const issue = entry.embed(details.base, payload);
      if (entry.contextual && entry.location === 'sections[]') {
        for (const [key, setting] of Object.entries(value)) if (key !== 'sections') issue[key] = setting;
      }
      if (!details.checks.whole(issue)) throw new Error(`${entry.id}: ${JSON.stringify(details.checks.whole.errors)}`);
      examplePaths(payload, '', covered);
    }
    const missing = [...fieldReference(details.schema, entry.authored).keys()].filter(field => !hasExamplePath(covered, field));
    if (missing.length) throw new Error(`${entry.id}: example fields missing ${missing.join(', ')}`);
  }
  return reference;
}
