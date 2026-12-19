import { pixelLength, shortTakeBodyDefaults, shortTakeDimensions } from '../../lib/newsletter-core/short-take-typography.mjs';

// A generated Short Take starts with one registry ID. Expose optional sizing
// fields to editors without fixing template defaults in every new issue.
export function shortTakeSourceSectionSchema() {
  const typography = Object.fromEntries(Object.entries(shortTakeDimensions).map(([key, [label, example]]) => [
    key, {
      type: 'string', pattern: pixelLength.source,
      description: `${label} for this Short Take only. Omit to keep the template default.`,
      ...(Object.hasOwn(shortTakeBodyDefaults, key) ? { default: shortTakeBodyDefaults[key] } : {}),
      examples: [example], 'x-nfl-starter-omit': true,
    },
  ]));
  return {
    type: 'object',
    description: 'Registry-backed Short Take with the canonical Geist Bold SHORT TAKES brand rail; lockup.brandRail: false omits the complete rail. Footer CTAs link to the record destination when one is present.',
    required: ['type', 'items'],
    properties: {
      type: { const: 'short-take' },
      items: {
        type: 'array', minItems: 1, maxItems: 1,
        items: {
          type: 'object', required: ['shortTakeId'],
          properties: { shortTakeId: { type: 'string', minLength: 1, pattern: '\\S' }, ...typography },
          additionalProperties: false,
        },
      },
    },
    additionalProperties: false,
  };
}
