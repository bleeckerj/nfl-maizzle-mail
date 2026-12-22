// Exercise the public MCP handlers against installed schemas. Keep every
// writable draft in the test runner's temporary directory.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { Client } from '@modelcontextprotocol/sdk/client/index.js';
import { StdioClientTransport } from '@modelcontextprotocol/sdk/client/stdio.js';
import { buildAllTools } from '../../lib/mcp/tools.mjs';
import { readResource } from '../../lib/mcp/resources.mjs';
import { assertStarterCompleteness } from '../../scripts/generate-skeleton-from-schema.mjs';

const repoRoot = fileURLToPath(new URL('../../', import.meta.url));
const tools = new Map(buildAllTools({ repoRoot }).map(t => [t.definition.name, t.handler]));
const daily = 'near-future-lab-daily-headlines';

async function call(name, args, expectedError) {
  const result = await tools.get(name)(args);
  const text = result.content[0].text;
  assert.equal(Boolean(result.isError), Boolean(expectedError), text.slice(0, 400));
  if (expectedError) assert.match(text, expectedError);
  return JSON.parse(text);
}

function temporaryDraft(t) {
  const dir = fs.mkdtempSync(path.join(os.tmpdir(), 'maizzle-draft-'));
  t.after(() => fs.rmSync(dir, { recursive: true, force: true }));
  return path.join(dir, 'issue.md');
}

test('every installed template reports schema availability and every canonical default starter validates', async () => {
  const { templates } = await call('list_templates', {});
  assert.ok(templates.length);
  for (const { name, hasSchema, capability } of templates) {
    assert.equal(hasSchema, fs.existsSync(path.join(repoRoot, 'templates', name, 'newsletter.schema.json')));
    if (!hasSchema) {
      assert.equal(capability, null);
      await call('create_newsletter_markdown', { name }, /lacks newsletter.schema/);
      continue;
    }
    const result = await call('create_newsletter_markdown', { name });
    assert.equal(result.saved, false);
    assert.equal(result.template, name);
  }
});

test('the photo starter keeps its explicit tracked link and checks every example field', async () => {
  const { markdown } = await call('create_newsletter_markdown', { name: daily, sections: ['aesthetically-pleasing'] });
  const schema = await call('get_template_schema', { name: daily });
  assert.match(markdown, /Studio photograph/);
  assert.throws(() => assertStarterCompleteness(markdown.replaceAll('Studio photograph', 'Other text'), schema),
    /items\[0\]\.link/);
});

test('guide resources match tools and missing schemas never suggest a phantom starter', async () => {
  for (const name of ['wirecutter', 'new-yorker-sample']) {
    const guide = (await tools.get('get_template_authoring_guide')({ name })).content[0].text;
    const uri = 'nfl-maizzle-mail://template/' + name + '/authoring-guide';
    assert.equal(readResource({ repoRoot }, uri).contents[0].text, guide);
    assert.doesNotMatch(guide, /-source.md|Phase A/);
  }
});

