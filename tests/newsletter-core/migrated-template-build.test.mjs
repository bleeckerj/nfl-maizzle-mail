// Exercise the real build pipeline in an isolated checkout. Placeholder
// URLs are fixtures, so no claim about their availability is made here.
import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { JSDOM } from 'jsdom';
import { buildAllTools } from '../../lib/mcp/tools.mjs';

const repoRoot = fileURLToPath(new URL('../../', import.meta.url));
const templates = 'atlantic-complete coda-email new-yorker nfl-mid-week palm-report-v2 sentiers-claude-test sentiers-factory-test wirecutter'.split(' ');
// Use a different component field for each layout. A generic subject line
// alone cannot demonstrate that the template consumed its nested inputs.
const probes = {
  'atlantic-complete': ['mainContent', 'poem', 'excerpt'],
  'coda-email': ['features', 'items', 0, 'title'],
  'new-yorker': ['articlePairs', 0, 'rightArticle', 'title'],
  'nfl-mid-week': ['sections', 0, 'items', 0, 'description'],
  'palm-report-v2': ['brands', 'brandList', 0, 'name'],
  'sentiers-claude-test': ['quotes', 0, 'text'],
  'sentiers-factory-test': ['sections', 1, 'items', 0, 'description'],
  wirecutter: ['moreBlocks', 0, 'items', 0, 'copy'],
};
for (const name of [...templates, 'wirecutter-copy']) test(name + ' builds its MCP starter', async t => {
  const original = name === 'wirecutter-copy' ? 'wirecutter' : name;
  const parent = fs.mkdtempSync(path.join(os.tmpdir(), 'maizzle-starter-'));
  t.after(() => fs.rmSync(parent, { recursive: true, force: true }));
  const root = path.join(parent, 'mail');
  fs.mkdirSync(root);
  for (const file of ['scripts','lib','config.production.cjs','config.cjs','package.json','templates/' + original]) {
    fs.cpSync(path.join(repoRoot, file), path.join(root, file), { recursive: true });
  }
  fs.mkdirSync(path.join(root, 'data'));
  // The newsletter pipeline reads both catalogs even for non-ad sections.
  const inventory = path.join(parent, 'nfl-editorial/src/content');
  fs.mkdirSync(inventory, { recursive: true });
  for (const file of ['ads.json', 'shortTakes.json']) fs.writeFileSync(path.join(inventory, file), '[]');
  fs.symlinkSync(path.join(repoRoot, 'node_modules'), path.join(root, 'node_modules'));
  const draft = path.join(parent, 'issue.md');
  const tools = Object.fromEntries(buildAllTools({ repoRoot: root }).map(t => [t.definition.name, t.handler]));
  if (original !== name) {
    const source = JSON.parse((await tools.read_template_source({ name: original })).content[0].text);
    const copy = await tools.duplicate_template({ name: original, new_name: name, expected_sha256: source.sha256, save: true });
    assert.ok(!copy.isError, copy.content[0].text);
    const edit = await tools.edit_template({
      name, expected_sha256: JSON.parse(copy.content[0].text).sha256, save: true,
      edits: [{ file: 'components/TwoUp.html', find: '{{ item.title }}', replace: 'Copied product: {{ item.title }}' }],
    });
    assert.ok(!edit.isError, edit.content[0].text);
    fs.renameSync(path.join(root, 'templates', original), path.join(parent, original));
  }
  const response = await tools.create_newsletter_markdown({
    name, save: true, output_md_path: draft,
    edits: [
      { op: 'set', path: probes[original], value: 'ComponentFixtureText' },
      ...(name === 'nfl-mid-week' ? [{ op: 'set', path: ['sections', 0, 'items', 0, 'title'], value: 'FixtureAlt' }] : []),
    ],
  });
  assert.ok(!response.isError, response.content[0].text.slice(0, 250));
  const output = path.join(parent, 'output');
  try {
    execFileSync(process.execPath, ['scripts/build-newsletter.mjs', draft, name, '--no-open', '--preview', '--output-dir=' + output],
      { cwd: root, timeout: 90000, stdio: 'pipe' });
  } catch (error) {
    throw new Error(error.stderr?.toString().slice(-1400) + '\n' + error.stdout?.toString().slice(-400));
  }
  const html = fs.readFileSync(path.join(output, name + '.html'), 'utf8');
  const issue = html.match(/.{0,65}(?:\[object Object\]|{{|<each\b|<component\b|<extends\b|<if\s|href="undefined").{0,65}/);
  assert.ok(!issue, issue?.[0]);
  const document = new JSDOM(html, { url: 'https://example.com/' }).window.document;
  const body = document.body.textContent.replace(/\s+/g, ' ');
  assert.doesNotMatch(body, /\bundefined\b/);
  if (name === 'nfl-mid-week') assert.ok(document.querySelector('img[alt="FixtureAlt"]'));
  if (original === 'wirecutter') assert.match(body, /Inbox preview/);
  assert.ok(body.includes('ComponentFixtureText'), 'Missing ' + probes[original].join('.') + ' in ' + body.slice(-600));
  if (original !== name) {
    const links = [...document.querySelectorAll('a')].map(a => a.textContent.trim().replace(/\s+/g, ' '));
    assert.ok(links.includes('Copied product: Article title'), JSON.stringify(links));
  }
  assert.ok(html.includes('Write your text here.') || html.includes('Article title'), 'Starter content missing');
});
