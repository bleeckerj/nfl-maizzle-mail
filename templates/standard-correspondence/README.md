# Standard Correspondence Template

`standard-correspondence` is for one-off HTML email correspondence generated with the Maizzle toolchain. The builder leaves unsubscribe links under the author's control and generates correspondence without a view-online link, public archive URL, or link-tracking manifest.

The body renders as general correspondence first. An optional shared-items block can appear below the signature with either two or four link items.
The default type stack is `Courier New, Courier, monospace`, applied to the email's
text and table cells. Explicit `theme.fontFamily` overrides remain supported.

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`ad-block`](#ad-block)
- [`Message and appearance`](#message-and-appearance)

### `ad-block`

Insert a standalone ad from Editorial inventory. Supply an existing `adId`; the build supplies the artwork, destination, and available copy.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"ad-block"` | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].adId` | Required | string | Pattern `\S`. |

**Example 1**

```yaml
sections:
  - type: ad-block
    items:
      - adId: the-manual-pb-interstitial-01
```

**Example 2**

```yaml
sections:
  - type: ad-block
    items:
      - adId: interstitial-john-deere-rtx8080
```

**Example 3**

```yaml
sections:
  - type: ad-block
    items:
      - adId: walmart-futures-job-01
```

### Message and appearance

Supply these top-level values in a structured source. In a Markdown file, use the text after the frontmatter for the body, or set `bodyHtml` explicitly. In JSON use `bodyMarkdown` or `bodyHtml`. For a shared-item grid, supply two or four items. The builder turns these inputs into `correspondence` in the canonical schema, including `signatureHtml`, `sharedItemRows`, `descriptionHtml`, and `sourcePath`.

**YAML location** `Correspondence source`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `subject` | Required | string | Length 1–unlimited. |
| `preheader` | Optional | string | — |
| `bodyHtml` | Optional | string | Email body HTML. Markdown bullet and numbered lists are normalized to a numbered register with literal zero-padded labels, table-cell gutters, and list/listitem accessibility roles. Ordered Markdown preserves its starting number. Explicit bodyHtml remains author-controlled. Plain-text export preserves paragraph breaks, list labels, decoded text, and link destinations. Length 1–unlimited. |
| `footerNote` | Optional | string | Explicitly authored footer HTML rendered from inline Markdown. An exact [unsubscribe] link destination is preserved for send-time replacement. Default `""`. |
| `footerLinks` | Optional | array | — |
| `footerLinks[]` | Array item | object | — |
| `footerLinks[].href` | Required | string | An http(s), mailto, or tel link, or the exact [unsubscribe] send-time placeholder. Length 1–unlimited. |
| `footerLinks[].label` | Required | string | Length 1–unlimited. |
| `footerLinks[].icon` | Optional | object or null | — |
| `footerLinks[].icon.src` | Required | string | Length 1–unlimited. |
| `footerLinks[].icon.alt` | Required | string | — |
| `from` | Optional | object | — |
| `from.name` | Optional | string | — |
| `from.role` | Optional | string | — |
| `from.organization` | Optional | string | — |
| `from.email` | Optional | string | — |
| `showSubject` | Optional | boolean | — |
| `showFromHeader` | Optional | boolean | — |
| `bodyMarkdown` | Optional | string | — |
| `signature` | Optional | see alternatives / string / object | — |
| `signature.name` | Optional | string | — |
| `signature.lines` | Optional | array | — |
| `signature.lines[]` | Array item | string | — |
| `signature.role` | Optional | string | — |
| `signature.organization` | Optional | string | — |
| `signature.email` | Optional | string | Format `email`. |
| `sharedItems` | Optional | see alternatives / array / object | Items 2–2. Items 4–4. |
| `sharedItems[]` | Array item | object | — |
| `sharedItems[].title` | Required | string | Length 1–unlimited. |
| `sharedItems[].href` | Required | string | An http(s), mailto, or tel link, or the exact [unsubscribe] send-time placeholder. Length 1–unlimited. |
| `sharedItems[].label` | Optional | string | — |
| `sharedItems[].image` | Optional | object or null | — |
| `sharedItems[].image.src` | Required | string | Length 1–unlimited. |
| `sharedItems[].image.alt` | Required | string | — |
| `sharedItems[].description` | Optional | string | — |
| `sharedItems.heading` | Optional | string | — |
| `sharedItems.items` | Required | array | Items 2–2. Items 4–4. |
| `sharedItems.items[]` | Array item | object | — |
| `sharedItems.items[].title` | Required | string | Length 1–unlimited. |
| `sharedItems.items[].href` | Required | string | An http(s), mailto, or tel link, or the exact [unsubscribe] send-time placeholder. Length 1–unlimited. |
| `sharedItems.items[].label` | Optional | string | — |
| `sharedItems.items[].image` | Optional | object or null | — |
| `sharedItems.items[].image.src` | Required | string | Length 1–unlimited. |
| `sharedItems.items[].image.alt` | Required | string | — |
| `sharedItems.items[].description` | Optional | string | — |
| `sharedItemsHeading` | Optional | string | — |
| `theme` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `theme.backgroundColor` | Optional | string | — |
| `theme.surfaceColor` | Optional | string | — |
| `theme.textColor` | Optional | string | — |
| `theme.mutedTextColor` | Optional | string | — |
| `theme.linkColor` | Optional | string | — |
| `theme.borderColor` | Optional | string | — |
| `theme.accentColor` | Optional | string | — |
| `theme.fontFamily` | Optional | string | Font stack applied to correspondence text and table cells, including register labels. Explicit theme overrides are preserved. Default `"Courier New, Courier, monospace"`. |
| `theme.serifFontFamily` | Optional | string | Legacy theme field retained for compatibility; the standard correspondence template uses fontFamily throughout. Default `"Courier New, Courier, monospace"`. |

**Example 1**

```yaml
subject: Field review notes
bodyMarkdown: Here are the notes from the field review.
```

**Example 2 with background color, typography**

```yaml
subject: Field review notes
preheader: Short preview text that appears in email clients
bodyHtml: <p>Example Body content.</p>
footerNote: <a href="[unsubscribe]" class="correspondence-link">Unsubscribe</a>
footerLinks:
  - href: https://nearfuturelaboratory.com
    label: Read the field notes
    icon:
      src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      alt: Image description for accessibility
from:
  name: Example Name
  role: Example Role
  organization: Example Organization
  email: mailto:?subject=Newsletter&body=Check%20this%20out
showSubject: false
showFromHeader: false
bodyMarkdown: Here are the notes from the field review.
signature:
  name: Field Notes
  lines:
    - Field Notes
  role: Field Notes
  organization: Field Notes
  email: editor@example.com
sharedItems:
  heading: Field Notes
  items:
    - title: Field Notes
      href: https://nearfuturelaboratory.com
      label: Read the field notes
      image:
        src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
        alt: Image description for accessibility
      description: Here are the notes from the field review.
    - title: Field Notes
      href: https://nearfuturelaboratory.com
      label: Read the field notes
      image:
        src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
        alt: Image description for accessibility
      description: Here are the notes from the field review.
sharedItemsHeading: Field Notes
theme:
  backgroundColor: "#ffffff"
  surfaceColor: "#ffffff"
  textColor: "#111111"
  mutedTextColor: "#666666"
  linkColor: "#111111"
  borderColor: "#d1d5db"
  accentColor: "#4faaaa"
  fontFamily: Courier New, Courier, monospace
  serifFontFamily: Courier New, Courier, monospace
```

**Example 3**

```yaml
subject: Field review notes
bodyHtml: <p>Example Body content.</p>
bodyMarkdown: Here are the notes from the field review.
preheader: Short preview text that appears in email clients
footerNote: <a href="[unsubscribe]" class="correspondence-link">Unsubscribe</a>
footerLinks:
  - href: https://nearfuturelaboratory.com
    label: Read the field notes
    icon:
      src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      alt: Image description for accessibility
from:
  name: Example Name
  role: Example Role
  organization: Example Organization
  email: mailto:?subject=Newsletter&body=Check%20this%20out
showSubject: false
showFromHeader: false
signature:
  name: Field Notes
  lines:
    - Field Notes
  role: Field Notes
  organization: Field Notes
  email: editor@example.com
sharedItems:
  - title: Field Notes
    href: https://nearfuturelaboratory.com
    label: Read the field notes
    image:
      src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      alt: Image description for accessibility
    description: Here are the notes from the field review.
  - title: Field Notes
    href: https://nearfuturelaboratory.com
    label: Read the field notes
    image:
      src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      alt: Image description for accessibility
    description: Here are the notes from the field review.
```

**Example 4**

```yaml
bodyMarkdown: Here are the notes from the field review.
showSubject: true
```

**Example 5**

```yaml
bodyMarkdown: Here are the notes from the field review.
showFromHeader: true
```

**Example 6**

```yaml
bodyMarkdown: Here are the notes from the field review.
signature: Field Notes
```

<!-- section-reference:end -->

## Build

```bash
npm run build:correspondence -- examples/correspondence/sample.md
```

Local working drafts can live in the ignored `correspondence/` directory:

```bash
npm run build:correspondence -- correspondence/client-note.md client-note
```

Output is written to `build_correspondence/<output-name>.html`.
The build command opens the generated HTML preview by default. Add `--no-open` for scripted runs.

## Send Test

```bash
npm run build:correspondence -- correspondence/client-note.md client-note --send-test
```

The `--send-test` flag validates links and sends the rendered HTML through the shared SES test sender. It uses `SES_FROM`, `SES_TO`, optional `SES_SUBJECT`, and optional `AWS_REGION`.

## Author-Owned Fields

- `subject` - email subject and HTML title.
- `preheader` - hidden inbox preview text.
- `from` - optional preview header metadata, shown only when `showFromHeader: true`.
- `signature` - optional signature name plus `lines` rendered after the Markdown body. The name is not bolded; `lines` may contain Markdown links and render after a visible pause.
- `sharedItems` - optional `{ heading, items }` block rendered below the signature as a grid. The item count must be either two or four. Items may include `image: { src, alt }`, `imageUrl`, or `imageSrc`.
- `sections` - optional list of `ad-block` sections. Include one `adId` per item. Ads appear above the footer in the order listed, with live endorsement text when the Editorial inventory supplies it.
- `footerNote` - optional explicitly authored personal note; empty by default. Do not add generic reply instructions.
- `footerLinks` - optional personal links, each `{ href, label, icon?: { src, alt } }`. Icons use a compact, left-aligned 24px row, adapted from Dense Discovery. The personal footer contains no icon-provider credit or divider.

This template is for **personal one-on-one correspondence, not mass newsletters**.
Never add an unsubscribe link, subscription CTA, mailing-list boilerplate, or
archive/view-online controls to its footer or authoring examples. Signature links
stay clickable but use the text color without underlines; body links retain their
underlines. Individual email clients may restyle detected contact links.
- Markdown body - the correspondence content.

The Markdown converter supports paragraphs, `#` through `###` headings, unordered and ordered lists, blockquotes, horizontal rules, links, bold, italic, and inline code.

## Numbered register lists

Markdown bullet and ordered lists use the reading-list treatment introduced in
`nfl-backoffice` commit `7ae54141d` (`src/styles/numbered-register.css`): blue
`01`, `02`, `03` labels, compact 8px top / 8px bottom row spacing, and a 50px number
gutter that becomes 36px below 600px. Labels are 14px on desktop and 12px on
mobile. Text stays at 16px; wrapping aligns with the text column.

The email renderer emits literal numbers in table cells with `list` / `listitem`
roles. It does not depend on CSS counters, absolute positioning, or generated
pseudo-element content. Ordered Markdown preserves its starting number and then
increments sequentially; each bullet list starts at `01`. Existing Markdown
support is limited to flat lists with one source line per item.

Explicit `bodyHtml` remains author-controlled and is not rewritten into this
register. The legacy `serifFontFamily` theme field remains accepted, but this
template uses `fontFamily` throughout. Inline code retains its monospace face.

Review the saved gallery with `npm run gallery:build -- --template=standard-correspondence`
and `npm run gallery`.

## Julian's signature

The signature is source-configurable through `signature.name` and
`signature.lines`; it is not hard-coded in the template. Use this exact signature
for Julian's correspondence (also saved in `examples/correspondence/sample.md`):

```yaml
signature:
  name: "Julian Bleecker, BSEE, MSEng, Ph.D."
  lines:
    - "[https://nearfuturelaboratory.com](https://nearfuturelaboratory.com)"
    - "[https://shop.nearfuturelaboratory.com](https://shop.nearfuturelaboratory.com)"
    - "[https://julianbleecker.com](https://julianbleecker.com)"
    - "[https://omata.com](https://omata.com)"
```

Keep the credential spelling, URL labels, and line order intact. Do not substitute
a generic mailbox for this sign-off.
