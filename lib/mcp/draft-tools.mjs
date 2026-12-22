// MCP adapters for local newsletter drafts. Preview by default and keep
// the template generator, YAML editor and canonical validator independent.
import fs from 'node:fs';
import Ajv from 'ajv';
import { assertStarterCompleteness, generateSkeleton, validateStarter } from '../../scripts/generate-skeleton-from-schema.mjs';
import { reportAuthoringCompatibility } from '../newsletter-core/authoring-diagnostics.mjs';
import { describeTemplate, readContract } from './authoring.mjs';
import { fingerprint, markdownPath, parseSource, revise, saveMarkdown, validateSource } from './markdown.mjs';

const validator = new Ajv({ allErrors: true });
const string = { type: 'string', minLength: 1 };
const pathParts = { type: 'array', minItems: 1, items: { anyOf: [string, { type: 'integer', minimum: 0 }] } };
const edits = {
  type: 'array', minItems: 1,
  items: {
    type: 'object', additionalProperties: false, required: ['op', 'path'],
    properties: {
      op: { enum: ['set', 'insert', 'remove', 'move', 'copy'] },
      path: pathParts, from: pathParts, value: {},
    },
  },
};
const save = { type: 'boolean', default: false };
const expected_sha256 = { type: 'string', pattern: '^[a-f0-9]{64}$' };

function tool(name, description, properties, required, run) {
  // The low-level MCP server advertises input schemas but dispatches raw
  // arguments. Reject typos before a write-through tool can touch a file.
  const inputSchema = { type: 'object', additionalProperties: false, properties, required };
  const validate = validator.compile(inputSchema);
  return {
    definition: { name, description, inputSchema },
    handler: async args => {
      try {
        if (!validate(args)) throw new Error(validator.errorsText(validate.errors));
        const result = run(args);
        return { content: [{ type: 'text', text: JSON.stringify(result, null, 2) }] };
      } catch (error) {
        return { isError: true, content: [{ type: 'text', text: JSON.stringify({
          success: false, errors: [error.message], warnings: [],
        }) }] };
      }
    },
  };
}

// Validation covers authored data. Registry hydration, links and rendered
// layout still require a build. Return a machine-readable failure on errors.
export function validateNewsletterMarkdown({ repoRoot }) {
  return tool('validate_newsletter_markdown',
    'Validate Markdown with the canonical build schema. Does not render, resolve references or check destinations.',
    { content_md_path: string, template: string }, ['content_md_path'], args => {
      const source = fs.readFileSync(markdownPath(repoRoot, args.content_md_path), 'utf8');
      const result = validateSource(repoRoot, source, args.template);
      const warnings = [];
      reportAuthoringCompatibility(parseSource(source, args.template).data, result.template, {
        repoRoot, logger: { log: message => warnings.push(message) },
      });
      return { success: true, stage: 'schema', ...result, errors: [], warnings };
    });
}

function loadDraft(repoRoot, args) {
  const file = markdownPath(repoRoot, args.content_md_path);
  const source = fs.readFileSync(file, 'utf8');
  const sha256 = fingerprint(source);
  if (args.expected_sha256 !== undefined && args.expected_sha256 !== sha256) throw new Error('Source changed. Read the draft again.');
  const { data, name } = parseSource(source, args.template);
  readContract(repoRoot, name);
  return { file, source, sha256, data, name };
}

function editDraft(repoRoot, args, draft, operations) {
  if (args.save === true && !args.expected_sha256) throw new Error('Saving requires expected_sha256 from read_newsletter_markdown');
  const markdown = revise(repoRoot, draft.source, operations, args.template);
  const result = validateSource(repoRoot, markdown, args.template);
  const file = args.output_md_path === undefined ? draft.file : markdownPath(repoRoot, args.output_md_path);
  if (args.save === true) {
    saveMarkdown(file, markdown, args.output_md_path === undefined ? draft.source : undefined);
  }
  return { success: true, file, saved: args.save === true, sourceSha256: draft.sha256, ...result, markdown };
}

