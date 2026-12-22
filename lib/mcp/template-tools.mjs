// Expose reviewable template-level changes, separate from issue Markdown.
// A save needs both an explicit flag and a fingerprint of the source read.
import fs from 'node:fs';
import path from 'node:path';
import { tool } from './define-tool.mjs';
import { snapshot, retarget, applyReplacements, persist } from './template-files.mjs';
import { checkTemplate } from './check-template.mjs';

const name = { type: 'string', pattern: '^[A-Za-z0-9_-]+$' };
const file = { type: 'string', minLength: 1 };
const write = {
  name,
  save: { type: 'boolean', default: false },
  expected_sha256: { type: 'string', pattern: '^[a-f0-9]{64}$' },
};

function change(repoRoot, args) {
  const before = snapshot(repoRoot, args.name);
  const target = args.new_name;
  const destination = target || args.name;
  if ((args.save || args.expected_sha256) && args.expected_sha256 !== before.sha256) {
    throw new Error('Read the current template and supply its expected_sha256 before saving');
  }
  if (target && fs.existsSync(path.join(path.dirname(before.dir), target))) {
    throw new Error('Template destination exists: ' + target);
  }
  const schema = JSON.parse(before.files.get('newsletter.schema.json'));
  const origin = schema['x-nfl-template-origin'] ?? (target ? args.name : undefined);
  const next = target ? retarget(before.files, args.name, target) : applyReplacements(before.files, args.edits);
  const checks = checkTemplate(repoRoot, before, next, destination, origin);
  const changedFiles = [...next.keys()].filter(key => target || before.files.get(key) !== next.get(key));
  if (!changedFiles.length) throw new Error('No changes');
  const result = {
    template: destination, sourceSha256: before.sha256, changedFiles, ...checks,
    renderer: origin || destination, saved: Boolean(args.save),
    edits: args.edits,
  };
  if (args.save) result.sha256 = persist(repoRoot, args.name, before, next, target);
  return result;
}

export function templateTools({ repoRoot }) {
  return [
    tool('read_template_source',
      'List editable source files and the template SHA-256. Supply file to read a layout, component, schema, styles, manifest or guide.',
      { name, file }, ['name'], args => {
        const { files, sha256 } = snapshot(repoRoot, args.name);
        if (args.file && !files.has(args.file)) throw new Error('Unknown template file: ' + args.file);
        return { name: args.name, sha256, files: [...files.keys()], file: args.file, content: files.get(args.file) };
      }),
    tool('duplicate_template',
      'Copy active sources into a new template directory, rebinding self references. Preview by default. Pass save=true and expected_sha256 from read_template_source to persist.',
      { ...write, new_name: { type: 'string', pattern: '^[a-z0-9]+(-[a-z0-9]+)*$' } },
      ['name','new_name'], args => change(repoRoot, args)),
    tool('edit_template',
      'Preview ordered exact replacements in template files. Each find must match once. Omit find only for a new file. Pass save=true and expected_sha256 from read_template_source to save. Build separately to check rendering.',
      { ...write, edits: {
        type: 'array', minItems: 1,
        items: { type: 'object', additionalProperties: false, required: ['file', 'replace'],
          properties: { file, find: { type: 'string', minLength: 1 }, replace: { type: 'string' } } },
      } }, ['name','edits'], args => change(repoRoot, args)),
  ];
}
