// Join the installed schema to its checked-in authoring examples. Examples
// must validate in a complete issue, including templates with required
// neighboring sections or a fixed root payload.
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import path from 'node:path';
import { isDeepStrictEqual } from 'node:util';
import matter from 'gray-matter';
import { generateSkeleton } from '../generate-skeleton-from-schema.mjs';
import { resolveTemplateContract } from '../../lib/newsletter-core/authoring-contract.mjs';
import { normalizeCorrespondenceEmailData } from '../../lib/correspondence-email/index.mjs';
import { exampleFactory, focusExtraExamples, sampleString, selectExamples, validators } from './example-values.mjs';
import { fieldReference, examplePaths, hasExamplePath } from './schema-fields.mjs';
import { describeEntry, rendererFields, rootGroups, popupJobFields, popupSections } from './section-details.mjs';

export const guides = ['README.md', 'AUTHORING.md'];
export const startMarker = '<!-- section-reference:start -->';
export const endMarker = '<!-- section-reference:end -->';

export function installedTemplates(root) {
  return readdirSync(path.join(root, 'templates'), { withFileTypes: true })
    .filter(entry => entry.isDirectory() && existsSync(path.join(root, 'templates', entry.name, 'newsletter.html')))
    .map(entry => entry.name).sort();
}

const own = (data, keys) => Object.fromEntries(keys.filter(key => Object.hasOwn(data, key)).map(key => [key, data[key]]));
const objectRule = (properties, required) => ({ type: 'object', properties, required });

function typedSections(template, contract) {
  return contract.sections.map(({ type, schema, authoringSchema }) => {
    const fields = { ...authoringSchema.properties, ...rendererFields(template, type), type: { const: type } };
    const authored = { ...authoringSchema, properties: fields, required: [...new Set(['type', ...(authoringSchema.required || [])])] };
    return {
      id: type, location: 'sections[]', authored,
      reference: { ...schema, properties: { ...schema.properties, ...rendererFields(template, type), type: { const: type } } },
      description: describeEntry(template, type, schema.description),
      select: data => data.sections?.find(section => section.type === type),
      fragment: value => ({ sections: [{ type, ...value }] }),
      embed(base, value) {
        const sections = [...(base.sections || [])];
        const index = sections.findIndex(section => section.type === type);
        if (index >= 0) sections[index] = value;
        else if (template === 'nfl-strategic-signals') sections.splice(1, 0, value);
        else sections.push(value);
        return { ...base, sections };
      },
    };
  });
}

function fixedSections(template, contract, dir) {
  if (template === 'standard-correspondence') return [correspondenceSource(contract.validationSchema)];
  const groups = rootGroups[template] || {};
  const authored = contract.authoringSchema;
  const raw = contract.validationSchema;
  const assigned = new Set(Object.values(groups).flatMap(keys => keys.split(' ')));
  const metadata = Object.keys(authored.properties).filter(key => !assigned.has(key) && !['template', 'sections'].includes(key));
  const nested = metadata.filter(key => authored.properties[key].properties || authored.properties[key].items);
  const legacy = Object.keys(raw.properties).filter(key => !Object.hasOwn(authored.properties, key) && !raw.properties[key].readOnly);
  return [...Object.entries(groups).map(([title, keys]) => [title, keys.split(' ')]), ...nested.map(key => [key, [key]]), ['Issue settings', metadata.filter(key => !nested.includes(key))]]
    .filter(([, keys]) => keys.length)
    .map(([id, keys]) => {
      const editionKeys = id === 'Issue settings' ? [...keys, ...legacy] : keys;
      const required = (raw.required || []).filter(key => keys.includes(key));
      const authoredFields = own(authored.properties, keys);
      const referenceFields = own(raw.properties, editionKeys);
      if (id === 'Job mail payload') {
        const rendererKeys = readdirSync(path.join(dir, 'components', 'renderers')).filter(file => file.endsWith('.html')).map(file => path.basename(file, '.html'));
        const properties = { ...authoredFields.jobPopupMail.properties, ...popupJobFields(rendererKeys) };
        authoredFields.jobPopupMail = { ...authoredFields.jobPopupMail, properties };
        referenceFields.jobPopupMail = authoredFields.jobPopupMail;
      }
      return {
        id, location: 'Frontmatter', authored: objectRule(authoredFields, required),
        reference: objectRule(referenceFields, required),
        description: id === 'Issue settings'
          ? 'Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.'
          : `Configure ${id.toLowerCase()} in the top-level fields shown below. The template supplies its position in the email.`,
        select: data => own(data, keys), fragment: value => value,
        embed(base, value) {
          const remaining = Object.fromEntries(Object.entries(base).filter(([key]) => !keys.includes(key)));
          return { ...remaining, ...value };
        },
      };
    });
}

