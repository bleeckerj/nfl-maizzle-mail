// Read JSON Schema without changing it. The reference follows local refs and
// lists fields from alternatives and conditional branches at their YAML paths.
import { mergeSchemaFragments, resolveSchemaRef } from '../../lib/newsletter-core/schema-resolution.mjs';

export function schemaShapes(root, schema) {
  const { allOf, anyOf, oneOf, if: condition, then, else: otherwise, ...base } = resolveSchemaRef(root, schema);
  const common = (allOf || []).reduce((shape, branch) =>
    mergeSchemaFragments(shape, schemaShapes(root, branch)[0]), base);
  const alternatives = anyOf || oneOf;
  const shapes = alternatives
    ? alternatives.flatMap(branch => schemaShapes(root, branch).map(shape => mergeSchemaFragments(common, shape)))
    : [common];
  if (!condition) return shapes;
  return shapes.flatMap(shape => [
    shape,
    ...(then ? schemaShapes(root, then).map(part => mergeSchemaFragments(mergeSchemaFragments(shape, resolveSchemaRef(root, condition)), part)) : []),
    ...(otherwise ? schemaShapes(root, otherwise).map(part => mergeSchemaFragments(shape, part)) : []),
  ]);
}

export function fieldReference(root, schema) {
  const fields = new Map();
  function requiredByAllOf(rule, seen = new Set()) {
    if (rule.$ref && seen.has(rule.$ref)) return [];
    const resolved = resolveSchemaRef(root, rule);
    const refs = rule.$ref ? new Set([...seen, rule.$ref]) : seen;
    return [...(resolved.required || []), ...(resolved.allOf || []).flatMap(branch => requiredByAllOf(branch, refs))];
  }
  function visit(node, path, usage, references, requiredAtPath = []) {
    if (!node || typeof node !== 'object') return;
    if (node.$ref && references.has(node.$ref)) return;
    const seen = node.$ref ? new Set([...references, node.$ref]) : references;
    const rule = resolveSchemaRef(root, node);
    const required = new Set([...requiredAtPath, ...requiredByAllOf(rule)]);
    if (path) {
      const options = fields.get(path) ?? [];
      fields.set(path, [...options, { rule, usage }]);
    }
    for (const [key, child] of Object.entries(rule.properties || {})) {
      const childPath = path ? `${path}.${key}` : key;
      visit(child, childPath, required.has(key) ? 'required' : 'optional', seen);
    }
    if (rule.items) visit(rule.items, `${path}[]`, 'item', seen);
    if (typeof rule.additionalProperties === 'object') visit(rule.additionalProperties, `${path}.*`, 'map value', seen);
    for (const branch of rule.allOf || []) visit(branch, path, 'required together', seen, [...required]);
    const branches = [...(rule.anyOf || []), ...(rule.oneOf || []), rule.then, rule.else];
    for (const branch of branches) visit(branch, path, 'conditional', seen);
  }
  visit(schema, '', 'root', new Set());
  return fields;
}

export function examplePaths(value, path = '', paths = new Set()) {
  if (path) paths.add(path);
  if (Array.isArray(value)) {
    for (const item of value) examplePaths(item, `${path}[]`, paths);
  } else if (value && typeof value === 'object') {
    for (const [key, child] of Object.entries(value)) examplePaths(child, path ? `${path}.${key}` : key, paths);
  }
  return paths;
}

export function hasExamplePath(paths, path) {
  if (!path.includes('*')) return paths.has(path);
  const pattern = path.replace(/[.\[\]]/g, '\\$&').replaceAll('*', '[^.\\[\\]]+');
  return [...paths].some(candidate => new RegExp(`^${pattern}$`).test(candidate));
}
