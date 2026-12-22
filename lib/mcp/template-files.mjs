// Template files eligible for MCP edits and copies. Keep reports, archived
// email captures, scripts, credentials and binary assets outside this surface.
import fs from 'node:fs';
import path from 'node:path';
import { installedDirectory } from './authoring.mjs';
import { fingerprint } from './markdown.mjs';

const rootFile = /^(?:newsletter\.html|newsletter\.schema\.json|template\.manifest\.json|section-styles\.json|AUTHORING\.md|README\.md|[\w-]+-starter\.md)$/;
const nestedFile = /^(?:components|layouts)\/(?:[\w-]+\/)*[\w.-]+\.(?:html|css)$/;
const isSource = file => rootFile.test(file) || nestedFile.test(file);

export function snapshot(repoRoot, name) {
  const dir = installedDirectory(repoRoot, name);
  const files = new Map();
  function read(relative) {
    const target = path.join(dir, relative);
    const stat = fs.lstatSync(target);
    if (stat.isSymbolicLink()) throw new Error('Template symlinks are unsupported: ' + relative);
    if (stat.isDirectory()) {
      for (const child of fs.readdirSync(target).sort()) {
        const key = path.join(relative, child);
        if (isSource(key) || /^(components|layouts)(\/[\w-]+)*$/.test(key)) read(key);
      }
    } else if (stat.isFile() && isSource(relative)) {
      files.set(relative, fs.readFileSync(target, 'utf8'));
    }
  }
  read('');
  if (!files.has('newsletter.schema.json') || !files.has('newsletter.html')) throw new Error('Missing canonical source');
  return { dir, files, sha256: fingerprint(JSON.stringify([...files])) };
}

// Only rewrite the template identity and self references. Shared components
// and third-party URLs retain their original destinations.
export function retarget(files, name, target) {
  const next = new Map();
  for (const [file, source] of files) {
    // Require a path boundary, leaving URLs such as /templates/name/ intact.
    const self = new RegExp('(^|[\\s"\'(`=])templates/' + name + '/', 'gm');
    let text = source.replace(self, '$1templates/' + target + '/');
    if (file === 'newsletter.schema.json' || file === 'template.manifest.json') {
      const json = JSON.parse(text);
      if (file === 'newsletter.schema.json') {
        json.properties.template.const = target;
        if (json.title === name) json.title = target;
        json['x-nfl-template-origin'] ??= name;
      } else json.template = target;
      text = JSON.stringify(json, null, 2) + '\n';
    } else if (file.endsWith('.md')) {
      text = text.replace(new RegExp('^(template: +)["\']?' + name + '["\']? *$', 'gm'), '$1' + target);
    }
    next.set(file, text);
  }
  return next;
}

export function applyReplacements(files, edits) {
  const next = new Map(files);
  for (const { file, find, replace } of edits) {
    if (!isSource(file)) throw new Error('Unsupported file: ' + file);
    const current = next.get(file);
    if (find === undefined) {
      if (current !== undefined) throw new Error('Existing files require find: ' + file);
      if (!nestedFile.test(file) && !['section-styles.json','AUTHORING.md','template.manifest.json'].includes(file)) {
        throw new Error('Cannot add ' + file);
      }
      next.set(file, replace);
    } else {
      if (current === undefined || current.indexOf(find) < 0 || current.indexOf(find) !== current.lastIndexOf(find)) {
        throw new Error('Expected exactly one match in ' + file);
      }
      next.set(file, current.replace(find, () => replace));
    }
  }
  return next;
}

// Prepare all changed files before touching the originals. Use exclusive
// creation for copies and new files, and roll back earlier writes on failure.
export function persist(repoRoot, name, before, next, target) {
  const destination = target ? path.join(path.dirname(before.dir), target) : before.dir;
  const stage = fs.mkdtempSync(path.join(repoRoot, '.maizzle-edit-'));
  const changes = [...next].filter(([file, text]) => target || text !== before.files.get(file));
  const written = [];
  const made = [];
  function ensureDirectory(dir) {
    if (dir === destination) return;
    ensureDirectory(path.dirname(dir));
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir);
      made.push(dir);
    }
    if (!fs.lstatSync(dir).isDirectory()) throw new Error('Invalid source directory');
  }
  try {
    for (const [file, text] of changes) {
      const temp = path.join(stage, file);
      fs.mkdirSync(path.dirname(temp), { recursive: true });
      fs.writeFileSync(temp, text, { flag: 'wx' });
    }
    if (snapshot(repoRoot, name).sha256 !== before.sha256) throw new Error('Template changed during edit');
    if (target) {
      fs.mkdirSync(destination);
      made.push(destination);
    }
    for (const [file] of changes) {
      const out = path.join(destination, file);
      ensureDirectory(path.dirname(out));
      const temp = path.join(stage, file);
      const original = target ? undefined : before.files.get(file);
      if (original === undefined) fs.linkSync(temp, out);
      else {
        if (fs.readFileSync(out, 'utf8') !== original) throw new Error('Source changed: ' + file);
        fs.renameSync(temp, out);
      }
      written.push({ out, original });
    }
    return snapshot(repoRoot, target || name).sha256;
  } catch (error) {
    for (const { out, original } of written.reverse()) {
      if (original === undefined) fs.unlinkSync(out);
      else fs.writeFileSync(out, original);
    }
    for (const dir of made.reverse()) if (!fs.readdirSync(dir).length) fs.rmdirSync(dir);
    throw error;
  } finally {
    fs.rmSync(stage, { recursive: true, force: true });
  }
}
