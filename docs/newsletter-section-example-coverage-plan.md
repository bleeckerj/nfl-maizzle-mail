# Plan for complete newsletter section examples

Give every template in `nfl-maizzle-mail` a complete authoring reference. An author should be able to open either the template README or its authoring guide, find the exact section name, and copy an example that fits the issue.

## Scope

- Cover all 23 installed templates, including legacy, sample, and factory templates. The current authoring contract exposes 125 named variants, including aliases. That sets a floor of 375 distinct examples before the audit of untyped and structured templates.
- Cover fixed sections, untyped blocks, and structured payloads under their actual authoring names and paths. Eight templates expose no named variants through the current schema reader. Inspect their actual component inputs and distinguish those inputs from deprecated sample data.
- Update or create `README.md` and `AUTHORING.md` for each template. Both files show the complete section catalog and examples directly. Preserve existing explanations, walkthroughs, and valid samples outside the catalog.
- Cover nested block types and template-level settings that control sections, including styles, backgrounds, links, media, and registry references. Describe where each field belongs and whether the author, build, or renderer supplies it.

### Inventory at planning time

| Installed template | Named variants currently discovered |
| --- | ---: |
| `adjacency-product-review` | Fixed layout |
| `adjacency-recruiting` | 3 |
| `atlantic-complete` | 1 |
| `brain-dead-template` | 8 |
| `coda-email` | Fixed layout |
| `dense-discovery` | 30 |
| `gdm-special-projects` | 2 |
| `microdrop-faithful` | 18 |
| `near-future-lab-daily-headlines` | 17 |
| `new-yorker` | Fixed layout |
| `new-yorker-sample` | 7 |
| `nfl-mid-week` | 12 |
| `nfl-strategic-signals` | 5 |
| `palm-report-v2` | Fixed layout |
| `popup-jobs-mail` | Structured payload |
| `sentiers-claude-test` | Fixed layout |
| `sentiers-factory-test` | 2 |
| `sentiers-v3` | 2 |
| `solar` | 8 |
| `standard-correspondence` | 1, plus structured correspondence fields |
| `the-atlantic` | 9 |
| `wirecutter` | Fixed layout |
| `wirecutter-v2` | Fixed layout |

## What each section entry includes

1. **Purpose and placement.** Say what the section displays, where to put it, and when to use it. Give aliases their own entries and explain any legacy behavior.
2. **Full field reference.** Show exact YAML paths, required and optional fields, types, defaults, allowed values, nested items, conditions, and dependencies. Include supported legacy fields and mark build-supplied fields as such. Link the canonical JSON Schema for each template.
3. **At least three copyable examples.** Show a minimal entry, a typical editorial use, and a richer variant with supported options such as a background, gradient, padding, typography, media, caption, tracked link, or divider. Use additional examples when the field reference includes mutually exclusive forms or optional features that need their own demonstration.
4. **Guidelines.** Explain the effect of omitting an option, placement and layout constraints, and dependencies such as an ad ID or a job reference. Label placeholder media and URLs. Use the actual structured payload format where a template uses one.

The examples collectively exercise every authorable field and supported branch. An annotated example can show several compatible options together. Use separate valid examples for alternatives that cannot coexist. A field with no rendered effect gets a documented compatibility or build-only status after inspection.

## Implementation

| Step | Work and evidence |
| --- | --- |
| 1. Verify the inventory | Reconcile installed template directories with the canonical schemas, shared definitions, authoring projection, renderer dispatch, and fixed payload paths. List every accepted name, alias, authored field, and conditional branch by template. Investigate schema and renderer disagreements before writing examples. |
| 2. Establish the reference format | Use Daily Headlines first to prove the layout and validation approach. Keep one maintained example catalog per template and put its complete rendered Markdown in both guides. Give every section a navigable heading and keep the checked-in guides readable on their own. |
| 3. Fill the full catalog | Work through the entire inventory. For each section, write the field reference and at least three useful variants. Add examples wherever three cannot cover the supported options. Retain exact field names, use established registry fixtures, and preserve the current workflow for each template. |
| 4. Verify schema and rendering | Extract examples from both guides. Wrap fragments in valid template context and validate against the canonical schema. Check section discovery, three distinct examples per type, optional field and branch coverage, and agreement between both guides. Build using the canonical newsletter or correspondence entry point. Compare rendered output to the documented behavior for each section and meaningful option across the fixture set. Group compatible examples into builds and isolate mutually exclusive cases. |
| 5. Enforce and report coverage | Extend `npm run test:newsletter-contracts` so a new or renamed template, section, or authorable field exposes missing coverage. Run the contract and render checks. Report per-template section and example counts, including the structured templates, and link both guides. Resolve every coverage gap before marking the work complete. |

Daily Headlines illustrates the coverage test. It must independently find `image` and `aesthetically-pleasing` in both guides and require three usable examples for each. It must also verify the documented effect of a caption, divider, or background in the compiled email.

## Completion checks

- There are 46 template guides across the 23 installed templates. Each contains its own complete reference and examples.
- Every inventory entry has three or more distinct valid examples in each guide. Every authorable field is demonstrated at least once, with conditional and optional behavior identified beside the example.
- Each example passes schema validation in its documented context. Rendering checks cover the actual section output and the options the examples claim to demonstrate.
- The coverage test derives its inventory from the repository and catches drift between the schema and guides. The handoff records the final counts and verification results.

## Repository references

- [Newsletter template operating process](newsletter-template-operating-process.md)
- [Schema validation](schema-validation/README.md)
- [Daily Headlines README](../templates/near-future-lab-daily-headlines/README.md#section-examples)
- [Daily Headlines authoring guide](../templates/near-future-lab-daily-headlines/AUTHORING.md#section-examples)
