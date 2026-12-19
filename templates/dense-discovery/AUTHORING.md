# dense-discovery campaign authoring

## Header advertisement

For a full-width advertisement above the newsletter logo, supply a catalog ID:

```yaml
header:
  adId: home-depot-data-shed-banner-01
```

The builder loads its image, alt text, and destination from Editorial's ad catalog.
The complete image retains its natural aspect ratio and square corners. A header
ad takes precedence over the ordinary featured image, quote, and artist layout.
`header.ad` contains generated rendering data and does not belong in the draft.

Use `campaign-starter.md` when an email should be rendered for a campaign
handoff rather than published as a regular newsletter issue. Declare
`publicationMode: campaign` and `template: dense-discovery` in the source.

Registry-backed sections reference inventory IDs:

```yaml
sections:
  - type: short-take
    items:
      - shortTakeId: stable-editorial-id
  - type: ad-block
    items:
      - adId: stable-ad-id
```

Maizzle hydrates those IDs from `nfl-editorial`. Campaign builds suppress the
view-online, share, archive, subscribe, and public issue footer block while
retaining the `[unsubscribe]` placeholder.

For an ad placement, `items[].title` sets the small heading above its image:

```yaml
- type: ad-block
  title: "Today's Sponsor"
  items:
    - adId: stable-ad-id
      title: Hello
```

Here `Hello` replaces the inventory label, such as `Advertisement`. The section's
`title` controls the larger heading outside the card. Omit the item title or set it
to `null` to use `items[].label` or the inventory label. Set it to `""` to hide
the heading above the image.

## Editorial images

Use either form for a single image in the intro or on an editorial item that accepts an image. Pick one form per image. The caption is optional, and alt text describes the image for accessibility.

```yaml
image:
  src: https://example.com/chart.jpg
  alt: A line chart with two series
  caption: The two forecasts diverge in 2027.
```

```yaml
image_src: https://example.com/chart.jpg
image_alt: A line chart with two series
image_caption: The two forecasts diverge in 2027.
```

URL-only `image` fields and `images` galleries still work wherever the section supports them.

## Visual dingbat

Use a `visual_dingbat` section to place a centered illustration between newsletter sections. It uses the Daily Headlines layout, at 45% of the available width on desktop and 60% on narrow screens. The image keeps its natural proportions. Supply a hosted image and alt text. The caption is optional.

```yaml
- type: visual_dingbat
  image:
    src: https://example.com/illustration.png
    alt: A pair of interlocking rings
    caption: Figure 1
```

You can also paste a Daily Headlines dingbat that uses `image_src`, `image_alt`, and `image_caption`.

## Jobs dispatch lists

For `adjacency-job-posting`, write each list once under `lists[].items`:

```yaml
lists:
  - id: key-responsibilities
    title: What you'll do
    items:
      - Build **working prototypes** with colleagues.
      - Document the [investigation](https://example.com/investigation).
```

The builder converts inline Markdown to HTML and applies the email styles.
`itemsHtml` is generated during preparation and does not belong in new editable
sources. When `items` is present, it controls the rendered list, including an empty
array; older HTML-only sources remain supported when `items` is absent.

## Email color overrides

The base palette is selected with `colorTheme`, which defaults to `current`.
Override colors for one email with `themeColors` in its frontmatter:

```yaml
themeColors:
  linkAccent: "#0a0a0a"
  header: "#ffffff"
  footer: "#ffffff"
  introAside: "#ffffff"
```

These values override the selected palette for template links and generated CSS.
Omitted keys keep their palette defaults. A section with an explicit
`linkStyles.color` retains its own link color. See [color themes](../../docs/color-themes.md)
for the palette registry and selection rules.

## Dark mode

`darkModePolicy.flatten` defaults to `true`. Set it to `false` to preserve the authored palette and omit the renderer's dark-mode CSS. The direct Maizzle `--no-dark-mode-flatten` flag takes precedence over the frontmatter. Email clients may still apply their own color conversion.

With flattening enabled, the renderer releases inline text, WebKit text-fill and background-color `!important` priorities on its managed surfaces after CSS inlining. Light-mode colors and typography priorities stay intact; the dark palette reaches description wrappers, ordered and unordered lists, and table-cell text.

