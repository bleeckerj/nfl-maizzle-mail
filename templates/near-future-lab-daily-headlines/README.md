# Near Future Laboratory Daily Headlines

Use [AUTHORING.md](AUTHORING.md) for everyday newsletter editing and the [MCP coverage audit](../../docs/mcp-coverage-audit-2026-10-19.md) for current tool limitations. This README documents component behavior and maintenance details.

## Standalone image section

Use `type: image` in `sections` for one or more standalone images. The existing `aesthetically-pleasing` name accepts the same fields and renders the same component.

```yaml
sections:
  - type: image
    items:
      - image:
          src: https://example.com/studio.jpg
          alt: A drafting table beside an open studio window.
```

Each image requires a URL and descriptive alt text. For a heading, set `title` or `section_label`. A nonempty `title` takes precedence. See the [closing image example](AUTHORING.md#closing-image) for captions and dividers.

## Section examples

Every supported top-level `sections` type has an example below. Copy the entry you need under your issue's existing `sections:` line. Replace the example URLs and copy, and select the ad, Short Take, and job references for the issue. The `example.com` URLs are placeholders.

```yaml
sections:
  # Banner ad and View in browser link above the masthead.
  - type: masthead_ad_bar
    viewOnlineLink:
      href: https://example.com/issues/weekly
      label: View this issue in your browser
      category: newsletter
    sponsorLink:
      href: https://example.com/sponsor
      label: Visit the sponsor
      category: sponsor
    ad_src_desktop: https://example.com/banner-desktop.jpg
    ad_src_mobile: https://example.com/banner-mobile.jpg

  # Publication artwork and dateline. Use the approved artwork URLs.
  - type: newsletter_masthead
    logoLink:
      href: https://nearfuturelaboratory.com
      label: Near Future Laboratory home
      category: operations
    logo_src: https://example.com/publication-logo.png
    logo_alt: Near Future Laboratory
    title_src: https://example.com/newsletter-title.png
    title_alt: Daily Headlines
    dateline: 'June 6, 2026, 6:00 a.m. Pacific time'

  # Text-only editor's note.
  - type: intro_statement
    label: From the Editor
    statement: 'This issue covers field trials and repairs for farm equipment.'

  # Centered divider illustration at 45% of the available width.
  - type: visual_dingbat
    image_src: https://example.com/wrench-illustration.png
    image_alt: A line drawing of an adjustable wrench.

  # Standalone sponsor card populated from ad inventory.
  - type: ad-block
    title: Sponsor
    items:
      - adId: the-manual-pb-interstitial-01

  # Standalone Short Take populated from its inventory entry.
  - type: short-take
    items:
      - shortTakeId: handbook-of-homemade-compute

  # Calendar card with an RSVP link. The build creates the calendar file.
  - type: calendar_event
    id: office-hours
    title: Office Hours
    startsAt: '2026-12-04T09:00:00-08:00'
    durationMinutes: 90
    timezone: America/Los_Angeles
    location: Zoom
    eventLabel: RSVP
    url:
      href: https://example.com/events/office-hours
      label: Office Hours RSVP
      category: events

  # Job card populated from the company/role source reference.
  - type: speculative-job
    title: Tomorrow's Jobs Today
    items:
      - jobRef: fdaa/platform-counter-inference-analyst

  # Article group with one linked story.
  - type: section_article_group
    section_label: Top News
    articles:
      - headline: Field trials begin for repairable irrigation controls
        lede: The first trials are scheduled at three farms.
        link:
          href: https://example.com/news/irrigation-controls
          label: Read about the field trials
          category: editorial

  # Older standalone follow-up link. For a new article group, use its more_link.
  - type: section_more_link
    link_label: See more news
    link:
      href: https://example.com/news
      label: See more news
      category: editorial

  # Older inline ad format with direct artwork URLs.
  - type: inline_ad_block
    label_src: https://example.com/ad-label.png
    ad_src_desktop: https://example.com/inline-ad-desktop.jpg
    ad_src_mobile: https://example.com/inline-ad-mobile.jpg
    sponsorLink:
      href: https://example.com/sponsor
      label: Visit the sponsor
      category: sponsor

  # Older hidden pixel row. Use only for an issue that calls for this markup.
  - type: tracking_pixel_row
    pixels_html: |-
      <td><img src="https://example.com/pixel.gif" width="2" height="6" alt=""></td>

  # Sharing panel. For a managed issue, use the publication registry URL.
  - type: share_this
    online_url: https://example.com/issues/weekly
    email_label: Forward by email
    online_label: Open online

  # Inline callout with one tracked button.
  - type: inline_cta
    eyebrow: Daily Headlines
    statement: Subscribe to receive the next issue by email.
    primaryAction:
      label: Subscribe
      url:
        href: https://example.com/subscribe
        label: Subscribe to Daily Headlines
        category: subscribe
        intent: subscribe

  # Image only, with the section and item headings omitted.
  - type: image
    items:
      - image:
          src: https://example.com/studio.jpg
          alt: A drafting table beside an open studio window.

  # The same standalone image section under its original name.
  - type: aesthetically-pleasing
    title: Today's Office
    items:
      - image:
          src: https://example.com/studio.jpg
          alt: A drafting table beside an open studio window.
          caption: The studio in the afternoon.

  # Footer with a mailing address and the standard unsubscribe label.
  - type: email_footer
    address: Near Future Laboratory, Venice Beach, CA
    unsubscribe_label: Unsubscribe
```

## Section backgrounds

Every section accepts `containerStyles.backgroundColor`. It renders as the section background and accepts either a solid color or a CSS gradient, including the multi-layer gradient values used by the `classifieds` sections in older issues. Add `containerStyles.backgroundGradient` when you want to keep a separate solid fallback alongside a gradient.

```yaml
sections:
  - type: ad-block
    containerStyles:
      backgroundColor: "#eff4ed"
      backgroundGradient: "linear-gradient(135deg, #eff4ed 0%, #d7e7f3 100%)"
```

The renderer attaches these declarations to the section's existing outer element. It does not add wrapper tables or alter the section's content structure. Text and images share the outer gutter by default, including inside colored surfaces. Override the text inset with `containerStyles.contentPadding` when needed:

```yaml
containerStyles:
  contentPadding: "0 28px"
```

Calendar cards use a 16px inset inside their border on both sides. Set `containerStyles.contentPadding` on a calendar card to choose a different horizontal inset.

For adjacent ad blocks, set `show_top_rule: false` on the following block when the preceding section already renders the shared divider.

This template renders compact daily-headline emails from a `sections` array. The canonical machine-readable contract is `newsletter.schema.json`; Backoffice generates public-issue starters from that schema on each request; and the canonical example is `sample-data.json`.

Backoffice authoring tools discover the section vocabulary, field shapes, and starter fields directly from `newsletter.schema.json`.

## Visual divider illustrations

Use `visual_dingbat` between sections for a centered illustration. `image_src` is a required HTTP or HTTPS image URL; `image_alt` is required, nonempty descriptive text. The complete image is displayed at 45% of the available width with its natural aspect ratio. The optional `containerStyles` field supports the shared section background settings. In platform exports, the illustration and its alt text remain in the same position as an image block.

```yaml
- type: visual_dingbat
  image_src: https://example.com/illustration.png
  image_alt: A robot dog carrying a computer chip.
```

## Footer service icons

Set `footer.socialLinks` to platform arrays using `{ url, title }` entries. Each `url` accepts the tracked-link object with `href`, `label`, and `category`. Supported platforms are `github`, `applepodcasts`, `spotify`, `instagram`, `linkedin`, `youtube`, `discord`, `patreon`, and `substack`; multiple accounts on one platform receive separate icons.

Backoffice public-issue starters supply the established 12 accounts from its canonical footer list. Saves fill missing platforms and preserve authored nonempty lists. The shared Dense Discovery component renders 24-pixel Icons8 artwork above the address and unsubscribe text, wraps on phones, and displays white icons in dark mode. Icons8 attribution appears once. Existing `email_footer.social_links` text links render when no nonempty icon list is supplied.

```yaml
footer:
  socialLinks:
    github:
    - url:
        href: https://github.com/bleeckerj
        label: Daily Headlines | social | Personal GitHub
        category: social
      title: Personal GitHub
```

## Normal Authoring Shape

Use this order for ordinary issues:

```yaml
template: near-future-lab-daily-headlines
title: Near Future Laboratory Daily Headlines
preheader: Short inbox preview text
sectionStylesFile: templates/near-future-lab-daily-headlines/section-styles.json
sections:
  - type: newsletter_masthead
    logoLink:
      href: https://nearfuturelaboratory.com
      label: Near Future Laboratory home
      category: operations
    logo_src: https://...
    logo_alt: Near Future Laboratory
    logo_width: 300
    title_src: https://...
    title_alt: Daily Headlines
    title_width: 300
    dateline: "June 6, 2026, 6:00 a.m. Pacific time"

  - type: intro_statement
    label: From the Editor
    image_src: https://example.com/intro.jpg
    image_alt: Delegates gathered for a group photograph.
    image_caption: Delegates and a computer cart at the summit.
    body_blocks:
    - type: text
      html: |-
        <p>Opening paragraphs of the introduction.</p>
    - type: image
      src: https://example.com/intro-detail.jpg
      alt: A field monitoring station beside an irrigation channel.
      caption: Field trials beside an irrigation channel.
    - type: ad-block
      show_top_rule: false
      show_bottom_rule: false
      items:
      - adId: interstitial-john-deere-rtx8080
        adRenderMode: snapshot
        adSnapshotPreset: native
    - type: text
      html: |-
        <p>The introduction continues after the photograph and sponsor.</p>
    show_bottom_rule: true

  - type: ad-block
    title: Sponsor
    show_bottom_rule: true
    items:
      - adId: the-manual-pb-interstitial-01

  - type: short-take
    items:
      - shortTakeId: dhl-autonomous-catapult-delivery-trials
        bodyFontSize: 18px
        bodyLineHeight: 24px

  - type: section_article_group
    section_label: Top News
    containerStyles:
      backgroundColor: "#7fe8d0"
      contentPadding: "0 16px"
    articleContainerStyles:
      backgroundColor: "#dff7f3"
      padding: "24px 28px"
    articleContentStyles:
      fontFamily: "'Share Tech Mono', 'Courier New', Courier, monospace"
      color: "#111111"
      fontSize: "16px"
      lineHeight: "1.35"
    articles:
      - link:
          href: https://example.com/story
          label: Lead daily headline
          category: editorial
        image_src: https://example.com/image.jpg
        image_alt: Short image description
        # Optional: row is the default; feature makes the image full-width above the article.
        article_layout: feature
        kicker: Optional kicker
        headline: Story headline
        lede: One or two sentence summary.
        body_blocks:
        - type: text
          html: |-
            <p>Farm equipment is being readied for prototyping.</p>
        - type: image
          src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/eb19c79c-cd36-4d0b-35eb-42ffec7e0400/full?format=webp
          alt: A man uses a light pen beside a CRT showing a combine harvester design.
          caption: A combine harvester design on a CRT.
        - type: text
          html: |-
            <p>The investigation continues at the farm operating base.</p>
    show_bottom_rule: true
    more_link:
      link:
        href: https://example.com
        label: Top News section more link
        category: editorial
      label: See more

  - type: share_this
    online_url: https://nearfuturelaboratory.com/newsletters/2026/nfl-dh-w24-y26
    # everything below is optional — these are the defaults:
    # eyebrow: Share this issue
    # statement: "Know someone who&rsquo;d want a peek at their near future? Pass it along."
    # email_label: Forward by email
    # online_label: Open online →
    # email_href: "mailto:?subject=…&body=…"   # auto-built from online_url if omitted
    # background: "#ffffff"
    # text_color: "#333"
    # eyebrow_color: "#555"
    # space_top: 28      # gap (px) above the bar
    # space_bottom: 28   # gap (px) below the bar

  - type: inline_cta
    renderFor: public       # public/preview, full, both, or omit for both
    eyebrow: Public preview
    statement: 'You’re reading the public preview. Subscribe for the full issue.'
    font_family: mono       # mono, sans, or a CSS font stack
    background: '#f5f4f0'
    text_color: '#333'
    eyebrow_color: '#555'
    border_color: '#222'
    border_radius: 12    # pixels; omit for square corners
    primaryAction:
      label: Subscribe
      url:
        href: https://nearfuturelaboratory.com/subscribe
        label: Daily Headlines subscribe
        category: subscribe
        intent: subscribe
    # secondaryAction: { label: Read online, url: { href: https://..., label: Read online, category: newsletter } }

  - type: email_footer
    paragraphs:
      - Boilerplate / legal paragraph. Inline <a href> links are allowed.
      - 'Add tracking attributes to footer links, e.g. <a href="https://nearfuturelaboratory.com/contact" data-link-category="site-nav" data-link-label="footer | contact">let''s talk</a>.'
    address: 'A Research Initiative by <a href="https://nearfuturelaboratory.com" data-link-category="site-nav" data-link-label="footer | home">Near Future Laboratory</a>. Venice Beach, CA. (c) 2026.'
    unsubscribe_label: Unsubscribe
    # social_links:                       # optional row of links above the address line
    #   - { label: Website, href: https://nearfuturelaboratory.com, category: social }
    # footer_html: '<tr><td>…</td></tr>'   # legacy fallback, used only if no structured slot is set
```

## Section Types

See [Section examples](#section-examples) for copyable YAML for every type. The notes below describe the core issue components.

`newsletter_masthead`
: Required for normal issues. Renders the publication/logo image, newsletter title image, dateline, and the build-injected `View/share online` link at the top of the email.

`intro_statement`
: Optional author note below the masthead. Use `body_blocks` for an essay with text, photographs, and ads in reading order. Set `image_src` and `image_alt` for a lead image above the label and statement. The image stays fully visible at natural height, without cropping; omit both fields for a text-only intro. Alt text is required with an image. Use `image_caption` for an optional plain-text caption beneath it; the caption renders only when `image_src` is present. Use `statement` for plain text or simple HTML with `<p>`, `<em>`, `<strong>`, and `<a href="">`. `statement_html` remains available as an explicit rich-text override. Unsupported tags and attributes are stripped during the build. `label` and `show_bottom_rule` are optional. Its mobile scale (`.intro-statement-label` / `.intro-statement-copy`) is tuned independently of the generic `.mob-text` body-copy lock.

`section_article_group`
: Main content section. Renders a section heading and one or more article rows. Each article requires `headline`; `link` (preferred) or legacy `href` is optional. When both are omitted, the card keeps its image, copy, and any `cta_label` but has no anchors or link-tracking metadata. `image_src`, `image_alt`, `kicker`, and `lede` are optional but recommended. An image-bearing `row` article (the default) places the image on the right at wide widths and first in the mobile reading order; its CTA remains after the copy at every width. Set `article_layout: feature` for longer editorial copy; it renders the complete image full-width above the article at every width. Use `containerStyles` for the outer section surface. Use `articleContainerStyles` for the surface and padding of each article card, and `articleContentStyles`, `articleHeadingStyles`, and `articleLinkStyles` for card typography and links. An article may carry those same four objects to override the group defaults. Prefer `more_link` on this section for a section-level follow-up link.

Primary prose in introductions, article `lede`, and text `body_blocks` shares one body style: Georgia, 18px with 26px line height on desktop, and the approved 17px with 1.3 line height at widths up to 599px. Article layout and paragraph count do not change that style. Plain-text and paragraph-HTML ledes both render inside a block container that retains their typography. Headings, kickers, captions, ads, and footer copy retain their separate roles.

Inline links in article `lede` and text `body_blocks` inherit the surrounding body font, size, and line height, with normal weight, dark gray (`#333`), and underline. Existing section or article `articleLinkStyles` can override that treatment. Author ordinary anchors with their tracking metadata; keep styling in the template.

### Normal text links after individual articles

Put `more_link` inside an article to show an underlined text link after its lede and all `body_blocks`. Indent it alongside that article's `headline`, `link`, and `lede`. Indent its `label` and `link` beneath `more_link`. Its destination can differ from the article's primary `link`. It uses the shared editorial body font and has no button border or background. The section's `more_link` remains available after the complete article group.

```yaml
    more_link:
      label: The Agricultural Machine →
      link:
        href: https://nearfuturelaboratory.com/library/2010/11/the-architecture-machine/
        label: "nfl-dh-w43-y26 | The Agricultural Machine | library | Nicholas Negroponte"
        category: books-writing
        intent: read
        role: primary
```

### Images between article paragraphs

Keep the cover in `image_src`. Put opening paragraphs in `lede`, then add `body_blocks` in reading order. Repeat the text and image blocks wherever the article needs another photograph. A `text` block contains paragraph HTML in `html`; an `image` block requires its hosted `src` and accessibility `alt`, with an optional plain-text `caption`. Use image blocks for photographs; do not embed images in text blocks. Blocks render after the lede and before any article CTA, at full available width with natural image height. Existing articles without blocks retain their current layout.

```yaml
    image_src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/36481ada-8759-45ad-a7cd-8766d3059000/full?format=webp
    image_alt: Cover of The Agricultural Machine by Nicholas Negroponte.
    article_layout: feature
    lede: |-
      <p>Opening paragraph.</p>
    body_blocks:
    - type: text
      html: |-
        <p>Farm equipment is being readied for prototyping.</p>
    - type: image
      src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/eb19c79c-cd36-4d0b-35eb-42ffec7e0400/full?format=webp
      alt: A man uses a light pen beside a CRT showing a combine harvester design.
      caption: A combine harvester design on a CRT.
    - type: text
      html: |-
        <p>The investigation continues at the farm operating base.</p>
```

`ad-block`
: Inventory-backed ad cards. Supply one `adId` per item. The build looks up each ad in `/Users/julian/Code/nfl-editorial/src/content/ads.json` and renders the list in order. Set `show_bottom_rule: false` to remove the divider after the block.

### Text, photographs, and ads in one intro

Use `body_blocks` for a continuous essay with photographs and sponsor placements between paragraphs. Blocks render in array order inside a single `intro_statement` container. A `text` block contains authored paragraph HTML in `html`; an `image` block requires its hosted `src` and accessibility `alt`, with an optional plain-text `caption`. Images keep their full composition at natural height. Keep the lead photograph in `image_src`, `image_alt`, and optional `image_caption`.

An `ad-block` entry uses the same schema, inventory IDs, renderer, hydration, snapshot settings, and validation as a standalone ad section. Author its `items: [{adId: ...}]`; the builder resolves the image, copy, and destination. Set `adRenderMode: snapshot` on the item for a media-only sponsor snapshot, and `adSnapshotPreset: native` for its native composition. Set the ad's `show_top_rule` and `show_bottom_rule` to false when the essay needs no section dividers around it. Never copy the ad image URL into prose or a separate image block.

```yaml
  - type: intro_statement
    label: From the Editor
    body_blocks:
    - type: text
      html: |-
        <p>Opening paragraphs of the introduction.</p>
    - type: image
      src: https://example.com/intro-detail.jpg
      alt: A field monitoring station beside an irrigation channel.
      caption: Field trials beside an irrigation channel.
    - type: ad-block
      show_top_rule: false
      show_bottom_rule: false
      items:
      - adId: interstitial-john-deere-rtx8080
        adRenderMode: snapshot
        adSnapshotPreset: native
    - type: text
      html: |-
        <p>The introduction continues after the photograph and sponsor.</p>
    show_bottom_rule: false
```

The lead image and label render first. An optional legacy `statement` or `statement_html` renders next, followed by `body_blocks`. For a new continuous essay, put all its paragraphs in text blocks and omit the legacy statement fields. Existing intros that use those fields retain their current behavior. The builder creates each text block's `rendered_html`; keep authored copy in `html`.

`short-take`
: Inventory-backed editorial card. Set `items[0].shortTakeId` to resolve the image, alt text, default headline and caption, and any destination from `/Users/julian/Code/nfl-editorial/src/content/shortTakes.json`. To supply issue-specific plain text, set `items[0].headline`, `items[0].bodyText`, or both. Exactly one item is allowed, and multiple cards use multiple ordered sections. Links use tracking category `short-take` and appear after the caption. Images remain complete within the 600px column.

Dense Discovery and Daily Headlines render a black Short Takes brand bar, the complete registry image, the registry headline and caption as text, and a destination link when available. The same stacked layout and text sizes apply at all widths. Legacy Daily Headlines `snapshotImage` values are accepted for existing sources but are not used in email output.


`speculative-job`
: Canonical-job-backed card. Author `items[0].jobRef`; the build hydrates the company identity, role copy, full-width media, and public job URL from `/Users/julian/Code/nfl-editorial/src/content/jobs/<jobRef>.mdx`. The default copy surface uses `24px 0` padding so its left and right edges align with the media. Set `containerStyles.backgroundColor` for the shared background and `containerStyles.padding` for the space around each job. Use section `cardStyles.padding` for the inner copy inset and `items[].cardStyles` for a single-card override. See the [job card authoring guide](AUTHORING.md#job-card).

Markdown builds, JSON builds, and normalized exports resolve a bare `jobRef` through the canonical Editorial job and active publication registry. Missing or draft jobs and unavailable published destinations block output. Resolved cards must contain a title and destination; the final HTML and SES test sender reject incomplete job cards. The authoring source remains reference-only.

```yaml
- type: speculative-job
  title: Tomorrow's Jobs Today
  containerStyles:
    backgroundColor: "#f0f0f0"
  items:
    - jobRef: fdaa/platform-counter-inference-analyst
```

`section_more_link`
: Legacy standalone follow-up link. Prefer `section_article_group.more_link` for new content.

`share_this`
: Slim, tinted share bar with a configurable eyebrow and statement. Place it before `email_footer` or elsewhere in the issue. The **Forward by email** and **Open online** buttons appear when an issue URL is available. Use the issue's archive URL as a plain string in `online_url`. If you omit `email_href`, the build creates the forward message from that URL. Set `background`, `text_color`, and `eyebrow_color` to recolor the bar. Use `eyebrow`, `statement`, `email_label`, and `online_label` to edit its copy. The mobile scale (`.share-cta-eyebrow`, `.share-cta-copy`, `.share-cta-button`) is independent of `.mob-text`. The default gaps above and below are 28px. Override them with `space_top` and `space_bottom`. See `components/ShareThis.html` for the markup.

`email_footer`
: The full footer below the footer CTA bar. Author it with structured slots — `paragraphs` (boilerplate/legal body paragraphs, each may contain inline `<a href>` links), `address` (the lighter legal line: organization, location, copyright, with an optional inline `<a>`), `unsubscribe_label` (+ optional `unsubscribe_href`, default `[unsubscribe]`), and optional `social_links` (`{ label, href, category }`). The component supplies all the table-row + paragraph chrome. `footer_html` (the complete inner table-row HTML) is kept as a legacy fallback and is used verbatim only when no structured slot is set, so existing issues keep rendering unchanged. Reference markup + full slot docs live in `components/FooterBody.html`.

`inline_cta`
: Edition-aware CTA bar rendered at the authored position. Place it immediately before `email_footer`. Use `renderFor: public` or `renderFor: preview` for the public preview only, `renderFor: full` for the full edition only, or omit `renderFor` / use `both` to render it in both. The required `primaryAction` and optional `secondaryAction` use the tracked-link shape. `statement` accepts simple inline HTML. `font_family` accepts `mono`, `sans`, or a CSS font-family stack; appearance fields include `background`, `text_color`, `eyebrow_color`, `border_color`, `border_width`, `border_radius`, button colors, `space_top`, and `space_bottom`. The block has a full border on all four edges; `border_radius` is specified in pixels and defaults to square corners. It uses the same dark-mode flatten classes as `share_this`.

`masthead_ad_bar`
: Legacy ad/view-in-browser bar above the masthead. New ad placements should use `ad-block` so ad URLs and media come from the editorial ads inventory.

`inline_ad_block`
: Optional mid-issue or end-of-issue ad block with desktop/mobile image variants.

`tracking_pixel_row`
: Legacy hidden tracking-pixel row. Use only when recreating a source email that needs these pixels.

## Notes

- This template does not use a top-level `header` field. Its visible header is the `newsletter_masthead` section.
- When authored, `ogImage` and `ogImageAltText` render as Open Graph and Twitter card metadata in the email HTML head. `socialCard` remains part of Backoffice's social-card export path.
- New editorial content should use the evolved tracked link object shape on fields named `link`, `logoLink`, or top-level CTA `url`: `{ href, label, role }`, with item-level `content: { id, label, category, tags }` when semantic content metadata is available. The build emits canonical `data-content-*` attributes and keeps `data-link-label` / `data-link-category` as compatibility aliases for `nfl-newsletter-email-soup-to-nuts`.
- The newsletter title image (`title_src`) links to `viewOnlineLink`. The publisher logo (`logo_src`) links to `logoLink`, with `logo_href` as its legacy fallback.
- The build computes `viewOnlineLink` from `issueId` as `https://nearfuturelaboratory.com/newsletters/<year>/<issueId>` and injects it into the masthead before rendering. Public starters may carry a placeholder so the required field remains visible to authoring tools.
- The Short Take body defaults to 16px with 20px line height on desktop and phones. Use `imagePreset`, `imageCaption`, `headline` or `bodyText` for this issue. Set any of `headlineFontSize`, `headlineLineHeight`, `bodyFontSize` and `bodyLineHeight` beside `shortTakeId` for this card. Use positive whole pixels such as `16px`. Leave out a field to keep its template default.
- New ad content should use `ad-block` with `adId`; do not hand-author ad destination URLs or ad image URLs in the newsletter draft. Hydrated ad links carry role `advertisement`; the rendering type `ad-block` is never used as a semantic category. When a placement needs a content identity or category, set item `content` and use `{ href, label, role }` for the link, for example:

```yaml
- type: ad-block
  title: "Tomorrow's Ads Today"
  items:
    - adId: fashion-8bit-pants-interstitial
      content:
        id: fashion-8bit-pants-interstitial
        category: speculative-products
      link:
        href: https://example.com/speculative-product
        role: advertisement
```

- The footer CTA bar (`footer.footerCta`, rendered automatically with `email_footer`) accepts the same appearance overrides as `share_this`: `background`, `text_color`, and `eyebrow_color`. Set `heavy_top_border: true` to use the heavy 9px black top rule (like `section_article_group`) instead of the default 1px hairline. Set them under `footer.footerCta`. They are resolved in `lib/newsletter-core/footer-cta.mjs` (which rebuilds the object, so any new field must be added there to survive normalization) and honored in light mode only.
- `share_this` colors (`background`, `text_color`, `eyebrow_color`) are honored in light mode only. When dark-mode flatten is enabled (the default), `.dm-surface` / `.dm-text` override the bar background and statement color in clients that honor `prefers-color-scheme`. The black/white buttons are intentional brand pills and are not configurable; the outline button keeps dark text on the flattened-dark bar, matching the footer CTA.
- Legacy fields such as `href`, `logo_href`, `view_in_browser_href`, `ad_href`, and `link_href` still render as fallbacks, but they do not carry explicit tracking metadata.
- `email_footer` inline links (inside `paragraphs` and `address`) carry their own `data-link-category` / `data-link-label` attributes, exactly like the legacy `footer_html` did. The post-render link-tracking enricher only auto-stamps anchors whose `href` matches a tracked link used elsewhere in the issue, and it never overwrites attributes you set — so add the `data-link-*` attributes directly on footer anchors, and keep footer hrefs real or `mailto:` so the live-link check passes (`[unsubscribe]` is left unvalidated). `social_links` emit `data-link-*` from their `label` and `category` (default `social`) automatically.
- Keep template-specific examples in `sample-data.json` aligned with `newsletter.schema.json`.

Inline CTA `space_top`, `space_bottom`, `border_width`, and `border_radius` accept nonnegative pixel numbers or strings, including `0`, `7.5`, and `13.25px`. Blank lines in plain statements create paragraph breaks; authored block HTML is preserved. See [the schema contract](../../docs/schema-validation/README.md) for starter generation and validation.
