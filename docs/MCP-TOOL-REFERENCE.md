# MCP tool reference — `nfl-maizzle-mail` server

Full reference for every tool and resource the `nfl-maizzle-mail` MCP server exposes. Use this as context when prompting an LLM that has the server connected, or when calling the server directly via JSON-RPC.

This doc describes the server at `scripts/mcp-server.mjs` (version 0.4.0). For client setup (Claude Desktop, Claude Code, Codex), see [MCP-SETUP.md](MCP-SETUP.md). For the underlying workflow, see [PRODUCT.md](PRODUCT.md).

---

## Server identity

- **Name:** `nfl-maizzle-mail`
- **Version:** 0.4.0
- **Transport:** stdio
- **Capabilities:** `tools`, `resources`
- **Repo root:** auto-resolved from `import.meta.url` (cwd-independent)
- **Requires:** `ANTHROPIC_API_KEY` in repo `.env` for `decompile_email`

---

## Tools

16 tools total. All paths in arguments are resolved relative to the repo root (where `scripts/mcp-server.mjs` lives) unless absolute.

### `decompile_email`

Decompile a source HTML email into a complete Maizzle template + Markdown skeleton. Discovers component types using an LLM (open vocabulary — invents type names that fit *this* email rather than coercing into a fixed taxonomy). Long-running (1-5 minutes); emits `notifications/progress` updates when the client supplies a `progressToken`.

**Input schema:**

| Param | Required | Type | Description |
|---|---|---|---|
| `html_path` | yes | string | Source HTML file path (relative or absolute) |
| `name` | no | string | Template name to use under `templates/<name>/`. Defaults to the input filename stem. |
| `model` | no | string | Override classifier model (e.g. `claude-sonnet-4-6`). Defaults to `DECOMPILER_MODEL` in `.env`. |
| `from_cache` | no | boolean | If true, re-emit from a prior `generated/<name>-classifier-output.json` instead of calling the API. Default `false`. |

**Returns:** JSON envelope with `templateName`, `model`, `usage`, `sectionCount`, `componentTypes[]` (each with `type`, `displayName`, `sections[]`, `slots[]`, `confidence`), `assignments[]`, `artifacts{}` (paths to every emitted file), and `nextSteps[]`.

**Example call:**

```json
{
  "name": "decompile_email",
  "arguments": {
    "html_path": "emails-to-templatize/the-atlantic.html",
    "model": "claude-sonnet-4-6"
  }
}
```

**Example return (abbreviated):**

```json
{
  "templateName": "the-atlantic",
  "model": "claude-sonnet-4-6",
  "usage": { "input_tokens": 33629, "output_tokens": 19342 },
  "sectionCount": 11,
  "componentTypes": [
    { "type": "masthead_logo", "displayName": "Masthead Logo",
      "sections": [0], "slots": ["logo_src", "logo_alt"], "confidence": 0.95 },
    { "type": "feature_story", "displayName": "Feature Story Section",
      "sections": [4, 5, 7], "slots": ["heading_html", "image_block_html", "body_html"], "confidence": 0.85 }
  ],
  "artifacts": {
    "templateDir": "templates/the-atlantic",
    "newsletter": "templates/the-atlantic/newsletter.html",
    "sourceSkeleton": "content/the-atlantic-source.md",
    "report": "generated/the-atlantic-decompilation-report.json"
  }
}
```

**Common errors:**

| Error | Meaning | Fix |
|---|---|---|
| `ANTHROPIC_API_KEY not set` | Key missing from `.env` | Add it; restart the server |
| `from_cache requested but no cache at ...` | No prior classifier output | Run without `from_cache` first to populate the cache |
| `Classifier failed: terminated` | Model issue (Sonnet 4.0 specifically) | Set `DECOMPILER_MODEL=claude-opus-4-7` or pass `model: "claude-sonnet-4-6"` |

---

### `list_templates`

