(# Dense Discovery — Template Notes)

💛 Gratitude

This email template is a tuned up fork within this repo, a Markdown-JSON-Python-Maizzle based production workflow. It's a work-in-progress building on a refactor of the <a href="https://densediscovery.com">Dense Discovery</a> newsletter's look and vibe, created by <a href="https://www.brizk.com">Kai Brach</a>. I have been a paid ‘friend of Dense Discovery’ for, well… I'm not sure how many years now. It's a great newsletter and I would encourage you to subscribe and become a paid member.

## `image` item titles

Standalone `image` sections render each item's `title` as visible bold text. Set
`itemTitlePlacement` on the section to choose the title's position:

- `above-image` — bold, left-aligned title above the image.
- `below-image-centered` — bold, centered title below the image.
- `below-image-before-description` — bold, left-aligned title below the image and immediately before the description.

When the attribute is omitted, `below-image-before-description` is used.
The same attribute is accepted by the legacy `animated-image` section because
both section types use the same rendering branch.

`description` is an HTML fragment rather than plain text. Simple inline markup
such as `<a href="...">links</a>`, `<strong>bold</strong>`, and
`<em>italics</em>` is preserved and styled by the build; wrap paragraph copy in
`<p>` when appropriate.

```yaml
sections:
- type: image
  title: Throwback
  itemTitlePlacement: below-image-before-description
  items:
  - title: Ramen, Los Angeles
    image: https://example.com/ramen.jpg
    description: <p>Ramen with <strong>Chris Woebken</strong> and <em>Sascha Pohflepp</em>. <a href="https://example.com/ramen">View the note.</a></p>
```

## `feature` subtitle styling

Feature item subtitles inherit explicit section text color overrides by default. Use subtitle-specific keys inside `contentStyles` when the subtitle needs its own color or type treatment.

The legacy section type `sponsor` still renders through this same branch for backward compatibility. New issues should use `type: feature` and, when needed, `featureLink` / `featureLabel` for the small heading-side link.

```yaml
sections:
- type: feature
  title: UPCOMING
  featureLink: https://example.com/calendar
  featureLabel: CALENDAR
  contentStyles:
    color: "#f0f0f0"
    subtitleColor: "#f0f0f0"
    subtitleFontSize: "16px"
    subtitleLineHeight: "18px"
    subtitleFontWeight: "400"
  items:
  - title: Denver Premiere of BLKNWS Terms and Conditions
    subtitle: May 29, 2026, at the MCA Denver Holiday Theater
```

## `ad-block` section

`ad-block` renders an email-safe card for each `adId` under `items`, in the order listed.

### Frontmatter shape

```yaml
sections:
- type: ad-block
  title: This Week's Partner
  show_bottom_rule: true
  description: <p>A short note explaining why this ad is relevant to this issue.</p>
  items:
  - adId: fashion-8bit-pants-interstitial
```

Hydrated ad-block links are tagged with link role `advertisement`. The rendering type `ad-block` is never used as a semantic analytics category. To provide a content category for one placement, author item content and the link as:

```yaml
sections:
- type: ad-block
  title: This Week's Partner
  items:
  - adId: fashion-8bit-pants-interstitial
    content:
      id: fashion-8bit-pants-interstitial
      category: speculative-products
    link:
      href: https://example.com/speculative-product
      role: advertisement
```

Use `readMoreLink` with the same `{ href, label, category }` shape when the CTA should use a different destination from the primary ad link.

### How it resolves data

- `adId` is looked up in `../nfl-editorial/src/content/ads.json` during `build-newsletter.mjs`.
- Exactly one item is allowed in an `ad-block` section.
- A linked media-only image without copy, a sponsor, or a link label appears without an automatic “Learn more” footer.
- Set `show_bottom_rule: false` when a template renders a light divider after the ad and this placement should omit it.
- Unknown or missing `adId` fails the build with a clear error.
- Email rendering ignores web-only variants (`mobile`, slot behavior, responsive layout, carousel/video/embed handling).
- Commerce ads with `commerce.presentation: overlay-lockup` render from canonical editorial snapshots by default. Use `adRenderMode: legacy` for the layered email fallback, and reserve `commerce.lockup.snapshotSrc` for emergency manual overrides.

### Rendered hierarchy

- Section title in a separate header block; if omitted, the inventory ad title is promoted into this header
- Optional section description/context
- Optional top disclosure row from `item.label`
- Optional image
- Optional ad title inside the card when the author also supplied a separate section title
- Optional ad copy
- Optional footer with `item.sponsor` and CTA

Commerce overlay lockups use the ad inventory `media.src` as the full-bleed image, `commerce.priceText` as the price, and `commerce.icon.src` as the transparent commerce brand mark.

### Defaults and style tuning

Defaults are defined in `templates/dense-discovery/section-styles.json` under `sectionStyles["ad-block"]`.

- Card surface: `backgroundColor: #f5f4f0`
- Border: `borderWidth`, `borderStyle`, `borderColor`
- Corners: `borderRadius` (default `0px`)
- Wrapper styling: `sectionHeaderBackgroundColor`, `sectionHeaderPadding`, `sectionHeaderBorderRadius`, `sectionHeaderGap`, `sectionDescriptionPadding`, `firstAdItemGap`
- Sponsor label typography: `labelStyles`
- Title typography: `headingStyles`
- Copy typography: `contentStyles`
- CTA typography: `linkStyles`
- Layout spacing: `labelPadding`, `imagePadding`, `titlePadding`, `copyPadding`, `ctaPadding`

Font defaults for this section use:

- `Geist, ui-sans-serif, sans-serif` for label, title, copy, and CTA

### Sample

Use `content/test-ads.md` as the working sample file for `ad-block` validation and visual QA.

## `short-take` section

Dense Discovery and Daily Headlines render a black Short Takes brand bar, the complete registry image, the registry headline and caption as text, and a destination link when available. The same stacked layout and text sizes apply at all widths. Legacy Daily Headlines `snapshotImage` values are accepted for existing sources but are not used in email output.


`short-take` renders one editorial registry card at its exact position in `sections[]`:

```yaml
sections:
- type: short-take
  items:
  - shortTakeId: dhl-autonomous-catapult-delivery-trials
    bodyFontSize: 18px
    bodyLineHeight: 24px
```

The build resolves one `shortTakeId` from `../nfl-editorial/src/content/shortTakes.json` per section. Editorial supplies the image, copy and destination. Set any of `headlineFontSize`, `headlineLineHeight`, `bodyFontSize` and `bodyLineHeight` beside `shortTakeId` for this card. Use positive whole pixels such as `16px`. Leave out a field to keep its template default. The headline defaults to 24px with 30px line height and the body to 16px with 20px line height at every width.

A registry destination appears as a separate tracked link after the caption. Links authored inside the caption remain available. The complete image remains visible within the 640px Dense Discovery column; responsive web `maxWidth` variants do not affect the email layout.

## `speculative-job` section

`speculative-job` uses the standard Dense Discovery section spacing and 21px Ubuntu heading. The authored `containerStyles.backgroundColor` applies to the separate heading and jobs area, preserving the standard 2px white separator between them. The heading has rounded top corners, and the jobs area has rounded bottom corners. The section `border` and `borderRadius` enclose the jobs area only, at the edge of its background. Use `contentPadding` for spacing inside that border. Item `cardStyles` remain available for separate inner cards.

Markdown builds, JSON builds, and normalized exports resolve a bare `jobRef` through the canonical Editorial job and active publication registry. Missing or draft jobs and unavailable published destinations block output. Resolved cards must contain a title and destination; the final HTML and SES test sender reject incomplete job cards. The authoring source remains reference-only.

```yaml
sections:
- type: speculative-job
  title: Tomorrow's Jobs Today
  containerStyles:
    backgroundColor: '#7fe8d0'
    contentPadding: '0 16px'
  items:
  - jobRef: fdaa/platform-deliberation-analyst-lvl-ii
    cardStyles:
      backgroundColor: '#dff7f3'
      padding: '24px 28px'
```

## `food-for-thought` multi-CTA rows

`food-for-thought` items support one primary CTA row plus optional extra CTA rows.

```yaml
sections:
- type: food-for-thought
  title: Food For Thought Section
  items:
  - title: Example item
    readMoreText: Read more →
    readMoreLink: https://example.com/article
    podcast: true
    readMoreLinks:
    - text: Listen to podcast →
      link: https://example.com/podcast
      podcast: true
    - text: View references →
      link: https://example.com/references
```

- `readMoreText` + `readMoreLink` renders first.
- `readMoreLinks` renders one additional row per entry.
- `podcast: true` renders the Photarium podcast icon before the corresponding link.
- Existing content without `readMoreLinks` remains valid.

## `signals-adjacent-now` additional references

`signals-adjacent-now` items support a structured `additionalReferences` list for source links that support the main signal without replacing the primary CTA.

```yaml
sections:
- type: signals-adjacent-now
  title: Signals from an Adjacent Now
  items:
  - title: Example signal
    readMoreText: Read source →
    readMoreLink: https://example.com/source
    additionalReferences:
    - title: Related paper
      href: https://example.com/paper
      label: example signal related paper
      category: futures
      intent: read-related
      description: A supporting source that gives the signal more context.
```

- `title` and `href` are required for each reference.
- `label`, `category`, and `intent` preserve link metadata for analytics.
- `description` renders after the link as short context.

## List item backgrounds

`single-column`, `food-for-thought`, and the legacy `indie-mag-single-column` alias support per-item `containerStyles.backgroundColor` and `containerStyles.padding`. Each omitted, null, or empty value inherits the corresponding section setting; the existing theme background and 20px padding remain the final fallbacks. The section heading retains its section background. Other item style keys are rejected.

```yaml
- type: single-column
  title: Upcoming events
  containerStyles:
    backgroundColor: "#ffffff"
  items:
    - title: First event
      containerStyles:
        backgroundColor: "#e8f4ff"
    - title: Second event
      containerStyles:
        backgroundColor: "#ede8ff"
        padding: "24px"
    - title: Third event
      description: This item inherits the section background and padding.
```

Dark-mode flattening may replace authored backgrounds with the shared dark surface, following the email's existing dark-mode policy.

## `single-column` image precedence

`single-column` supports either:

- `images` for one or more images
- `image` for a single fallback image

When `images` is present, the template renders that array and ignores `image`. Under strict schema validation, do not supply both fields on the same item.

The legacy `indie-mag-single-column` section type remains supported as an alias for older newsletters.

## `inline_cta`

An inline CTA can appear anywhere in `sections`; place it immediately before the footer when it should read as the final editorial block. Use `renderFor: public` or `renderFor: preview` for the public edition only, `renderFor: full` for the full edition only, or omit it / use `both` for both editions. The required `primaryAction` and optional `secondaryAction` use tracked-link objects. `font_family` accepts `mono`, `sans`, or a CSS font stack such as `Arial, Helvetica, sans-serif`. The block has a full border on all four edges; set `border_radius` in pixels for rounded corners (for example, `12`), or omit it for square corners.

`space_top` and `space_bottom` control additional space outside the card. Each accepts a nonnegative pixel number (`16`), a numeric string (`"16"`), or a pixel string (`16px`). Omit either field for its 28px default; use `0` to remove that spacer. Adjacent sections keep their own spacing, which adds to this gap. These controls do not change the card's internal padding.

`border_width` uses the same pixel formats and defaults to 1px; `0` removes the border. `border_radius` also accepts these formats and defaults to zero. Blank lines in `statement: |` produce paragraph breaks; existing block HTML retains its authored structure.

New CTA starters include only content, action, and appearance controls. Legacy `items: [{}]`, `headingStylesInline`, `linkStylesInline`, and generic `containerStyles` / `contentStyles` / `headingStyles` / `linkStyles` are unnecessary for this section. Existing drafts may retain them; the CTA uses `background`, `text_color`, `font_family`, and the named border and button fields.

```yaml
sections:
- type: inline_cta
  renderFor: public
  eyebrow: Public preview
  statement: "You’re reading the public preview. Subscribe for the full issue."
  font_family: sans
  space_top: 16px
  space_bottom: 0
  background: '#f5f4f0'
  text_color: '#333333'
  eyebrow_color: '#555555'
  border_color: '#222222'
  border_radius: 12
  primaryAction:
    label: Subscribe
    url:
      href: https://theadjacency.com/subscribe
      label: issue | inline CTA | subscribe
      category: newsletter
      intent: subscribe
```

For `single-column`, `containerStyles.backgroundColor` sets the section heading background and the default item background. An item's background override affects that item only. `containerStyles.borderRadius` rounds only the heading's top corners and the last item's bottom corners. Every item's top corners stay square, including a section with one item. Its default is `10px`; use `0px` for square corners. Images retain their complete source proportions.
