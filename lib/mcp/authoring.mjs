// Keep catalog, resource and editor discovery on the same authoring projection.
// Unlike styles or classifier output, only the canonical schema gates a build.
import fs from 'node:fs';
import path from 'node:path';
import { config } from '../decompiler/config.mjs';
import { resolveTemplateContract } from '../newsletter-core/authoring-contract.mjs';

export function installedDirectory(repoRoot, name) {
  if (typeof name !== 'string' || !/^[\w-]+$/.test(name)) throw new Error('Invalid template name');
  const dir = path.join(repoRoot, config.templatesDir, name);
  if (!fs.existsSync(path.join(dir, 'newsletter.html'))) throw new Error(`Unknown template: ${name}`);
  return dir;
}

export function readContract(repoRoot, name) {
  const dir = installedDirectory(repoRoot, name);
  const file = path.join(dir, 'newsletter.schema.json');
  if (!fs.existsSync(file)) {
    throw new Error(`${name} lacks newsletter.schema.json. Choose a template with hasSchema or migrate this template first.`);
  }
  return resolveTemplateContract(JSON.parse(fs.readFileSync(file, 'utf8')));
}

// Include nested fields such as articles[].articleLinkStyles, without implying
// that every CSS property works on every template.
function styleFields(schema, prefix = '', fields = {}) {
  for (const [key, child] of Object.entries(schema.properties || {})) {
    if (!prefix && ['sections', 'socialCard'].includes(key)) continue;
    const name = prefix + key;
    if (/style|theme|color|font|padding|lineHeight|darkMode|background|alignment/i.test(key)) {
      fields[name] = child;
    } else {
      styleFields(child, name + '.', fields);
    }
  }
  if (schema.items) styleFields(schema.items, prefix.slice(0, -1) + '[].', fields);
  for (const branch of [...(schema.anyOf || []), ...(schema.oneOf || []), ...(schema.allOf || [])]) {
    styleFields(branch, prefix, fields);
  }
  return fields;
}

export function describeTemplate(repoRoot, name, sectionType) {
  const { authoringSchema, sections } = readContract(repoRoot, name);
  const dir = installedDirectory(repoRoot, name);
  const file = path.join(dir, 'section-styles.json');
  const styles = fs.existsSync(file) ? JSON.parse(fs.readFileSync(file, 'utf8')) : {};
  const selected = sections.filter(s => !sectionType || s.type === sectionType);
  if (sectionType && !selected.length) throw new Error(`Unknown section type: ${sectionType}`);
  return {
    name, fields: Object.keys(authoringSchema.properties || {}), required: authoringSchema.required || [],
    emailStyles: styleFields(authoringSchema),
    sections: selected.map(({ type, authoringSchema: rule }) => ({
      type, fields: Object.keys(rule.properties || {}), required: rule.required || [],
      styles: sectionType ? styleFields(rule) : Object.keys(styleFields(rule)),
      ...(sectionType ? { schema: rule } : {}),
    })),
    // Presets are reference material. Keep them separate from authored input.
    defaults: sectionType ? {
      globalOverrides: styles.globalOverrides,
      sectionStyles: Object.fromEntries(Object.entries(styles.sectionStyles || {})
        .filter(([key]) => !sectionType || key.split(',').map(s => s.trim()).includes(sectionType))),
    } : { available: fs.existsSync(file), lookup: 'Supply section_type for presets.' },
  };
}

export function synthesizeAuthoringGuide(repoRoot, name) {
  const dir = installedDirectory(repoRoot, name);
  const lines = [`# ${name} authoring`, ''];
  if (!fs.existsSync(path.join(dir, 'newsletter.schema.json'))) {
    return [...lines, 'This template lacks newsletter.schema.json. The canonical build and Markdown tools require that schema.'].join('\n');
  }
  const info = describeTemplate(repoRoot, name);
  lines.push('Generate Markdown with create_newsletter_markdown. Inspect nested fields and defaults with get_template_authoring_contract.',
    '', 'Email fields include ' + info.fields.join(', ') + '.',
    'Email style fields include ' + (Object.keys(info.emailStyles).join(', ') || 'no declared overrides') + '.', '');
  for (const section of info.sections) lines.push(`- ${section.type} — ${section.fields.join(', ')}`);
  lines.push('', name === 'standard-correspondence' ? 'Use build_correspondence with its structured payload.'
    : 'Run validate_newsletter_markdown, then build_campaign_email for campaigns or build_newsletter for regular issues. Check the rendered HTML.');
  return lines.join('\n');
}