function correspondenceSource(schema) {
  const message = schema.properties.correspondence.properties;
  const string = { type: 'string' };
  const text = { type: 'string', examples: ['Here are the notes from the field review.'] };
  const shared = message.sharedItems.items;
  const item = objectRule({ ...own(shared.properties, ['title', 'href', 'label', 'image']), description: text }, ['title', 'href']);
  const items = { type: 'array', items: item, oneOf: [{ minItems: 2, maxItems: 2 }, { minItems: 4, maxItems: 4 }] };
  const rules = objectRule({
    ...own(message, ['subject', 'preheader', 'bodyHtml', 'footerNote', 'footerLinks', 'from', 'showSubject', 'showFromHeader']),
    bodyMarkdown: text,
    signature: { oneOf: [string, objectRule({ name: string, lines: { type: 'array', items: string }, role: string, organization: string, email: { type: 'string', format: 'email' } }, [])] },
    sharedItems: { oneOf: [items, objectRule({ heading: string, items }, ['items'])] },
    sharedItemsHeading: string,
    theme: { ...message.theme, required: [] },
  }, ['subject']);
  rules.anyOf = [{ required: ['bodyHtml'] }, { required: ['bodyMarkdown'] }];
  return {
    id: 'Message and appearance', location: 'Correspondence source', authored: rules, reference: rules,
    seed: { subject: 'Field review notes', bodyMarkdown: 'Here are the notes from the field review.' },
    description: 'Supply these top-level values in a structured source. In a Markdown file, use the text after the frontmatter for the body, or set `bodyHtml` explicitly. In JSON use `bodyMarkdown` or `bodyHtml`. For a shared-item grid, supply two or four items. The builder turns these inputs into `correspondence` in the canonical schema, including `signatureHtml`, `sharedItemRows`, `descriptionHtml`, and `sourcePath`.',
    select: data => data.correspondence ? undefined : own(data, Object.keys(rules.properties)),
    fragment: value => value,
    embed: (_issue, value) => normalizeCorrespondenceEmailData(value),
  };
}

function popupEntries(contract) {
  const examples = popupSections.map(section => [section.kind, section]);
  return examples.map(([kind, seed]) => {
    const type = value => Array.isArray(value) ? { type: 'array', items: { type: 'string' } } : { type: 'string' };
    const properties = Object.fromEntries(Object.entries(seed).map(([key, value]) => [key, key === 'kind' ? { const: kind } : type(value)]));
    const rule = objectRule({ ...properties, backgroundColor: { type: 'string', examples: ['#e6f1ff'] } }, Object.keys(properties));
    return {
      id: `Popup job section (${kind})`, location: 'jobPopupMail.sections[]', authored: rule, reference: rule,
      description: kind === 'html' ? 'Use this block for paragraphs in the job posting.' : 'Use this block for responsibilities, benefits, or qualifications in a list.',
      seed, select: data => data.jobPopupMail?.sections?.find(section => section?.kind === kind),
      fragment: value => ({ jobPopupMail: { sections: [value] } }),
      embed: (base, value) => ({ ...base, jobPopupMail: { ...base.jobPopupMail, sections: [value] } }),
    };
  });
}

