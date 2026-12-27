import test from 'node:test';
import assert from 'node:assert/strict';
import Ajv from 'ajv';
import addFormats from 'ajv-formats';
import { JSDOM } from 'jsdom';
import os from 'node:os';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, mkdtempSync, readFileSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { parse, stringify } from 'yaml';
import { resolveSectionBackgroundStyle } from '../../lib/newsletter-core/section-background.mjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const REPO_ROOT = path.resolve(__dirname, '..', '..');
const BUILD_SCRIPT = path.join(REPO_ROOT, 'scripts', 'build-newsletter.mjs');

function documentedImageExample(type) {
  const guide = readFileSync(path.join(REPO_ROOT, 'templates/near-future-lab-daily-headlines/AUTHORING.md'), 'utf8');
  const entry = guide.split('### `' + type + '`\n')[1]?.split('\n### ')[0];
  const example = entry?.match(/\*\*Linked image with a caption, dividers, and gradient\*\*\n\n```yaml\n([\s\S]*?)\n```/);
  assert.ok(example, `Missing the styled ${type} example in AUTHORING.md`);
  const { sections } = parse(example[1]);
  assert.equal(sections[0].type, type);
  return stringify(sections).trimEnd().split('\n').map(line => `  ${line}`);
}

test('Daily Headlines accepts W31-style gradient values in backgroundColor', () => {
  const gradient = 'radial-gradient(circle at 14% 18%, rgba(255, 116, 216, 0.18) 0, rgba(255, 116, 216, 0) 28%), linear-gradient(135deg, #edf6ff 0%, #fff3fb 100%)';
  const resolved = resolveSectionBackgroundStyle({ backgroundColor: gradient });

  assert.equal(resolved.backgroundColor, null);
  assert.equal(resolved.backgroundGradient, gradient);
  assert.equal(resolved.inlineStyle, `background-image:${gradient};`);
});

