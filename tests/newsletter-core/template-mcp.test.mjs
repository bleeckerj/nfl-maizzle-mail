// Exercise the same public tool definitions an MCP client uses. All writes
// target disposable templates, never a production layout or published issue.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import { fileURLToPath } from 'node:url';
import { buildAllTools } from '../../lib/mcp/tools.mjs';
import { validateNewsletterDataAgainstSchema } from '../../lib/newsletter-core/schema.mjs';

const repoRoot = fileURLToPath(new URL('../../', import.meta.url));
function client(root) {
  const handlers = new Map(buildAllTools({ repoRoot: root }).map(t => [t.definition.name, t.handler]));
  return async (tool, args, expectedError) => {
    const result = await handlers.get(tool)(args);
    const text = result.content[0].text;
    assert.equal(!!result.isError, !!expectedError, text.slice(0, 380));
    if (expectedError) assert.match(text, expectedError);
    return JSON.parse(text);
  };
}

function setup(t) {
  const root = fs.mkdtempSync(path.join(os.tmpdir(), 'maizzle-copy-'));
  t.after(() => fs.rmSync(root, { recursive: true, force: true }));
  const source = path.join(root, 'templates/solar');
  fs.cpSync(path.join(repoRoot, 'templates/solar'), source, { recursive: true });
  const shared = 'templates/dense-discovery/components';
  fs.cpSync(path.join(repoRoot, shared), path.join(root, shared), { recursive: true });
  return { root, source, call: client(root) };
}

test('the migrated sample payloads remain readable and compatible', () => {
  for (const name of ['atlantic-complete', 'coda-email', 'new-yorker', 'palm-report-v2', 'sentiers-claude-test', 'sentiers-factory-test']) {
    const dir = path.join(repoRoot, 'templates', name);
    const samples = fs.readdirSync(dir).filter(file => /^sample-data.*\.json$/.test(file));
    assert.ok(samples.length);
    for (const file of samples) {
      const data = JSON.parse(fs.readFileSync(path.join(dir, file), 'utf8'));
      assert.equal(data.template, name);
      validateNewsletterDataAgainstSchema(data, name, { repoRoot, logger: { log() {} } });
    }
  }
});

test('a blocked component write restores the original layout', async t => {
  const { source, call } = setup(t);
  const name = 'solar';
  const file = 'newsletter.html';
  const original = await call('read_template_source', { name, file });
  // A regular file prevents the second change from creating a directory.
  fs.writeFileSync(path.join(source, 'components/occupied'), 'Keep');
  await call('edit_template', {
    name, save: true, expected_sha256: original.sha256,
    edits: [
      { file, find: '</block>', replace: 'Temporary change</block>' },
      { file: 'components/occupied/Note.html', replace: '<p>Note</p>' },
    ],
  }, /Invalid source directory/);
  assert.equal(fs.readFileSync(path.join(source, file), 'utf8'), original.content);
});

test('every installed template can be copied in preview and generates a starter', async () => {
  const call = client(repoRoot);
  const { templates } = await call('list_templates', {});
  assert.ok(templates.length >= 23);
  for (const { name, hasSchema } of templates) {
    assert.ok(hasSchema, name);
    const preview = await call('duplicate_template', { name, new_name: name + '-copy-test' });
    assert.equal(preview.saved, false);
    assert.ok(preview.starterValidated);
    assert.ok(preview.changedFiles.includes('newsletter.schema.json'));
    if (['dense-discovery','near-future-lab-daily-headlines'].includes(name)) assert.equal(preview.mobileLock, name);
  }
});

test('copy retargets local files, supports grouped edits and protects the source', async t => {
  const { root, call } = setup(t);
  const read = await call('read_template_source', { name: 'solar' });
  const name = 'solar-copy';
  const copy = { name: 'solar', new_name: name, save: true, expected_sha256: read.sha256 };
  const saved = await call('duplicate_template', copy);
  assert.ok(saved.sharedIncludes.includes('templates/dense-discovery/components/ShortTakeBrandRail.html'));
  await call('duplicate_template', copy, /exists/);
  const dir = path.join(root, 'templates', name);
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'template.manifest.json'))).template, name);
  assert.equal(JSON.parse(fs.readFileSync(path.join(dir, 'newsletter.schema.json'))).properties.template.const, name);
  const file = 'newsletter.html';
  const content = (await call('read_template_source', { name, file })).content;
  assert.ok(content.includes('templates/solar-copy/layouts/main.html'));
  const edits = [
    { file: 'components/Note.html', replace: '<tr><td>Caption</td></tr>' },
    { file, find: '</block>', replace: '<component src="templates/solar-copy/components/Note.html"></component></block>' },
    { file: 'section-styles.json', find: '"name": "Text"', replace: '"name": "Body copy"' },
  ];
  const preview = await call('edit_template', { name, edits });
  assert.equal(preview.saved, false);
  assert.equal(fs.existsSync(path.join(dir, 'components/Note.html')), false);
  const args = { name, edits, expected_sha256: saved.sha256, save: true };
  await call('edit_template', args);
  await call('edit_template', args, /expected_sha256/);
  assert.equal((await call('read_template_source', { name: 'solar' })).sha256, read.sha256);
  assert.match((await call('create_newsletter_markdown', { name })).markdown, /template: solar-copy/);
});

test('rejects unsafe paths, invalid source, duplicate matches and stale saves', async t => {
  const { source, call } = setup(t);
  const name = 'solar';
  const { sha256 } = await call('read_template_source', { name });
  const args = { name, save: true, expected_sha256: sha256 };
  await call('duplicate_template', { ...args, new_name: '../other' }, /pattern/);
  await call('read_template_source', { name, file: '../README.md' }, /Unknown/);
  const file = 'newsletter.html';
  for (const [edit, error] of [
    [{ file: '../README.md', replace: 'outside' }, /Unsupported/],
    [{ file, find: 'src=', replace: 'src=' }, /one match/],
    [{ file, find: 'Header.html', replace: 'Missing.html' }, /Missing/],
    [{ file: 'newsletter.schema.json', find: '"const": "solar"', replace: '"const": "other"' }, /identity/],
    [{ file: 'section-styles.json', find: '"version"', replace: 'version' }, /JSON|position|property/],
  ]) {
    await call('edit_template', { ...args, edits: [{ file, find: '</block>', replace: 'Change</block>' }, edit] }, error);
    assert.equal((await call('read_template_source', { name })).sha256, sha256);
  }
  fs.symlinkSync(path.join(source, 'README.md'), path.join(source, 'components/Link.html'));
  await call('read_template_source', { name }, /symlink/);
});