export function readInventory(root, template) {
  const dir = path.join(root, 'templates', template);
  const schema = JSON.parse(readFileSync(path.join(dir, 'newsletter.schema.json'), 'utf8'));
  const contract = resolveTemplateContract(schema);
  return {
    dir, schema,
    entries: [...typedSections(template, contract), ...fixedSections(template, contract, dir), ...(template === 'popup-jobs-mail' ? popupEntries(contract) : [])],
  };
}

function imageExamples(type) {
  const image = { src: 'https://example.com/studio.jpg', alt: 'A drafting table beside an open studio window.' };
  return [
    { type, items: [{ image }] },
    { type, title: "Today's Office", items: [{ image: { ...image, caption: 'The studio in the afternoon.' } }] },
    {
      type, section_label: 'Studio Notes', description: 'Work tables and tools from the field trial.',
      show_top_rule: true, show_bottom_rule: true,
      containerStyles: { backgroundColor: '#ffffff', backgroundGradient: 'linear-gradient(135deg, #ffffff 0%, #e6f1ff 100%)', contentPadding: '16px' },
      items: [{
        image: { ...image, caption: 'The studio in the afternoon.' }, title: 'The drafting table',
        description: 'The first assembly drawings are on the table.',
        link: { href: 'https://example.com/studio', label: 'Studio photographs', category: 'editorial' }, readMoreText: 'See the studio',
      }],
    },
  ];
}

function curatedExamples(template, entry) {
  if (template === 'near-future-lab-daily-headlines' && ['image', 'aesthetically-pleasing'].includes(entry.id)) return imageExamples(entry.id);
  if (entry.id === 'visual_dingbat') {
    const location = { src: 'https://example.com/wrench.png', alt: 'A line drawing of an adjustable wrench.' };
    return [
      { type: entry.id, image_src: location.src, image_alt: location.alt },
      { type: entry.id, image: { ...location, caption: 'An adjustable wrench from the field kit.' } },
      { type: entry.id, image_src: location.src, image_alt: location.alt, image_caption: 'From the field kit.',
        containerStyles: { backgroundColor: '#ffffff', backgroundGradient: 'linear-gradient(135deg, #ffffff 0%, #e6f1ff 100%)' } },
    ];
  }
  if (entry.id === 'ad-block') return ['the-manual-pb-interstitial-01', 'interstitial-john-deere-rtx8080', 'walmart-futures-job-01']
    .map(adId => ({ type: 'ad-block', items: [{ adId }] }));
  if (template === 'popup-jobs-mail' && entry.id === 'Job mail payload') {
    const job = { company: 'Example Research', title: 'Field Researcher', targetUrl: 'https://example.com/jobs/field-researcher', brand: { theme: {}, masthead: { mode: 'image', imageUrl: 'https://example.com/company-mark.png' } } };
    return ['appleish', 'atlassian', 'comfyui'].map(rendererKey => ({ jobPopupMail: { ...job, rendererKey, sections: popupSections } }));
  }
  return entry.seed ? [entry.seed] : [];
}

function contextualExamples(template, entry, schema, candidates) {
  // A fixed slot can appear in several issue types. Show the surrounding
  // issue settings without copying unrelated sections into every example.
  if (!candidates.length) return [];
  const key = Object.hasOwn(schema.properties, 'title') ? 'title' : 'subject';
  const signalSettings = [
    { webPublicationStatus: 'draft' },
    { webPublicationStatus: 'published', publicationMode: 'public-issue' },
    { webPublicationStatus: 'draft', publicationMode: 'campaign' },
  ];
  return ['Field Notes', 'Dispatch', 'Weekly Review'].map((title, index) => ({
    ...entry.fragment(candidates[index % candidates.length]),
    [key]: title, ...(template === 'nfl-strategic-signals' ? signalSettings[index] : {}),
  }));
}