The intro content and aside panels are managed dark surfaces. When dark mode is active, their authored backgrounds switch to `#1b1f27` with `#f2f4f8` text. Their light-mode backgrounds, padding, and typography stay as authored. Regression tests build white intro and aside panels and require at least 4.5:1 text contrast in both modes.

Dark-mode coverage follows the rendered HTML: all text descendants receive the shared foreground, with separate link and muted-text rules that also cover nested markup. Elements with inline backgrounds or `bgcolor` attributes receive the shared surface; this includes footer share panels, callouts, quotations, classifieds panels, and paywall badges. Authored gradients switch to solid dark surfaces. Editorial image pixels and photographic background-image assets are preserved. Footer brand artwork and social icons receive a white CSS filter in dark mode, scoped to `dm-footer-artwork`; their URLs, dimensions and light-mode appearance remain unchanged. Text-fill overrides follow the active foreground, including button labels.

Canonical Dense Discovery builds check each visible text run against its effective dark background after inlining. A ratio below 4.5:1 blocks saving the output. The check includes inherited backgrounds, translucent paint and WebKit text fill; gradients, image-backed text and element opacity are reported for visual review. This CSS check does not replace email-client rendering or responsive layout inspection.

Production CSS cleanup preserves dark-mode classes and the nested caption/link hooks. The build also rejects footer logos/icons missing their dark treatment. The contrast gate rejects invalid dark selector lists so cleanup cannot silently discard a palette rule.

## Social-card footer

New starters offer `socialCard.footer` as their single card-footer text field. Use `socialCard.footer` for optional card text, `socialCard.footerFont` for its font and `socialCard.footerFontScale` for its size multiplier. The text is separate from the email's top-level `footer`. Empty or null text hides the card footer. Existing `socialCard.footerCopy` sources remain supported. If both text fields are present, `footer` takes precedence, including empty or null values. Preparation resolves this once to the exporter's internal `footerCopy` value without rewriting the source.

```yaml
socialCard:
  footer: Near Future Laboratory
  footerFont: untitled-sans-light
  footerFontScale: 1
```

## List item backgrounds

In `single-column` and `food-for-thought`, each item can set `containerStyles.backgroundColor` and `containerStyles.padding`. Omitted, null, and empty values inherit the corresponding section setting. The section heading keeps its section background. The legacy `indie-mag-single-column` alias supports the same fields.

```yaml
- type: food-for-thought
  title: Food for Thought
  containerStyles:
    backgroundColor: "#ffffff"
  items:
    - title: First item
      containerStyles:
        backgroundColor: "#e8f4ff"
    - title: Second item
      containerStyles:
        backgroundColor: "#ede8ff"
    - title: Third item
      description: This item inherits the section background.
```

The email's existing dark-mode policy still applies to these backgrounds.

For `single-column`, `containerStyles.backgroundColor` sets the section heading background and the default item background. An item's background override affects that item only. `containerStyles.borderRadius` rounds only the heading's top corners and the last item's bottom corners. Every item's top corners stay square, including a section with one item. Its default is `10px`; use `0px` for square corners. Images retain their complete source proportions.

## Redundant tracking URLs

The renderer omits a copied URL in `data-content-id` when the sending platform can derive the identical content ID from the link destination. Authored IDs remain explicit. Labels, categories, roles, section labels, provenance, and the full tracking manifest are preserved. Visible text and clickable links stay unchanged.

## Footer background

Set `footer.containerStyles.backgroundColor` to a solid fallback and optionally set `backgroundGradient` to one or more comma-separated linear or radial CSS gradients. Clients that do not support gradients display the solid color.

## Short Take typography

Set any of `headlineFontSize`, `headlineLineHeight`, `bodyFontSize` and `bodyLineHeight` beside `shortTakeId` for this card. Use positive whole pixels such as `16px`. Leave out a field to keep its template default. The headline defaults to 24px with 30px line height and the body to 18px with 26px line height at every width.

```yaml
- type: short-take
  items:
    - shortTakeId: no-steering-wheel-no-horn
      headlineFontSize: 26px
      headlineLineHeight: 32px
      bodyFontSize: 16px
      bodyLineHeight: 20px
```
