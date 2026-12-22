// Check candidate source in memory. Never execute template expressions
// during a preview. A canonical build remains the rendering check.
import fs from 'node:fs';
import path from 'node:path';
import { generateSkeleton, validateStarter, assertStarterCompleteness } from '../../scripts/generate-skeleton-from-schema.mjs';
import { getLatestMobileTypographyLock, verifyMobileTypographySource } from '../newsletter-core/mobile-typography-lock.mjs';

function verifyIncludes(dir, files, name) {
  const visited = new Set();
  const shared = new Set();
  const visiting = new Set();
  function visit(file) {
    if (visited.has(file)) return;
    if (visiting.has(file)) throw new Error('Recursive component: ' + file);
    const source = files.get(file);
    if (!source?.trim()) throw new Error('Missing or empty template file: ' + file);
    visiting.add(file);
    const html = source.replace(/<!--[\s\S]*?-->/g, '');
    for (const [tag] of html.matchAll(/<(?:component|extends|include)\b[^>]*>/gi)) {
      const src = tag.match(/\bsrc\s*=\s*["']([^"']+)["']/i)?.[1];
      if (!src || !/^[\w./-]+\.html$/.test(src) || src.split('/').includes('..')) {
        throw new Error('Invalid include in ' + file);
      }
      const prefix = 'templates/' + name + '/';
      if (src.startsWith(prefix)) visit(src.slice(prefix.length));
      else if (/^(?:components|layouts)\//.test(src)) visit(src);
      else if (/^templates\/[\w-]+\/[\w./-]+$/.test(src)) {
        const external = path.join(path.dirname(dir), src.slice('templates/'.length));
        if (!fs.existsSync(external) || !fs.lstatSync(external).isFile()) throw new Error('Missing shared include: ' + src);
        shared.add(src);
      } else throw new Error('Unsupported include: ' + src);
    }
    visiting.delete(file);
    visited.add(file);
  }
  visit('newsletter.html');
  return [...shared];
}

export function checkTemplate(repoRoot, before, files, name, origin) {
  const schema = JSON.parse(files.get('newsletter.schema.json'));
  if (schema.properties?.template?.const !== name || schema['x-nfl-template-origin'] !== origin) {
    throw new Error('Template identity and origin must stay unchanged');
  }
  for (const file of ['section-styles.json','template.manifest.json']) {
    if (!files.has(file)) continue;
    const value = JSON.parse(files.get(file));
    if (!value || Array.isArray(value) || typeof value !== 'object') throw new Error('Expected object: ' + file);
    if (file === 'template.manifest.json' && value.template !== name) throw new Error('Manifest template mismatch');
  }
  const sharedIncludes = verifyIncludes(before.dir, files, name);
  const starter = generateSkeleton(schema, { templateName: name, allSectionFields: true, itemsPerSection: 1 });
  assertStarterCompleteness(starter, schema);
  validateStarter(starter, schema);
  const lock = getLatestMobileTypographyLock(repoRoot, name).entry
    || (origin && getLatestMobileTypographyLock(repoRoot, origin).entry);
  if (lock) verifyMobileTypographySource(name, files.get('layouts/main.html'), JSON.parse(files.get('section-styles.json')), lock);
  return { starterValidated: true, sharedIncludes, mobileLock: lock?.template ?? null, rendered: false };
}