function usableExample(value, key = '') {
  if (Array.isArray(value)) return value.map(item => usableExample(item, key));
  if (value && typeof value === 'object') {
    const result = Object.fromEntries(Object.entries(value).map(([name, child]) => [name, usableExample(child, name)]));
    if (result.shortTakeId && ['4x5', '1x1'].includes(result.imagePreset)) result.shortTakeId = 'no-steering-wheel-no-horn';
    if (result.shortTakeId && result.imagePreset && !['4x5', '1x1'].includes(result.imagePreset)) {
      result.imagePreset = '4x5';
      result.shortTakeId = 'no-steering-wheel-no-horn';
    }
    return result;
  }
  if (typeof value !== 'string') return value;
  if (key === 'adId' && /example|placeholder/i.test(value)) return 'the-manual-pb-interstitial-01';
  if (key === 'shortTakeId' && /example|placeholder/i.test(value)) return 'handbook-of-homemade-compute';
  if (key === 'jobRef' && /example|placeholder/i.test(value)) return 'fdaa/platform-counter-inference-analyst';
  if (key === 'sourceRef' && !value.includes('/')) return 'features/issue/4/vintage-models-find-new-value';
  if (/^(alt|altText|image_alt|caption|image_caption|title|headline|description|label|subtitle|welcomeTitle|welcomeMessage)$/.test(key)
      && (/^(example |write your text here|newsletter title)/i.test(value) || value.replaceAll(/[^a-z]/gi, '').toLowerCase() === key.replaceAll('_', '').toLowerCase())) {
    return sampleString(key);
  }
  if (/background|surface/i.test(key) && /^#(?:f2f0ea|f7f4e9|f5f4f0|f0eee9)$/i.test(value)) return '#ffffff';
  return value;
}

export function catalog(root, template) {
  const { dir, schema, entries } = readInventory(root, template);
  const checks = validators(schema);
  const options = exampleFactory(schema, checks);
  const base = matter(generateSkeleton(schema, { templateName: template, allSectionFields: true, itemsPerSection: 1 })).data;
  const data = entries.map(entry => {
    const seed = usableExample(entry.seed ?? entry.select(base));
    const prepared = curatedExamples(template, entry);
    const valid = value => {
      try { return checks.whole(entry.embed(base, value)); } catch { return false; }
    };
    const candidates = [seed, ...prepared, ...options(entry.authored, entry.id, seed).map(value => usableExample(value))]
      .filter(value => value !== undefined && valid(value));
    const distinct = candidates.filter((item, index) => candidates.findIndex(other => isDeepStrictEqual(item, other)) === index);
    if (!distinct.length) throw new Error(`${template} / ${entry.id}: no valid example (${JSON.stringify(checks.whole.errors)})`);
    const initial = prepared.filter(valid);
    if (initial.length < 3) {
      const useful = distinct.filter(value => Object.entries(value).some(([key, child]) => key !== 'type' && !/styles|renderFor/i.test(key)
        && child && (typeof child !== 'object' || Object.keys(child).length > 0)));
      const preferred = useful.length ? useful : distinct;
      const concise = preferred.toSorted((a, b) => JSON.stringify(a).length - JSON.stringify(b).length)[0];
      for (const example of [concise, seed, ...preferred]) {
        if (example !== undefined && valid(example) && !initial.some(other => isDeepStrictEqual(example, other))) initial.push(example);
        if (initial.length >= 2) break;
      }
    }
    const selected = focusExtraExamples(selectExamples(distinct, initial), valid);
    const fieldPaths = fieldReference(schema, entry.authored);
    const covered = new Set(selected.flatMap(value => [...examplePaths(value)]));
    const missing = [...fieldPaths.keys()].filter(field => !hasExamplePath(covered, field));
    const contextual = selected.length < 3;
    const examples = contextual
      ? contextualExamples(template, entry, schema, selected)
      : selected.map(entry.fragment);
    return { ...entry, examples, contextual, missing };
  });
  return { dir, schema, data, base, checks };
}