export function draftTools({ repoRoot }) {
  return [
    tool('get_template_authoring_contract',
      'List editable fields, email and section style schemas and separate template defaults. Supply section_type for nested fields.',
      { name: string, section_type: string }, ['name'], args => describeTemplate(repoRoot, args.name, args.section_type)),
    tool('create_newsletter_markdown',
      'Generate a validated starter with placeholders. Optional sections in order, edits, and exclusive save to a new .md path. Preview by default.',
      { name: string, sections: { type: 'array', items: string }, edits, save, output_md_path: string }, ['name'], args => {
        const { validationSchema } = readContract(repoRoot, args.name);
        const starter = generateSkeleton(validationSchema, {
          templateName: args.name, sections: args.sections, itemsPerSection: 1, allSectionFields: true,
        });
        assertStarterCompleteness(starter, validationSchema);
        validateStarter(starter, validationSchema);
        const markdown = args.edits ? revise(repoRoot, starter, args.edits) : starter;
        const result = validateSource(repoRoot, markdown);
        const file = args.output_md_path === undefined ? undefined : markdownPath(repoRoot, args.output_md_path);
        if (args.save === true) {
          if (!file) throw new Error('Supply output_md_path to save a starter');
          saveMarkdown(file, markdown);
        }
        return { success: true, saved: args.save === true, file, ...result, markdown };
      }),
    tool('read_newsletter_markdown',
      'Read a Markdown draft and its SHA-256 for a later edit. Does not build or send.',
      { content_md_path: string }, ['content_md_path'], args => {
        const { source, name, sha256 } = loadDraft(repoRoot, args);
        return { template: name, sha256, markdown: source };
      }),
    tool('edit_newsletter_markdown',
      'Preview ordered YAML edits using paths like ["sections",0,"articles",0,"headline"]. Set a field or insert into a list with value. Copy or move from a path into a list index. Remove by path. Use output_md_path for a new copy. To save, pass save=true and expected_sha256 from the original read.',
      { content_md_path: string, expected_sha256, output_md_path: string, edits, save },
      ['content_md_path'], args => {
        const draft = loadDraft(repoRoot, args);
        if (!args.edits && args.output_md_path) {
          const result = validateSource(repoRoot, draft.source);
          const file = markdownPath(repoRoot, args.output_md_path);
          if (args.save === true) {
            if (!args.expected_sha256) throw new Error('Copy requires expected_sha256');
            saveMarkdown(file, draft.source);
          }
          return { success: true, file, saved: args.save === true, ...result, markdown: draft.source };
        }
        return editDraft(repoRoot, args, draft, args.edits);
      }),
  ];
}

// Keep the original write-through behavior for existing add_section clients.
export function addSection({ repoRoot }) {
  return tool('add_section',
    'Insert a validated section. Writes by default. Set save=false for a preview. Numeric positions insert after the zero-based index.',
    { content_md_path: string, type: string, item_values: { type: 'object' }, template: string,
      position: { anyOf: [{ enum: ['start', 'end'] }, { type: 'integer', minimum: -1 }] },
      expected_sha256, save: { type: 'boolean', default: true } },
    ['content_md_path', 'type', 'item_values'], args => {
      const draft = loadDraft(repoRoot, args);
      const count = draft.data.sections?.length ?? 0;
      const position = args.position ?? 'end';
      const index = position === 'end' ? count : position === 'start' ? 0 : position + 1;
      if (!Number.isInteger(index) || index < 0 || index > count) throw new Error('Invalid section position');
      if (!args.type || !args.item_values || Object.hasOwn(args.item_values, 'type')) throw new Error('Supply type separately from item_values');
      const value = { type: args.type, ...args.item_values };
      const edit = draft.data.sections ? { op: 'insert', path: ['sections', index], value }
        : { op: 'set', path: ['sections'], value: [value] };
      const result = editDraft(repoRoot, {
        template: args.template, save: args.save ?? true, expected_sha256: draft.sha256,
      }, draft, [edit]);
      return { ...result, sectionType: args.type, insertedAtIndex: index, totalSections: count + 1, warnings: [] };
    });
}
