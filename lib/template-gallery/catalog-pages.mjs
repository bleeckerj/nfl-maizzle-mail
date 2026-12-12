// Turn the catalog's editable Markdown into local HTML. Only files linked by
// those pages are copied as text, so the preview can serve just the docs folder.
import fs from 'node:fs';
import path from 'node:path';
import { JSDOM } from 'jsdom';
import { marked } from 'marked';

export function writeCatalogPage(catalog, filename, markdown) {
  const directory = path.dirname(filename);
  const prefix = directory === catalog ? '' : '../';
  const dom = new JSDOM('<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"></head><body><main></main></body></html>');
  const document = dom.window.document;
  const main = document.querySelector('main');
  main.innerHTML = marked.parse(markdown);
  document.title = main.querySelector('h1').textContent;
  const stylesheet = document.createElement('link');
  stylesheet.rel = 'stylesheet';
  stylesheet.href = prefix + 'catalog.css';
  document.head.append(stylesheet);

  for (const anchor of main.querySelectorAll('a[href]')) {
    const href = anchor.getAttribute('href');
    if (/^(?:[a-z]+:|#)/i.test(href)) continue;
    const target = path.resolve(directory, href);
    if (target.startsWith(catalog + path.sep)) {
      if (path.basename(target) === 'README.md') anchor.setAttribute('href', href.replace(/README\.md$/, 'index.html'));
      continue;
    }
    // Authoring guides, sample inputs, and tests open as read-only text over
    // HTTP. Their original Markdown links still address the editable files.
    const codeRoot = path.resolve(catalog, '../../..');
    const relative = path.relative(codeRoot, fs.realpathSync(target));
    if (relative.startsWith('..') || !/\.(md|mjs|json|html)$/.test(relative)) {
      throw new Error('Unsupported catalog reference: ' + href);
    }
    const copy = path.join(catalog, 'references', relative + '.txt');
    fs.mkdirSync(path.dirname(copy), { recursive: true });
    fs.copyFileSync(target, copy);
    anchor.setAttribute('href', path.relative(directory, copy));
  }
  if (prefix) {
    const navigation = document.createElement('nav');
    navigation.innerHTML = '<a href="../index.html">All newsletter templates</a>';
    main.prepend(navigation);
    // Present the actual email at the reader's width without letting its
    // styles, forms, or scripts affect the surrounding documentation.
    const frame = document.createElement('iframe');
    frame.className = 'email-preview';
    frame.title = document.title + ' rendered email';
    frame.src = 'example.html';
    frame.loading = 'lazy';
    frame.referrerPolicy = 'no-referrer';
    frame.setAttribute('sandbox', '');
    const exampleLink = main.querySelector('a[href="example.html"]');
    exampleLink.closest('p').after(frame);
  }
  fs.writeFileSync(path.join(directory, 'index.html'), dom.serialize() + '\n');
}