test('email, section and nested article styles come from editable fields', async () => {
  const info = await call('get_template_authoring_contract', { name: daily, section_type: 'section_article_group' });
  assert.ok(info.sections[0].styles['articles[].articleLinkStyles']);
  assert.ok(!info.sections[0].fields.includes('items'));
  const dense = await call('get_template_authoring_contract', { name: 'dense-discovery', section_type: 'single-column' });
  assert.ok(dense.emailStyles.themeColors);
  assert.ok(!dense.emailStyles.theme);
  assert.ok(dense.sections[0].styles.linkStyles);
  const result = await call('create_newsletter_markdown', {
    name: 'dense-discovery', sections: ['single-column'],
    edits: [
      { op: 'set', path: ['themeColors'], value: { linkAccent: '#ff9933' } },
      { op: 'set', path: ['sections', 0, 'linkStyles'], value: { color: '#333333' } },
    ],
  });
  assert.match(result.markdown, /#ff9933/);
  assert.match(result.markdown, /#333333/);
});

test('preview, guarded save, copy and rollback on invalid nested fields', async t => {
  const content_md_path = temporaryDraft(t);
  const starter = await call('create_newsletter_markdown', {
    name: daily, sections: ['section_article_group'], output_md_path: content_md_path, save: true,
  });
  const source = starter.markdown.replace('sections:', '# Keep this note\nsections:') + 'Body stays here.\n';
  fs.writeFileSync(content_md_path, source);
  const { sha256 } = await call('read_newsletter_markdown', { content_md_path });
  const args = { content_md_path, expected_sha256: sha256, edits: [
    { op: 'set', path: ['sections', 0, 'articles', 0, 'headline'], value: 'Edited headline' },
  ] };
  const preview = await call('edit_newsletter_markdown', args);
  assert.match(preview.markdown, /Edited headline/);
  assert.match(preview.markdown, /# Keep this note/);
  assert.ok(preview.markdown.endsWith('Body stays here.\n'));
  assert.equal(fs.readFileSync(content_md_path, 'utf8'), source);
  const save = { ...args, save: true };
  await call('edit_newsletter_markdown', { ...save, edits: [
    ...args.edits, { op: 'set', path: ['sections', 0, 'items'], value: [] },
  ] }, /Undeclared authoring field/);
  await call('edit_newsletter_markdown', { ...save, expected_sha256: undefined }, /requires expected/);
  const output_md_path = path.join(path.dirname(content_md_path), 'copy.md');
  await call('edit_newsletter_markdown', { ...save, output_md_path });
  await call('edit_newsletter_markdown', { ...save, output_md_path }, /EEXIST/);
  assert.equal(fs.readFileSync(output_md_path, 'utf8'), preview.markdown);
  assert.equal(fs.readFileSync(content_md_path, 'utf8'), source);
  await call('edit_newsletter_markdown', save);
  await call('edit_newsletter_markdown', save, /Source changed/);
  assert.equal(fs.readFileSync(content_md_path, 'utf8'), preview.markdown);
});

test('section edits validate positions and required fields, including on templates with no matching preset', async t => {
  const content_md_path = temporaryDraft(t);
  await call('create_newsletter_markdown', { name: 'solar', output_md_path: content_md_path, save: true });
  const args = { content_md_path, type: 'single-column', item_values: { title: 'Second', items: [{ description: 'Copy' }] } };
  await call('add_section', { ...args, position: 40 }, /position/);
  await call('add_section', { ...args, dry_run: true }, /additional properties/);
  await call('add_section', { ...args, item_values: { type: 'image' } }, /separately/);
  await call('add_section', { ...args, item_values: { title: 'No items' } }, /Schema validation/);
  assert.equal((await call('add_section', args)).totalSections, 2);
  const result = await call('edit_newsletter_markdown', { content_md_path, edits: [
    { op: 'copy', from: ['sections', 1], path: ['sections', 2] },
    { op: 'move', from: ['sections', 2], path: ['sections', 0] },
    { op: 'remove', path: ['sections', 2] },
  ] });
  assert.equal(result.sectionCount, 2);
  assert.ok(result.markdown.indexOf('Second') < result.markdown.indexOf('Section heading'));
});

test('validation rejects malformed and invalid sources, and permits compact job references', async t => {
  const content_md_path = temporaryDraft(t);
  const args = { content_md_path };
  fs.writeFileSync(content_md_path, '---\ntemplate: solar\ntitle: A\ntitle: B\n---\n');
  await call('validate_newsletter_markdown', args, /duplicat/i);
  fs.writeFileSync(content_md_path, '---\ntemplate: solar\n---\n');
  await call('validate_newsletter_markdown', args, /Schema validation/);
  await call('create_newsletter_markdown', {
    name: daily, sections: ['speculative-job'], output_md_path: content_md_path + '.md', save: true,
    edits: [{ op: 'set', path: ['sections', 0, 'items'], value: [{ jobRef: 'example/job' }] }],
  });
  await call('validate_newsletter_markdown', { content_md_path: content_md_path + '.md' });
});

// The SDK owns this stdio fixture and closes it before the test exits.
test('fresh stdio client discovers the authoring tools and receives failed validation as an error', async t => {
  const client = new Client({ name: 'maizzle-test', version: '1' });
  t.after(() => client.close());
  await client.connect(new StdioClientTransport({
    command: process.execPath, args: [path.join(repoRoot, 'scripts/mcp-server.mjs')],
    cwd: os.tmpdir(), stderr: 'pipe',
  }));
  assert.deepEqual((await client.listTools()).tools.map(tool => tool.name), [...tools.keys()]);
  const content_md_path = temporaryDraft(t);
  const result = await client.callTool({ name: 'create_newsletter_markdown', arguments: {
    name: 'solar', output_md_path: content_md_path, save: true,
  } });
  assert.ok(JSON.parse(result.content[0].text).saved);
  fs.writeFileSync(content_md_path, '---\ntemplate: solar\n---\n');
  const failure = await client.callTool({ name: 'validate_newsletter_markdown', arguments: { content_md_path } });
  assert.equal(failure.isError, true);
  assert.equal(JSON.parse(failure.content[0].text).success, false);
});