test('Daily Headlines sections render a solid fallback and optional gradient without wrappers', () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), 'daily-headlines-section-background-'));
  const buildRoot = path.join(tempRoot, 'mail');
  const issuePath = path.join(tempRoot, 'issue.md');
  const outputDir = path.join(tempRoot, 'output');

  mkdirSync(buildRoot);
  cpSync(path.join(REPO_ROOT, 'data'), path.join(buildRoot, 'data'), { recursive: true });
  cpSync(path.join(REPO_ROOT, 'lib'), path.join(buildRoot, 'lib'), { recursive: true });
  cpSync(path.join(REPO_ROOT, 'scripts'), path.join(buildRoot, 'scripts'), { recursive: true });
  cpSync(path.join(REPO_ROOT, 'templates'), path.join(buildRoot, 'templates'), { recursive: true });
  cpSync(path.join(REPO_ROOT, 'config.cjs'), path.join(buildRoot, 'config.cjs'));
  cpSync(path.join(REPO_ROOT, 'config.production.cjs'), path.join(buildRoot, 'config.production.cjs'));
  symlinkSync(path.join(REPO_ROOT, 'node_modules'), path.join(buildRoot, 'node_modules'));
  symlinkSync(path.resolve(REPO_ROOT, '..', 'nfl-editorial'), path.join(tempRoot, 'nfl-editorial'));

  writeFileSync(issuePath, [
    '---',
    'template: near-future-lab-daily-headlines',
    'title: Section Background Test',
    'preheader: Rendered description for a Daily Headlines issue.',
    'ogImage: https://images.example.test/daily-headlines-card.png',
    'ogImageAltText: Daily Headlines test card.',
    'sections:',
    '  - type: section_article_group',
    '    section_label: Field Notes',
    '    containerStyles:',
    "      backgroundColor: '#eff4ed'",
    "      backgroundGradient: 'linear-gradient(135deg, #eff4ed 0%, #d7e7f3 100%)'",
    '    articles:',
    '      - headline: Background treatment remains on the existing section table',
    '  - type: ad-block',
    '    title: Divider sits outside the colored surface',
    '    containerStyles:',
    "      backgroundColor: '#eff4ed'",
    '    items:',
    '      - adId: walmart-futures-job-01',
    '  - type: ad-block',
    '    title: Default ad remains uncolored',
    '    show_top_rule: false',
    '    items:',
    '      - adId: walmart-futures-job-01',
    '  - type: calendar_event',
    '    title: Default calendar inset',
    "    startsAt: '2026-11-13T12:00:00-08:00'",
    '    description: Bring a side project or a question to discuss.',
    '    calendarLabel: Add to Google Calendar',
    '    calendarLink:',
    '      href: https://calendar.google.com/calendar/render?action=TEMPLATE&text=Fixture',
    '      label: Fixture calendar link',
    '      category: events',
    '      intent: attend-event',
    '    eventLabel: RSVP on Luma',
    '    url:',
    '      href: https://luma.com/nearfuturelaboratory',
    '      label: Fixture event link',
    '      category: events',
    '      intent: attend-event',
    '    containerStyles:',
    "      backgroundColor: '#ffffff'",
    '  - type: calendar_event',
    '    title: Custom calendar inset',
    "    startsAt: '2026-11-13T12:00:00-08:00'",
    '    containerStyles:',
    "      contentPadding: '0 24px'",
    '  - type: share_this',
    '    online_url: https://example.com/newsletter/issue',
    '  - type: share_this',
    '    statement: Share this later.',
    '    email_href: "mailto:?subject=Custom"',
    // Exercise both heading spellings and each combination of image dividers.
    ...[
      ['title: Studio', 'show_top_rule: true'],
      ['section_label: Park', 'show_bottom_rule: true'],
      ['title: Lake', 'section_label: River'],
      ['show_top_rule: true', 'show_bottom_rule: true'],
    ]
      .flatMap((fields, index) => [
        '  - type: aesthetically-pleasing',
        ...fields.map(field => '    ' + field),
        '    items:',
        '      - image:',
        '          src: https://images.example.test/photo-' + index + '.jpg',
        '          alt: Studio photograph',
      ]),
    // Render the actual guide examples for both names and compare their HTML.
    ...['image', 'aesthetically-pleasing'].flatMap(documentedImageExample),
    '  - type: email_footer',
    '    address: Near Future Laboratory',
    'footer:',
    '  footerCta:',
    '    enabled: true',
    '---',
    '',
  ].join('\n'), 'utf8');

  try {
    execFileSync(process.execPath, [
      BUILD_SCRIPT,
      issuePath,
      'daily-headlines-section-background',
      `--repo-root=${buildRoot}`,
      `--output-dir=${outputDir}`,
      '--preview',
      '--no-open',
    ], { encoding: 'utf8', cwd: tempRoot });

    const html = readFileSync(path.join(outputDir, 'daily-headlines-section-background.html'), 'utf8');
    assert.match(html, /<title>Section Background Test<\/title>/);
    assert.match(html, /<meta name="description" content="Rendered description for a Daily Headlines issue\."/);
    assert.match(html, /<meta property="og:image" content="https:\/\/images\.example\.test\/daily-headlines-card\.png"/);
    assert.match(html, /<meta property="og:image:alt" content="Daily Headlines test card\."/);
    assert.match(html, /<meta name="twitter:card" content="summary_large_image"/);
    assert.match(html, /<meta name="twitter:image" content="https:\/\/images\.example\.test\/daily-headlines-card\.png"/);
    assert.match(html, /background-color:\s*#eff4ed/);
    assert.match(html, /background-image:\s*linear-gradient\(135deg,\s*#eff4ed 0%,\s*#d7e7f3 100%\)/);
    assert.match(html, /<table[^>]*style="[^"]*background-color:\s*#eff4ed[^"]*background-image:[^"]*"[^>]*>\s*<tbody>\s*<tr><td height="30"/);
    assert.match(html, /padding:12px 0 13px 0;padding-left:0;padding-right:0;border-top:9px solid #000/);
    assert.match(html, /<table[^>]*style="width:100%"[^>]*>\s*<tbody>\s*<tr><td height="10"[^>]*>\s*<\/td><\/tr>\s*<tr><td style="border-top:1px solid #dcdcdc">\s*<\/td><\/tr><\/tbody><\/table>\s*<table[^>]*style="[^"]*background-color:#eff4ed[^"]*"[^>]*>\s*<tbody>\s*<tr><td style="padding-top:15px">\s*<\/td><\/tr>/);
    assert.match(html, /border-bottom:1px solid #dcdcdc">\s*<\/td><\/tr><\/tbody><\/table>\s*<table[^>]*style="width:100%"[^>]*>\s*<tbody>\s*<tr><td height="15">\s*<\/td><\/tr>/);
    assert.match(html, /<table[^>]*style="width:100%"[^>]*>\s*<tbody>\s*<tr><td style="padding-top:15px">\s*<\/td><\/tr>\s*<tr><td style="padding:0 0 10px;">[^<]*<h2[^>]*>Default ad remains uncolored<\/h2>/);
    assert.doesNotMatch(html, /background-color:#f5f4f0/);
    const { document } = new JSDOM(html).window;
    const photos = document.querySelectorAll('[data-section="aesthetically-pleasing"]');
    assert.deepEqual(Array.from(photos, photo =>
      Array.from(photo.querySelectorAll('h2'), heading => heading.textContent.trim())
    ), [['Studio'], ['Park'], ['Lake'], [], ['Studio Notes'], ['Studio Notes']]);
    assert.deepEqual(Array.from(photos, (photo) => {
      const rows = [...photo.tBodies[0].rows];
      return [rows[0].cells[0].style.borderTopWidth === '1px', rows.at(-1).cells[0].style.borderBottomWidth === '1px'];
    }), [[true, false], [false, true], [false, false], [true, true], [true, true], [true, true]]);
    assert.equal(photos[4].outerHTML, photos[5].outerHTML);
    assert.equal(photos[4].querySelector('img').alt, 'A drafting table beside an open studio window.');
    assert.equal(photos[4].querySelector('.image-caption').textContent.trim(), 'The studio in the afternoon.');
    assert.equal(photos[4].querySelector('img').closest('a').href, 'https://example.com/studio');
    assert.match(photos[4].getAttribute('style'), /linear-gradient\(135deg/);


    // Keep both callouts on the same content edges as the surrounding rules.
    for (const slot of ['share_this', 'footer_cta']) {
      const callout = document.querySelector(`table[data-content-slot="${slot}"]`);
      assert.ok(callout, slot);
      const rows = [...callout.tBodies[0].rows];
      assert.equal(rows.length, 2, slot);
      for (const row of rows) {
        assert.equal(row.cells[0].style.paddingLeft, '0px', slot);
        assert.equal(row.cells[0].style.paddingRight, '0px', slot);
      }
    }

    const [linkedShare, unlinkedShare] = document.querySelectorAll('table[data-content-slot="share_this"]');
    const [forward, online] = linkedShare.querySelectorAll('td[data-callout-actions] a');
    const buttons = [forward, online, ...document.querySelectorAll('[data-content-slot="footer_cta"] td[data-callout-actions] a')];
    assert.equal(buttons.length, 4);
    for (const button of buttons) {
      assert.equal(button.style.width, '212px');
      assert.equal(button.style.boxSizing, 'border-box');
      assert.equal(button.style.padding, '10px 14px');
      assert.equal(button.style.textTransform, 'uppercase');
    }
    assert.equal(forward.textContent.trim(), 'Forward by email');
    assert.match(new URL(forward.href).searchParams.get('body'), /https:\/\/example\.com\/newsletter\/issue$/);
    assert.equal(online.href, 'https://example.com/newsletter/issue');
    assert.equal(unlinkedShare.querySelector('.share-cta-copy').textContent.trim(), 'Share this later.');
    assert.equal(unlinkedShare.querySelectorAll('td[data-callout-actions] a').length, 0);
    assert.equal(unlinkedShare.tBodies[0].rows.length, 1);

    const cards = [...document.querySelectorAll('table[data-section="calendar_event"]')];
    assert.equal(cards.length, 2);
    for (const [index, pixels] of [16, 24].entries()) {
      const header = cards[index].querySelector('h2').closest('td');
      const date = cards[index].querySelector('.calendar-event-date');
      const details = cards[index].querySelector('.calendar-event-details');
      assert.equal(date.nextElementSibling, details);
      const body = date.closest('table').parentElement;
      for (const cell of [header, body]) {
        assert.equal(cell.style.paddingLeft, `${pixels}px`);
        assert.equal(cell.style.paddingRight, `${pixels}px`);
      }
    }

    const actions = [...cards[0].querySelectorAll('.calendar-event-details > a')];
    const renderedActions = actions.map(link => [link.textContent.replace(/\s+/g, ' ').trim(), new URL(link.href).hostname]);
    assert.deepEqual(renderedActions, [
      ['Add to Google Calendar', 'calendar.google.com'],
      ['RSVP on Luma', 'luma.com'],
    ]);
    const fallbackAction = cards[1].querySelector('.calendar-event-details > a');
    assert.match(fallbackAction.getAttribute('href'), /(?:^|\/)calendar\/\d{4}\/[^/]+\.ics$/);

    // The date and details must both stack in the compiled phone-width stylesheet.
    const phoneRules = [...document.styleSheets]
      .flatMap(stylesheet => [...stylesheet.cssRules])
      .filter(rule => /max-width:\s*599px/.test(rule.media?.mediaText ?? ''))
      .flatMap(rule => [...rule.cssRules]);
    for (const selector of ['.calendar-event-date', '.calendar-event-details']) {
      const rule = phoneRules.find(candidate => candidate.selectorText?.split(',').map(part => part.trim()).includes(selector));
      assert.ok(rule, `No phone-width layout rule for ${selector}`);
      assert.equal(rule.style.getPropertyValue('display'), 'block');
      assert.equal(rule.style.getPropertyPriority('display'), 'important');
      assert.equal(rule.style.getPropertyValue('width'), '100%');
    }
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});

test('Daily Headlines schema requires a solid fallback for gradients', () => {
  const schema = JSON.parse(readFileSync(
    path.join(REPO_ROOT, 'templates/near-future-lab-daily-headlines/newsletter.schema.json'),
    'utf8',
  ));
  const ajv = new Ajv({ strict: false });
  addFormats(ajv);
  const validate = ajv.compile(schema);
  const valid = validate({
    template: 'near-future-lab-daily-headlines',
    sections: [{
      type: 'section_article_group',
      containerStyles: {
        backgroundGradient: 'linear-gradient(135deg, #eff4ed 0%, #d7e7f3 100%)',
      },
      section_label: 'Field Notes',
      articles: [{ headline: 'Fallback required' }],
    }],
  });

  assert.equal(valid, false);
  assert.ok(validate.errors?.some(error => error.keyword === 'required' && error.params.missingProperty === 'backgroundColor'));
});

test('Daily Headlines article groups support distinct card surfaces and typography', () => {
  const tempRoot = mkdtempSync(path.join(os.tmpdir(), 'daily-headlines-article-styles-'));
  const buildRoot = path.join(tempRoot, 'mail');
  const issuePath = path.join(tempRoot, 'issue.md');
  const outputDir = path.join(tempRoot, 'output');

  mkdirSync(buildRoot);
  cpSync(path.join(REPO_ROOT, 'data'), path.join(buildRoot, 'data'), { recursive: true });
  cpSync(path.join(REPO_ROOT, 'lib'), path.join(buildRoot, 'lib'), { recursive: true });
  cpSync(path.join(REPO_ROOT, 'scripts'), path.join(buildRoot, 'scripts'), { recursive: true });
  cpSync(path.join(REPO_ROOT, 'templates'), path.join(buildRoot, 'templates'), { recursive: true });
  cpSync(path.join(REPO_ROOT, 'config.cjs'), path.join(buildRoot, 'config.cjs'));
  cpSync(path.join(REPO_ROOT, 'config.production.cjs'), path.join(buildRoot, 'config.production.cjs'));
  symlinkSync(path.join(REPO_ROOT, 'node_modules'), path.join(buildRoot, 'node_modules'));
  symlinkSync(path.resolve(REPO_ROOT, '..', 'nfl-editorial'), path.join(tempRoot, 'nfl-editorial'));

  writeFileSync(issuePath, [
    '---',
    'template: near-future-lab-daily-headlines',
    'title: Article Styles Test',
    'preheader: Distinct article card styles.',
    'ogImage: https://images.example.test/article-styles.png',
    'ogImageAltText: Article styles test card.',
    'sections:',
    '  - type: section_article_group',
    '    section_label: Tomorrow\'s Jobs Today',
    '    containerStyles:',
    "      backgroundColor: '#7fe8d0'",
    '      contentPadding: 0 16px',
    '    articleContainerStyles:',
    "      backgroundColor: '#dff7f3'",
    '      padding: 24px 28px',
    '    articleContentStyles:',
    '      fontFamily: "\'Share Tech Mono\', \'Courier New\', Courier, monospace"',
    "      color: '#111111'",
    '      fontSize: 16px',
    '      lineHeight: "1.35"',
    '    articles:',
    '      - headline: Principal, Applied Speculation',
    '        kicker: OpenAI',
    '        lede: A founding individual contributor role.',
    '        articleContainerStyles:',
    "          backgroundColor: '#e8fff9'",
    '---',
    '',
  ].join('\n'), 'utf8');

  try {
    execFileSync(process.execPath, [
      BUILD_SCRIPT,
      issuePath,
      'daily-headlines-article-styles',
      `--repo-root=${buildRoot}`,
      `--output-dir=${outputDir}`,
      '--preview',
      '--no-open',
    ], { encoding: 'utf8', cwd: tempRoot });

    const html = readFileSync(path.join(outputDir, 'daily-headlines-article-styles.html'), 'utf8');
    assert.match(html, /background-color:#7fe8d0/);
    assert.match(html, /padding-left:16px;padding-right:16px/);
    assert.match(html, /background-color:#e8fff9!important;padding:24px 28px!important/);
    assert.match(html, /<h3 class="article-title"[^>]*font-family:Share Tech Mono,Courier New,Courier,monospace!important/);
    const { document } = new JSDOM(html).window;
    const lede = document.querySelector('h3.article-title').nextElementSibling;
    assert.equal(lede.tagName, 'DIV');
    assert.equal(lede.style.color, 'rgb(17, 17, 17)');
    assert.equal(lede.style.fontFamily, 'Share Tech Mono, Courier New, Courier, monospace');
  } finally {
    rmSync(tempRoot, { recursive: true, force: true });
  }
});