Call without arguments. Check `hasSchema` before authoring. The palette comes from the canonical schema when present. An empty palette can indicate a template that uses root fields. Templates without a canonical schema return a null capability. Their style or classifier metadata is for inspection only. Check `hasSectionStyles`, `hasAuthoringGuide` and the publication modes separately.

### `get_template_schema`

Return the JSON Schema describing the data shape a newsletter Markdown file must follow for the given template. Use to validate before building or to feed authoring context to an LLM.

**Input schema:**

| Param | Required | Type |
|---|---|---|
| `name` | yes | string (template name) |

**Returns:** JSON Schema (Draft-07) for the template. Sections array uses `oneOf` over each discovered component type with required `type` const and per-slot field definitions.

**Common errors:**

| Error | Meaning |
|---|---|
| `template "X" not found` | No directory at `templates/X/`. Check `list_templates`. |
| `schema not found for template "X"` | Template exists but has no `newsletter.schema.json` (hand-built templates often don't) |

---

### `get_template_authoring_guide`

Pass `name` for the maintained AUTHORING.md or the same generated guide as the resource. A missing canonical schema produces a migration notice.

### `get_template_authoring_contract`

Pass `name` to inspect editable fields, required fields, email style schemas and the names of each section's style controls. Add `section_type` to see the projected section schema, nested style definitions and matching template defaults. Use the guide for precedence, renderer behavior and locked mobile typography. A schema can accept arbitrary CSS keys that the component ignores.

### Template source tools

Use `read_template_source` with `name` to list the active source files and get a SHA-256 fingerprint. Add `file` to read one of those files. The fingerprint covers the whole editable template. Shared dependencies have their own source.

Use `duplicate_template` with `name` and a new lowercase, hyphenated `new_name`. The copy keeps local layouts and components, CSS, canonical schema, manifest, style presets, guides and starter files. It binds includes to its own directory. Archived captures, legacy schemas, sample issues, reports, binary assets and scripts stay behind. The schema's `x-nfl-template-origin` preserves the original renderer family and inherited mobile typography checks. The copy has its own identity in the output manifests.

Use `edit_template` with `name` and ordered `edits`. Each `find` must match exactly once. Omit `find` to add a component, layout, stylesheet, authoring guide, style file or manifest. Supply all related edits in one request, including schema and authoring updates for a changed data field.

```json
{
  "name": "edit_template",
  "arguments": {
    "name": "solar-copy",
    "edits": [
      {
        "file": "components/Header.html",
        "find": ">View online</a>",
        "replace": ">Read online</a>"
      }
    ]
  }
}
```

Both operations preview by default. Review `changedFiles`, `sharedIncludes`, `renderer` and `mobileLock`. To save, repeat the request with `save: true` and `expected_sha256` equal to the preview's `sourceSha256`. Read the template again after a conflict. Existing destinations are protected.

Checks cover include references, template identity, the generated starter and applicable mobile typography rules. Run the canonical build with a representative draft to verify the rendered result. The source tools do not send mail or change the approval ledger.

### `create_newsletter_markdown`

Pass `name` and optionally an ordered `sections` array and `edits`. The result includes the Markdown, its SHA-256 and the section count. The generator uses the template's current schema and example values. Replace placeholders and verify destinations before building. Use `save: true` with `output_md_path` to create a new file in an existing directory. Existing files are protected.

### `read_newsletter_markdown`

Pass `content_md_path` to get the source and its `sha256`. For managed issues use the Backoffice Markdown master. Keep a single authoritative draft.

### `edit_newsletter_markdown`

Pass `content_md_path` and ordered `edits`. Paths are arrays of field names and zero-based indexes. Use `set` for a field and `insert` for a new list entry. Supply `value` for both. Set an absent enclosing style object first. Use `remove` for an existing path. For `copy` and `move`, supply the source in `from` and the destination list index in `path`. For example, moving the first of three sections to the end uses index 2 after removal.

Preview a Dense Discovery theme and link change on a single-column section.

```json
{
  "content_md_path": "content/issue.md",
  "edits": [
    {"op": "set", "path": ["themeColors", "linkAccent"], "value": "#ff9933"},
    {"op": "set", "path": ["sections", 0, "linkStyles", "color"], "value": "#333333"}
  ]
}
```

The preview returns the proposed Markdown. To apply it, repeat the operations with `save: true` and `expected_sha256` from the original read. A changed source fails the check. YAML formatting may normalize. Review comments and line wrapping in the preview. The Markdown body stays intact. Supply a new `output_md_path` to copy a draft, with optional edits. An unedited copy preserves the source bytes. Copying does not duplicate template code or change issue identifiers.

### `validate_newsletter_markdown`

Pass `content_md_path` and an optional matching `template`. The check uses the renderer's canonical schema. Success returns the stage, source fingerprint and compatibility warnings. Failures set MCP `isError` and return `success: false` with errors. Schema validation allows compact registry references such as `jobRef`. Run the canonical build to expand references and check images, links and rendered output.

### `build_newsletter`

Run the canonical newsletter build pipeline against a content Markdown file. **This is the canonical path** — do not bypass with raw `maizzle build`, since the canonical pipeline adds link tracking, mobile font hardening, schema validation, image URL checks, and section-style preprocessing.

**Input schema:**

| Param | Required | Type | Description |
|---|---|---|---|
| `content_md_path` | yes | string | Path to the newsletter Markdown |
| `campaign_name` | no | string | Output filename label → `build_production/<campaign>.html` |
| `template` | no | string | Template override |

**Returns:** Build pipeline stdout (typically a multi-stage progress log ending in `✅ Newsletter Built Successfully!`).

**Side effects:**

- Writes `build_production/<campaign>.html`
- Writes `build_production/<campaign>.link-tracking-manifest.json` (every link with metadata for downstream tracking)
- Updates `data/newsletter.json` as a transient artifact

**Common errors:**

| Error | Meaning |
|---|---|
| Schema validation failure | Markdown shape doesn't match the template's schema. Run `validate_newsletter_markdown` first to see details. |
| Image URL validation failure | One or more image URLs in the markdown 404 or aren't reachable. The pipeline lists them. |
| Build error in Maizzle | Usually a template HTML issue. The error message includes a posthtml stack trace pointing at the offending element. |

---

### `add_section`

Pass `content_md_path`, `type`, and `item_values` containing the other section fields. Optional `position` accepts `start`, `end` (default), or the zero-based index after which to insert. An optional `template` must match the source. This existing tool writes by default. Pass `save: false` for a preview and supply `expected_sha256` to detect stale reads. Invalid positions, undeclared fields and schema errors stop the write.

### `build_campaign_email`

Pass `content_md_path` for a campaign declaring its template and campaign publication mode. Optional inputs are `template`, `campaign_name` and `output_dir`. The build returns paths for the HTML and link and content manifests.

### `build_correspondence`

Pass `subject` and `bodyMarkdown` or `bodyHtml` as structured inputs. Inspect the tool schema for theme, sender, signature and shared item options. It returns rendered content without dispatching email.

## Resources

The server registers resources for every template installed under `templates/`. URIs follow a consistent scheme so an LLM client can cache them as static context.

### URI scheme

```
nfl-maizzle-mail://template/<name>/<kind>
```

`<kind>` is one of:

| Kind | MIME | What you get |
|---|---|---|
| `authoring-guide` | `text/markdown` | `AUTHORING.md` if present; otherwise the synthesized fallback (same as `get_template_authoring_guide`) |
| `section-styles` | `application/json` | `templates/<name>/section-styles.json` |
| `schema` | `application/json` | `templates/<name>/newsletter.schema.json` |
| `decompilation-report` | `application/json` | `generated/<name>-decompilation-report.json` (only present for decompiler-generated templates) |

### Listing

`resources/list` returns every available resource across all installed templates.

### Reading

`resources/read` with the URI returns `{ contents: [{ uri, mimeType, text }] }`. The text body is the raw file content (or the synthesized fallback for `authoring-guide`).

### When to use resources vs tools

- **Resources** are for static, cacheable context the LLM should have always-available. Best for the authoring guide and schema, which an LLM often references multiple times within a session.
- **Tools** are for actions that change state or query live state. `list_templates` (action: query), `build_newsletter` (action: build), `add_section` (action: mutate).

---

## Progress notifications

For long-running tools (currently only `decompile_email`), the server emits `notifications/progress` with the client-supplied `progressToken`. Example sequence for a `from_cache: true` run:

```
{ progress: 1,   total: 100, message: "segmenting new-yorker-sample.html" }
{ progress: 10,  total: 100, message: "found 8 candidate sections" }
{ progress: 50,  total: 100, message: "reusing cached classifier output" }
{ progress: 90,  total: 100, message: "emitting template artifacts" }
{ progress: 100, total: 100, message: "done — 6 component types" }
```

For a live (non-cached) decompilation, additional `classifier streaming (N chars)` updates appear between 15-80% as the LLM streams its output. The total token count isn't known up-front; the server uses a heuristic of "~40K typical" to interpolate progress between the milestones.

If your client doesn't pass a `progressToken`, no notifications are emitted (no error — they're optional).

