// Refresh the marked section reference in every installed template guide.
// --check validates the YAML, compares the two guides, and detects schema drift.
// With --write only the reference changes. A template name limits either mode.
import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { catalog, guides, installedTemplates } from './newsletter-section-guides/catalog.mjs';
import { checkReference, renderReference, writeReference } from './newsletter-section-guides/markdown.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const [mode, ...requested] = process.argv.slice(2);
const installed = installedTemplates(root);
if (!['--check', '--write'].includes(mode) || requested.some(name => !installed.includes(name))) {
  throw new Error('Usage: node scripts/build-newsletter-section-guides.mjs --check|--write [template ...]');
}

const summaries = [];
for (const name of requested.length ? requested : installed) {
  try {
    const details = catalog(root, name);
    const { dir, schema, data } = details;
    const gaps = data.filter(entry => entry.missing.length);
    if (gaps.length) throw new Error(gaps.map(entry => `${entry.id}: ${entry.missing.join(', ')}`).join('\n'));
    const rendered = renderReference(name, schema, data);
    for (const filename of guides) {
      const file = path.join(dir, filename);
      const current = existsSync(file) ? readFileSync(file, 'utf8') : '';
      const next = mode === '--write' ? writeReference(current, name, filename, rendered) : current;
      const reference = checkReference(next, details);
      if (reference !== rendered) throw new Error(`${filename}: section reference differs from the canonical schema or examples`);
      if (mode === '--write' && next !== current) writeFileSync(file, next);
    }
    const examples = data.reduce((total, entry) => total + entry.examples.length, 0);
    summaries.push({ name, typed: data.filter(entry => entry.location === 'sections[]').length, entries: data.length, examples });
    console.log(`${name}: ${data.length} entries, ${examples} examples in each guide`);
  } catch (error) {
    console.error(`${name}: ${error.message}`);
    process.exitCode = 1;
  }
}

if (!requested.length && !process.exitCode) {
  const rows = summaries.map(({ name, typed, entries, examples }) =>
    `| \`${name}\` | ${typed} | ${entries - typed} | ${examples} | [README](../templates/${name}/README.md#section-reference-and-examples) · [AUTHORING](../templates/${name}/AUTHORING.md#section-reference-and-examples) |`);
  const index = [
    '# Newsletter section guides', '',
    'Both guides for each installed template contain its full field reference and copyable YAML examples. Fixed sections, payload blocks, and issue settings count as additional entries.', '',
    '| Template | Named sections | Additional entries | Examples per guide | Guides |',
    '| --- | ---: | ---: | ---: | --- |', ...rows, '',
  ].join('\n');
  const destination = path.join(root, 'docs', 'newsletter-section-guides.md');
  if (mode === '--write') writeFileSync(destination, index);
  else if (!existsSync(destination) || readFileSync(destination, 'utf8') !== index) {
    console.error('The section guide index is stale. Run node scripts/build-newsletter-section-guides.mjs --write');
    process.exitCode = 1;
  }
}
