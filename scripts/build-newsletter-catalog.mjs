// Rebuild the examples linked from docs/newsletter-templates, using each
// page's [sample] source and text/selector checks. Run from any directory.
// Canonical build logs and sidecars stay in the ignored gallery cache. Only
// passing HTML and any companion plain text are copied into the docs folders.
import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import matter from 'gray-matter';
import { JSDOM } from 'jsdom';
import { marked } from 'marked';
import { inspectPreview } from '../lib/template-gallery/inspect.mjs';
import { writeCatalogPage } from '../lib/template-gallery/catalog-pages.mjs';

const root = fileURLToPath(new URL('../', import.meta.url));
const catalog = path.join(root, 'docs/newsletter-templates');
const cache = path.join(root, 'build_template_gallery/verified-newsletters');
const pages = fs.readdirSync(catalog, { withFileTypes: true })
  .filter(entry => entry.isDirectory() && fs.existsSync(path.join(catalog, entry.name, 'README.md')))
  .map(entry => entry.name).sort();
const indexPath = path.join(catalog, 'README.md');
const index = fs.readFileSync(indexPath, 'utf8');
const links = [...index.matchAll(/\]\(([a-z0-9-]+)\/README\.md\)/g)].map(match => match[1]).sort();
assert.deepEqual(links, pages, 'Every template folder needs exactly one entry in the index');
const selected = process.argv.slice(2);
for (const name of selected) assert(pages.includes(name), 'Unknown catalog template: ' + name);

// Validate the actual email body. A successful exit or a title in <head>
// alone cannot establish that a card, photograph, or section reached readers.
function checkExample(html, checks, selectors) {
  const warnings = inspectPreview(html);
  assert.deepEqual(warnings, [], warnings.join('\n'));
  const { document } = new JSDOM(html).window;
  document.querySelectorAll('style, script, head, [hidden], [style*="display:none"], [style*="display: none"]').forEach(node => node.remove());
  const visible = document.body.textContent.replace(/[\u200B\u00AD]/g, '').replace(/\s+/g, ' ').trim();
  assert(Array.isArray(checks) && checks.length >= 2, 'Specify at least two example text checks');
  for (const phrase of checks) assert(visible.includes(phrase), 'Missing example text: ' + phrase);
  for (const selector of selectors) assert(document.querySelector(selector), 'Missing element: ' + selector);
  assert(!/\{\{[^}]+\}\}|\[object Object\]/.test(visible), 'Unresolved expression in email body');
}

function buildEntry(name) {
  const directory = path.join(catalog, name);
  const filename = path.join(directory, 'README.md');
  const { content, data } = matter.read(filename);
  const input = path.resolve(directory, marked.lexer(content).links.sample.href);
  const work = path.join(cache, name);
  fs.mkdirSync(work, { recursive: true });
  // Keep the last verified email readable while Maizzle rebuilds. Only the
  // scratch copies are removed before the check, including old text editions.
  for (const ext of ['html', 'txt']) {
    fs.rmSync(path.join(work, 'example.' + ext), { force: true });
  }
  console.log('Building ' + name + ' from ' + path.relative(root, input));
  try {
    const result = spawnSync(process.execPath, [
      'scripts/build-newsletter.mjs', input, 'example', '--template=' + name,
      '--preview', '--no-open', '--no-dark-mode-flatten', '--output-dir=' + work,
    ], { cwd: root, encoding: 'utf8', maxBuffer: 32 * 1024 * 1024 });
    const log = (result.stdout || '') + (result.stderr || '');
    const logFile = path.join(work, 'build.log');
    fs.writeFileSync(logFile, log);
    if (result.error) throw result.error;
    assert.equal(result.status, 0, 'Canonical build failed. See ' + logFile);
    const manifest = JSON.parse(fs.readFileSync(path.join(work, 'example.link-tracking-manifest.json')));
    assert.equal(manifest.template, name, 'Canonical builder selected a different template');
    checkExample(fs.readFileSync(path.join(work, 'example.html'), 'utf8'), data.checks, data.selectors || []);
    if (content.includes('](example.txt)')) {
      const plainText = fs.readFileSync(path.join(work, 'example.txt'), 'utf8');
      for (const phrase of data.checks) assert(plainText.includes(phrase), 'Missing plain-text content: ' + phrase);
    }
    for (const ext of ['html', 'txt']) {
      const example = path.join(work, 'example.' + ext);
      const target = path.join(directory, 'example.' + ext);
      if (fs.existsSync(example)) {
        fs.copyFileSync(example, target + '.tmp');
        fs.renameSync(target + '.tmp', target);
      } else {
        fs.rmSync(target, { force: true });
      }
    }
    writeCatalogPage(catalog, filename, content);
    console.log('Verified ' + name);
  } catch (error) {
    // Invalidate a failed example after the failure is known.
    for (const ext of ['html', 'txt']) fs.rmSync(path.join(directory, 'example.' + ext), { force: true });
    console.error(name + ': ' + error.message);
    process.exitCode = 1;
  }
}

// The catalog owns one scratch folder per template. Protect it when two
// operators rebuild at the same time, independent of Maizzle’s own build lock.
fs.mkdirSync(cache, { recursive: true });
const lock = path.join(cache, '.build-lock');
const handle = fs.openSync(lock, 'wx');
try {
  fs.writeFileSync(handle, String(process.pid));
  for (const name of selected.length ? selected : pages) buildEntry(name);
  writeCatalogPage(catalog, indexPath, index);
  fs.copyFileSync(path.join(root, 'tests/template-gallery/catalog-layout.html'), path.join(catalog, 'layout-check.html'));
} finally {
  fs.closeSync(handle);
  fs.unlinkSync(lock);
}