---

## Configuration via environment

The MCP server inherits its configuration from `lib/decompiler/config.mjs`, which reads the repo's `.env` with `dotenv` (`override: true`, `quiet: true`). All `DECOMPILER_*` vars apply.

| Env var | Default | Effect |
|---|---|---|
| `ANTHROPIC_API_KEY` | (unset) | **Required** for `decompile_email` |
| `DECOMPILER_MODEL` | `claude-opus-4-7` | Classifier model |
| `DECOMPILER_MAX_TOKENS` | 64000 | Max output tokens for classifier |
| `DECOMPILER_MAX_SECTION_HTML_CHARS` | 6000 | Per-section HTML cap sent to classifier |
| `DECOMPILER_TEMPLATES_DIR` | `templates` | Where templates live (relative to repo root) |
| `DECOMPILER_CONTENT_DIR` | `content` | Where newsletter Markdown lives |
| `DECOMPILER_REPORT_DIR` | `generated` | Where reports + caches go |

Legacy `DECOMPOSER_*` env vars are still honored as a transitional fallback for `.env` files predating the rename.

---

## Smoke testing the server outside an LLM client

A bare JSON-RPC handshake + tool call, for confirming the server is alive:

```bash
cat <<'EOF' | node scripts/mcp-server.mjs
{"jsonrpc":"2.0","id":1,"method":"initialize","params":{"protocolVersion":"2024-11-05","capabilities":{},"clientInfo":{"name":"smoke","version":"0"}}}
{"jsonrpc":"2.0","method":"notifications/initialized"}
{"jsonrpc":"2.0","id":2,"method":"tools/list"}
{"jsonrpc":"2.0","id":3,"method":"tools/call","params":{"name":"list_templates","arguments":{}}}
{"jsonrpc":"2.0","id":4,"method":"resources/list"}
EOF
```

Expected: stderr shows `[nfl-maizzle-mail MCP] ready. repo_root=..., tools=16`, then four JSON-RPC responses on stdout.

---

## See also

- [docs/MCP-SETUP.md](MCP-SETUP.md) — wiring the server into Claude Desktop / Claude Code / Codex
- [docs/PRODUCT.md](PRODUCT.md) — three-phase product vision the tools serve
- [docs/AUTHORING-A-NEWSLETTER.md](AUTHORING-A-NEWSLETTER.md) — what to do AFTER `decompile_email` succeeds
- [docs/TROUBLESHOOTING.md](TROUBLESHOOTING.md) — known gotchas
- [docs/decompiler-current-state.md](decompiler-current-state.md) — implementation reference (segmenter, harvester, classifier, emitter)
