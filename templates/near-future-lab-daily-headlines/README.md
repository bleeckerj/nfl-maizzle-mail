# Near Future Laboratory Daily Headlines

Use [AUTHORING.md](AUTHORING.md) for everyday newsletter editing and the [MCP coverage audit](../../docs/mcp-coverage-audit-2026-10-19.md) for current tool limitations. This README documents component behavior and maintenance details.

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`masthead_ad_bar`](#masthead_ad_bar)
- [`newsletter_masthead`](#newsletter_masthead)
- [`intro_statement`](#intro_statement)
- [`visual_dingbat`](#visual_dingbat)
- [`ad-block`](#ad-block)
- [`short-take`](#short-take)
- [`calendar_event`](#calendar_event)
- [`speculative-job`](#speculative-job)
- [`section_article_group`](#section_article_group)
- [`section_more_link`](#section_more_link)
- [`inline_ad_block`](#inline_ad_block)
- [`tracking_pixel_row`](#tracking_pixel_row)
- [`share_this`](#share_this)
- [`inline_cta`](#inline_cta)
- [`email_footer`](#email_footer)
- [`image`](#image)
- [`aesthetically-pleasing`](#aesthetically-pleasing)
- [`footer`](#footer)
- [`socialCard`](#socialcard)
- [`Issue settings`](#issue-settings)

### `masthead_ad_bar`

Place the banner ad above the masthead with its sponsor destination, mobile artwork, and View in browser link.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Optional | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"masthead_ad_bar"` | — |
| `view_in_browser_href` | Optional | string | Legacy URL for the 'View in browser' link. Prefer viewOnlineLink for new content. |
| `viewOnlineLink` | Optional | see alternatives / string / object | Tracked URL for the 'View in browser' link. The schema allows additional keys. Use only keys the template or builder supports. |
| `viewOnlineLink.href` | Optional | string | Format `uri`. |
| `viewOnlineLink.url` | Optional | string | Format `uri`. |
| `viewOnlineLink.label` | Optional | string | Length 1–unlimited. |
| `viewOnlineLink.category` | Required | string | Length 1–unlimited. |
| `viewOnlineLink.role` | Optional | string | Length 1–unlimited. |
| `viewOnlineLink.interest` | Optional | string | Length 1–unlimited. |
| `viewOnlineLink.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `viewOnlineLink.interests[]` | Array item | string | Length 1–unlimited. |
| `viewOnlineLink.intent` | Optional | string | Length 1–unlimited. |
| `viewOnlineLink.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `ad_href` | Optional | string | Legacy URL the ad image links to. Prefer sponsorLink for new content. |
| `sponsorLink` | Optional | see alternatives / string / object | Tracked sponsor URL the ad image links to. The schema allows additional keys. Use only keys the template or builder supports. |
| `sponsorLink.href` | Optional | string | Format `uri`. |
| `sponsorLink.url` | Optional | string | Format `uri`. |
| `sponsorLink.label` | Optional | string | Length 1–unlimited. |
| `sponsorLink.category` | Required | string | Length 1–unlimited. |
| `sponsorLink.role` | Optional | string | Length 1–unlimited. |
| `sponsorLink.interest` | Optional | string | Length 1–unlimited. |
| `sponsorLink.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `sponsorLink.interests[]` | Array item | string | Length 1–unlimited. |
| `sponsorLink.intent` | Optional | string | Length 1–unlimited. |
| `sponsorLink.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `image_caption` | Optional | string | Optional caption shared by the desktop and mobile ad artwork. Default `""`. |
| `ad_src_desktop` | Optional | string | Desktop ad image src (600px) |
| `ad_src_mobile` | Optional | string | Mobile ad image src (480px) |

**Example 1 with gradient, background color, content inset**

```yaml
sections:
  - type: masthead_ad_bar
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    view_in_browser_href: https://nearfuturelaboratory.com
    viewOnlineLink: https://nearfuturelaboratory.com
    ad_href: https://nearfuturelaboratory.com
    sponsorLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    image_caption: ""
    ad_src_desktop: https://fpoimg.com/800x600?text=Ad%20src%20desktop&bg_color=e6e6e6&text_color=4FAAAA
    ad_src_mobile: https://fpoimg.com/800x600?text=Ad%20src%20mobile&bg_color=e6e6e6&text_color=4FAAAA
```

**Example 2 with gradient, background color, content inset**

```yaml
sections:
  - type: masthead_ad_bar
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    view_in_browser_href: https://nearfuturelaboratory.com
    viewOnlineLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    ad_href: https://nearfuturelaboratory.com
    sponsorLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    image_caption: ""
    ad_src_desktop: https://fpoimg.com/800x600?text=Ad%20src%20desktop&bg_color=e6e6e6&text_color=4FAAAA
    ad_src_mobile: https://fpoimg.com/800x600?text=Ad%20src%20mobile&bg_color=e6e6e6&text_color=4FAAAA
```

**Example 3 with gradient, background color, content inset**

```yaml
sections:
  - type: masthead_ad_bar
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    view_in_browser_href: https://nearfuturelaboratory.com
    viewOnlineLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests:
        - Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    ad_href: https://nearfuturelaboratory.com
    sponsorLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests:
        - Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    image_caption: ""
    ad_src_desktop: https://fpoimg.com/800x600?text=Ad%20src%20desktop&bg_color=e6e6e6&text_color=4FAAAA
    ad_src_mobile: https://fpoimg.com/800x600?text=Ad%20src%20mobile&bg_color=e6e6e6&text_color=4FAAAA
```

**Example 4**

```yaml
sections:
  - type: masthead_ad_bar
    sponsorLink: https://nearfuturelaboratory.com
```

### `newsletter_masthead`

Place the publication and newsletter artwork above the issue’s dateline. The public issue build supplies the registered View Online destination.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Optional | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"newsletter_masthead"` | — |
| `logo_href` | Optional | string | Legacy URL for the publisher logo link. Prefer logoLink for new content. |
| `logoLink` | Optional | see alternatives / string / object | Tracked URL for the publisher logo image; the newsletter title image uses viewOnlineLink. The schema allows additional keys. Use only keys the template or builder supports. |
| `logoLink.href` | Optional | string | Format `uri`. |
| `logoLink.url` | Optional | string | Format `uri`. |
| `logoLink.label` | Optional | string | Length 1–unlimited. |
| `logoLink.category` | Required | string | Length 1–unlimited. |
| `logoLink.role` | Optional | string | Length 1–unlimited. |
| `logoLink.interest` | Optional | string | Length 1–unlimited. |
| `logoLink.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `logoLink.interests[]` | Array item | string | Length 1–unlimited. |
| `logoLink.intent` | Optional | string | Length 1–unlimited. |
| `logoLink.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `viewOnlineLink` | Optional | see alternatives / string / object | Optional destination for the newsletter title image and the View online and Share this issue links. Without this destination, the title image renders without a link. Authored URLs and tracked-link metadata are preserved. The schema allows additional keys. Use only keys the template or builder supports. |
| `viewOnlineLink.href` | Optional | string | Format `uri`. |
| `viewOnlineLink.url` | Optional | string | Format `uri`. |
| `viewOnlineLink.label` | Optional | string | Length 1–unlimited. |
| `viewOnlineLink.category` | Required | string | Length 1–unlimited. |
| `viewOnlineLink.role` | Optional | string | Length 1–unlimited. |
| `viewOnlineLink.interest` | Optional | string | Length 1–unlimited. |
| `viewOnlineLink.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `viewOnlineLink.interests[]` | Array item | string | Length 1–unlimited. |
| `viewOnlineLink.intent` | Optional | string | Length 1–unlimited. |
| `viewOnlineLink.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `logo_src` | Optional | string | Near Future Laboratory wordmark image src |
| `logo_alt` | Optional | string | Alt text for Near Future Laboratory wordmark |
| `logo_caption` | Optional | string | Optional caption below the publisher logo. Default `""`. |
| `logo_width` | Optional | number | Rendered masthead logo width in pixels. Defaults to 190 for a reserved reference-style masthead. |
| `title_src` | Optional | string | Newsletter title image URL. The image links to viewOnlineLink when available. |
| `title_alt` | Optional | string | Alt text for newsletter title image |
| `title_caption` | Optional | string | Optional caption below the title artwork. Default `""`. |
| `title_width` | Optional | number | Rendered newsletter title image width in pixels. Defaults to 300. |
| `dateline` | Optional | string | Date and time string |

**Example 1 with gradient, background color, content inset**

```yaml
sections:
  - type: newsletter_masthead
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    logo_href: https://nearfuturelaboratory.com
    logoLink: https://nearfuturelaboratory.com
    viewOnlineLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    logo_src: https://fpoimg.com/200x50?text=Logo%20src&bg_color=e6e6e6&text_color=4FAAAA
    logo_alt: Image description for accessibility
    logo_caption: ""
    logo_width: 200
    title_src: https://fpoimg.com/800x600?text=Title%20src&bg_color=e6e6e6&text_color=4FAAAA
    title_alt: Image description for accessibility
    title_caption: ""
    title_width: 600
    dateline: January 1, 2026
```

**Example 2 with gradient, background color, content inset**

```yaml
sections:
  - type: newsletter_masthead
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    logo_href: https://nearfuturelaboratory.com
    logoLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    viewOnlineLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    logo_src: https://fpoimg.com/200x50?text=Logo%20src&bg_color=e6e6e6&text_color=4FAAAA
    logo_alt: Image description for accessibility
    logo_caption: ""
    logo_width: 200
    title_src: https://fpoimg.com/800x600?text=Title%20src&bg_color=e6e6e6&text_color=4FAAAA
    title_alt: Image description for accessibility
    title_caption: ""
    title_width: 600
    dateline: January 1, 2026
```

**Example 3 with gradient, background color, content inset**

```yaml
sections:
  - type: newsletter_masthead
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    logo_href: https://nearfuturelaboratory.com
    logoLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests:
        - Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    viewOnlineLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests:
        - Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    logo_src: https://fpoimg.com/200x50?text=Logo%20src&bg_color=e6e6e6&text_color=4FAAAA
    logo_alt: Image description for accessibility
    logo_caption: ""
    logo_width: 200
    title_src: https://fpoimg.com/800x600?text=Title%20src&bg_color=e6e6e6&text_color=4FAAAA
    title_alt: Image description for accessibility
    title_caption: ""
    title_width: 600
    dateline: January 1, 2026
```

**Example 4**

```yaml
sections:
  - type: newsletter_masthead
    viewOnlineLink: https://nearfuturelaboratory.com
```

### `intro_statement`

Place the editor’s opening note below the masthead. Use ordered body blocks for an intro that mixes text, images, and inventory ads.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Optional | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `image` | Optional | see alternatives / object | — |
| `image.src` | Required | string | Format `uri`. Pattern `^https?://`. |
| `image.alt` | Required | string | Pattern `\S`. Length 1–unlimited. |
| `image.caption` | Optional | string | Optional plain-text caption below the image. Default `""`. |
| `type` | Required | `"intro_statement"` | — |
| `label` | Optional | string | Optional small uppercase label shown above the statement |
| `image_src` | Optional | string | Optional hosted lead image above the intro label and statement, displayed in full at natural aspect ratio. Format `uri`. |
| `image_alt` | Optional | string | Accessibility description required when image_src is supplied. Pattern `\S`. Length 1–unlimited. |
| `image_caption` | Optional | string | Optional plain-text caption below the intro lead image. Rendered only when image_src is present. |
| `body_blocks` | Optional | array | Ordered text, image, and inventory-backed ad blocks within one intro. Rendered after an optional legacy statement. Keep the lead image in image_src; use image blocks for photographs between paragraphs. |
| `body_blocks[]` | Array item | see alternatives / object | Inventory-backed ads rendered in the order supplied in items. Each item names an adId from nfl-editorial/src/content/ads.json. The shared card supports live endorsement text above the original image. Unendorsed composed snapshots retain their own chrome. Commerce uses Compact Band with the original image, live logo and price, optional rating strip, then sponsor. The schema allows additional keys. Use only keys the template or builder supports. |
| `body_blocks[].type` | Required | `"text"` / `"image"` / `"ad-block"` | — |
| `body_blocks[].html` | Required | string | Length 1–unlimited. |
| `body_blocks[].rendered_html` | Build-supplied | string | Build-generated sanitized HTML; never author this field. |
| `body_blocks[].image` | Optional | see alternatives / object | — |
| `body_blocks[].image.src` | Required | string | Format `uri`. Pattern `^https?://`. |
| `body_blocks[].image.alt` | Required | string | Pattern `\S`. Length 1–unlimited. |
| `body_blocks[].image.caption` | Optional | string | Optional plain-text caption below the image. Default `""`. |
| `body_blocks[].image_src` | Optional | string | Format `uri`. Pattern `^https?://`. |
| `body_blocks[].image_alt` | Optional | string | Pattern `\S`. Length 1–unlimited. |
| `body_blocks[].image_caption` | Optional | string | Optional plain-text caption below the image. Default `""`. |
| `body_blocks[].src` | Optional | string | Format `uri`. Pattern `^https?://`. |
| `body_blocks[].alt` | Optional | string | Pattern `\S`. Length 1–unlimited. |
| `body_blocks[].caption` | Optional | string | — |
| `body_blocks[].title` | Optional | string | Optional section title. If omitted, the inventory ad title may be promoted during hydration. |
| `body_blocks[].description` | Optional | string | Optional issue-specific context rendered above the ad card. |
| `body_blocks[].show_bottom_rule` | Optional | boolean | Render the light divider after the ad card. Defaults to true when omitted. |
| `body_blocks[].show_top_rule` | Optional | boolean | Render the light divider before the ad card. Defaults to true when omitted; set false when the preceding section already owns the boundary. |
| `body_blocks[].items` | Required | array | Items 1–unlimited. |
| `body_blocks[].items[]` | Array item | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `body_blocks[].items[].adId` | Required | string | Ad inventory id from nfl-editorial/src/content/ads.json. Hydrated destinations use the sponsor tracking category unless the placement supplies an explicit category. A linked media-only image without copy, a sponsor, or a link label appears without an automatic “Learn more” footer. |
| `body_blocks[].items[].label` | Compatibility | string | Optional issue-specific label override. |
| `body_blocks[].items[].readMoreText` | Compatibility | string | Optional CTA label override. |
| `body_blocks[].items[].imageCaption` | Optional | string | Optional issue-specific caption below the ad image. Default `""`. |
| `body_blocks[].items[].hideAdFooter` | Optional | boolean | Hide the sponsor and text link below the image while retaining the image link. When the ad has no other card content, display its complete image without an added border, shadow, or inset. |
| `body_blocks[].items[].adRenderMode` | Optional | `"snapshot"`, `"legacy"` | Use snapshot to embed the canonical hosted ad snapshot for media-only interstitials. Other ads retain the normal hydrated layout when omitted; live Compact Band commerce ads keep their existing presentation. |
| `body_blocks[].items[].adSnapshotPreset` | Optional | `"native"`, `"1x1"`, `"4x5"`, `"9x16"` | Snapshot composition to request when adRenderMode is snapshot. Defaults to the inventory article preset, then native. |
| `body_blocks[].items[].commerceLockup` | Compatibility | boolean | Legacy input retained for compatibility. Hydrated commerce ads use Compact Band and preserve the original image. |
| `statement` | Optional | string | Introductory statement. May include simple <p>, <em>, <strong>, and <a href=""> HTML. |
| `statement_html` | Optional | string | Optional rich HTML statement. If present, this is rendered instead of statement. Only simple <p>, <em>, <strong>, and <a href=""> HTML is preserved. |
| `statement_rendered_html` | Optional | string | Build-generated sanitized HTML derived from statement_html or an HTML-bearing statement. |
| `show_bottom_rule` | Optional | boolean | Render a light divider after the statement |

**Example 1 with caption**

```yaml
sections:
  - type: intro_statement
    image:
      src: https://example.com/studio.jpg
      alt: A drafting table beside an open studio window.
      caption: ""
```

**Example 2 with gradient, background color, content inset**

```yaml
sections:
  - type: intro_statement
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    label: Optional small uppercase label shown above the statement
    image_src: https://example.com/intro.jpg
    image_alt: Delegates gathered for a group photograph.
    image_caption: Delegates and a computer cart at the summit.
    body_blocks:
      - type: text
        html: <p>Opening paragraphs of the introduction.</p>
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
        html: <p>The introduction continues after the photograph and sponsor.</p>
    statement: Introductory statement. May include simple <p>, <em>, <strong>, and <a href=""> HTML.
    statement_html: <p>Example Statement content.</p>
    statement_rendered_html: <p>Example Statement rendered content.</p>
    show_bottom_rule: false
```

**Example 3 with gradient, background color, content inset**

```yaml
sections:
  - type: intro_statement
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    label: Optional small uppercase label shown above the statement
    image_src: https://example.com/intro.jpg
    image_alt: Delegates gathered for a group photograph.
    image_caption: Delegates and a computer cart at the summit.
    body_blocks:
      - type: ad-block
        title: Field Notes
        description: <p>Example Description content.</p>
        show_bottom_rule: false
        show_top_rule: false
        items:
          - adId: the-manual-pb-interstitial-01
            imageCaption: ""
            hideAdFooter: false
            adRenderMode: snapshot
            adSnapshotPreset: native
          - adId: the-manual-pb-interstitial-01
            imageCaption: ""
            hideAdFooter: true
          - adId: the-manual-pb-interstitial-01
            imageCaption: ""
            hideAdFooter: false
            adRenderMode: legacy
      - image:
          src: https://example.com/studio.jpg
          alt: A drafting table beside an open studio window.
          caption: ""
        type: image
      - type: image
        src: https://example.com/intro-detail.jpg
        alt: A field monitoring station beside an irrigation channel.
        caption: Field trials beside an irrigation channel.
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        type: image
        image_caption: ""
      - type: text
        html: <p>Opening paragraphs of the introduction.</p>
      - type: ad-block
        items:
          - adId: the-manual-pb-interstitial-01
            imageCaption: ""
            hideAdFooter: false
            adRenderMode: snapshot
            adSnapshotPreset: native
          - adId: the-manual-pb-interstitial-01
            imageCaption: ""
            hideAdFooter: true
          - adId: the-manual-pb-interstitial-01
            imageCaption: ""
            hideAdFooter: false
            adRenderMode: legacy
        title: Field Notes
        description: <p>Example Description content.</p>
        show_bottom_rule: true
      - type: ad-block
        items:
          - adId: the-manual-pb-interstitial-01
            imageCaption: ""
            hideAdFooter: false
            adRenderMode: snapshot
            adSnapshotPreset: native
          - adId: the-manual-pb-interstitial-01
            imageCaption: ""
            hideAdFooter: true
          - adId: the-manual-pb-interstitial-01
            imageCaption: ""
            hideAdFooter: false
            adRenderMode: legacy
        title: Field Notes
        description: <p>Example Description content.</p>
        show_bottom_rule: false
        show_top_rule: true
    statement: Introductory statement. May include simple <p>, <em>, <strong>, and <a href=""> HTML.
    statement_html: <p>Example Statement content.</p>
    statement_rendered_html: <p>Example Statement rendered content.</p>
    show_bottom_rule: true
```

### `visual_dingbat`

Place a centered illustration between sections. Give the image descriptive alt text and add a caption where supported.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Optional | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `image` | Optional | see alternatives / object | — |
| `image.src` | Required | string | Format `uri`. Pattern `^https?://`. |
| `image.alt` | Required | string | Pattern `\S`. Length 1–unlimited. |
| `image.caption` | Optional | string | Optional plain-text caption below the image. Default `""`. |
| `type` | Required | `"visual_dingbat"` | — |
| `image_src` | Optional | string | Format `uri`. Pattern `^https?://`. |
| `image_alt` | Optional | string | Pattern `\S`. Length 1–unlimited. |
| `image_caption` | Optional | string | Optional caption below the divider illustration. Default `""`. |

**Example 1**

```yaml
sections:
  - type: visual_dingbat
    image_src: https://example.com/wrench.png
    image_alt: A line drawing of an adjustable wrench.
```

**Example 2 with caption**

```yaml
sections:
  - type: visual_dingbat
    image:
      src: https://example.com/wrench.png
      alt: A line drawing of an adjustable wrench.
      caption: An adjustable wrench from the field kit.
```

**Example 3 with gradient, background color, caption**

```yaml
sections:
  - type: visual_dingbat
    image_src: https://example.com/wrench.png
    image_alt: A line drawing of an adjustable wrench.
    image_caption: From the field kit.
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6f1ff 100%)"
```

**Example 4 with background color, content inset**

```yaml
sections:
  - type: visual_dingbat
    image_src: https://example.com/illustration.png
    image_alt: A small illustration between newsletter sections
    containerStyles:
      backgroundColor: "#ffffff"
      contentPadding: 16px
```

### `ad-block`

Insert a standalone ad from Editorial inventory. Supply an existing `adId`; the build supplies the artwork, destination, and available copy.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Compatibility | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Compatibility | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Compatibility | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Compatibility | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"ad-block"` | — |
| `title` | Optional | string | Optional section title. If omitted, the inventory ad title may be promoted during hydration. |
| `description` | Optional | string | Optional issue-specific context rendered above the ad card. |
| `show_bottom_rule` | Optional | boolean | Render the light divider after the ad card. Defaults to true when omitted. |
| `show_top_rule` | Optional | boolean | Render the light divider before the ad card. Defaults to true when omitted; set false when the preceding section already owns the boundary. |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `items[].adId` | Required | string | Ad inventory id from nfl-editorial/src/content/ads.json. Hydrated destinations use the sponsor tracking category unless the placement supplies an explicit category. A linked media-only image without copy, a sponsor, or a link label appears without an automatic “Learn more” footer. |
| `items[].label` | Compatibility | string | Optional issue-specific label override. |
| `items[].readMoreText` | Compatibility | string | Optional CTA label override. |
| `items[].imageCaption` | Optional | string | Optional issue-specific caption below the ad image. Default `""`. |
| `items[].hideAdFooter` | Optional | boolean | Hide the sponsor and text link below the image while retaining the image link. When the ad has no other card content, display its complete image without an added border, shadow, or inset. |
| `items[].adRenderMode` | Optional | `"snapshot"`, `"legacy"` | Use snapshot to embed the canonical hosted ad snapshot for media-only interstitials. Other ads retain the normal hydrated layout when omitted; live Compact Band commerce ads keep their existing presentation. |
| `items[].adSnapshotPreset` | Optional | `"native"`, `"1x1"`, `"4x5"`, `"9x16"` | Snapshot composition to request when adRenderMode is snapshot. Defaults to the inventory article preset, then native. |
| `items[].commerceLockup` | Compatibility | boolean | Legacy input retained for compatibility. Hydrated commerce ads use Compact Band and preserve the original image. |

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

**Example 4 with caption, divider settings, ad rendering mode**

```yaml
sections:
  - type: ad-block
    title: Field Notes
    description: <p>Example Description content.</p>
    show_bottom_rule: false
    show_top_rule: false
    items:
      - adId: the-manual-pb-interstitial-01
      - adId: the-manual-pb-interstitial-01
        hideAdFooter: true
        adRenderMode: snapshot
      - adId: the-manual-pb-interstitial-01
        imageCaption: ""
        hideAdFooter: false
        adRenderMode: legacy
        adSnapshotPreset: native
```

**Example 5 with divider settings**

```yaml
sections:
  - type: ad-block
    items:
      - adId: the-manual-pb-interstitial-01
    show_bottom_rule: true
```

**Example 6 with divider settings**

```yaml
sections:
  - type: ad-block
    items:
      - adId: the-manual-pb-interstitial-01
    show_top_rule: true
```

### `short-take`

Render a Short Take from its inventory reference. Keep overrides next to the item that names the `shortTakeId`.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Compatibility | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Compatibility | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Compatibility | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Compatibility | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"short-take"` | — |
| `items` | Required | array | Items 1–1. |
| `items[]` | Array item | object | — |
| `items[].shortTakeId` | Required | string | Short Take id from nfl-editorial/src/content/shortTakes.json. Pattern `\S`. |
| `items[].headlineFontSize` | Optional | string | Headline font size for this Short Take only. Omit to keep the template default. Pattern `^[1-9][0-9]*px$`. |
| `items[].headlineLineHeight` | Optional | string | Headline line height for this Short Take only. Omit to keep the template default. Pattern `^[1-9][0-9]*px$`. |
| `items[].bodyFontSize` | Optional | string | Body font size for this Short Take only. Omit to keep the template default. Default `"16px"`. Pattern `^[1-9][0-9]*px$`. |
| `items[].bodyLineHeight` | Optional | string | Body line height for this Short Take only. Omit to keep the template default. Default `"20px"`. Pattern `^[1-9][0-9]*px$`. |
| `items[].imagePreset` | Optional | `"1x1"`, `"3x2"`, `"4x5"`, `"5x4"`, `"9x16"`, `"16x9"` | Use the photo and alt text from this Short Take’s image.presets entry. Omit to use the primary photo. |
| `items[].imageCaption` | Optional | string | Optional caption below the registry image, separate from the Short Take text. Default `""`. |
| `items[].headline` | Optional | string | Optional plain-text headline for this issue. Defaults to the editorial inventory headline. Pattern `\S`. |
| `items[].bodyText` | Optional | string | Optional plain-text body for this issue. Write each paragraph on its own line. Defaults to the editorial inventory caption. Pattern `\S`. |
| `items[].snapshotImage` | Optional | object | Legacy snapshot accepted for compatibility; email renders the registry image and text instead. |
| `items[].snapshotImage.url` | Required | string | Pattern `^https://imagedelivery[.]net/`. |
| `items[].snapshotImage.altText` | Required | string | Length 1–unlimited. |

**Example 1**

```yaml
sections:
  - type: short-take
    items:
      - shortTakeId: no-steering-wheel-no-horn
```

**Example 2 with caption, image preset**

```yaml
sections:
  - type: short-take
    items:
      - shortTakeId: no-steering-wheel-no-horn
        imagePreset: 1x1
        imageCaption: ""
        headline: A Handbook of Homemade Compute
        bodyText: A handbook for building and maintaining computers at home.
        snapshotImage:
          url: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/145aba0a-5354-481a-b111-6cf6b1ca1100/public
          altText: Handbook of Homemade Compute Short Take with the paperback and review.
```

**Example 3 with caption, image preset**

```yaml
sections:
  - type: short-take
    items:
      - shortTakeId: no-steering-wheel-no-horn
        headlineFontSize: 26px
        headlineLineHeight: 32px
        bodyFontSize: 18px
        bodyLineHeight: 24px
        imagePreset: 1x1
        imageCaption: ""
        headline: A Handbook of Homemade Compute
        bodyText: A handbook for building and maintaining computers at home.
        snapshotImage:
          url: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/145aba0a-5354-481a-b111-6cf6b1ca1100/public
          altText: Handbook of Homemade Compute Short Take with the paperback and review.
```

### `calendar_event`

Show an event card with its time, location, and calendar or RSVP action. Use a UTC offset and the actual event time zone where supported.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Optional | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"calendar_event"` | — |
| `id` | Optional | string | — |
| `slug` | Optional | string | — |
| `eyebrow` | Optional | string | — |
| `title` | Optional | string | — |
| `subtitle` | Optional | string | — |
| `startsAt` | Optional | string | — |
| `start` | Optional | string | — |
| `date` | Optional | string | — |
| `endsAt` | Optional | string | — |
| `end` | Optional | string | — |
| `durationMinutes` | Optional | number | — |
| `duration` | Optional | number | — |
| `timezone` | Optional | string | — |
| `location` | Optional | string | — |
| `description` | Optional | string | — |
| `url` | Optional | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `url.href` | Optional | string | Format `uri`. |
| `url.url` | Optional | string | Format `uri`. |
| `url.label` | Optional | string | Length 1–unlimited. |
| `url.category` | Required | string | Length 1–unlimited. |
| `url.role` | Optional | string | Length 1–unlimited. |
| `url.interest` | Optional | string | Length 1–unlimited. |
| `url.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `url.interests[]` | Array item | string | Length 1–unlimited. |
| `url.intent` | Optional | string | Length 1–unlimited. |
| `url.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `link` | Optional | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `link.href` | Optional | string | Format `uri`. |
| `link.url` | Optional | string | Format `uri`. |
| `link.label` | Optional | string | Length 1–unlimited. |
| `link.category` | Required | string | Length 1–unlimited. |
| `link.role` | Optional | string | Length 1–unlimited. |
| `link.interest` | Optional | string | Length 1–unlimited. |
| `link.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `link.interests[]` | Array item | string | Length 1–unlimited. |
| `link.intent` | Optional | string | Length 1–unlimited. |
| `link.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `eventUrl` | Optional | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `eventUrl.href` | Optional | string | Format `uri`. |
| `eventUrl.url` | Optional | string | Format `uri`. |
| `eventUrl.label` | Optional | string | Length 1–unlimited. |
| `eventUrl.category` | Required | string | Length 1–unlimited. |
| `eventUrl.role` | Optional | string | Length 1–unlimited. |
| `eventUrl.interest` | Optional | string | Length 1–unlimited. |
| `eventUrl.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `eventUrl.interests[]` | Array item | string | Length 1–unlimited. |
| `eventUrl.intent` | Optional | string | Length 1–unlimited. |
| `eventUrl.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `calendarLink` | Optional | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `calendarLink.href` | Optional | string | Format `uri`. |
| `calendarLink.url` | Optional | string | Format `uri`. |
| `calendarLink.label` | Optional | string | Length 1–unlimited. |
| `calendarLink.category` | Required | string | Length 1–unlimited. |
| `calendarLink.role` | Optional | string | Length 1–unlimited. |
| `calendarLink.interest` | Optional | string | Length 1–unlimited. |
| `calendarLink.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `calendarLink.interests[]` | Array item | string | Length 1–unlimited. |
| `calendarLink.intent` | Optional | string | Length 1–unlimited. |
| `calendarLink.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `eventLink` | Optional | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `eventLink.href` | Optional | string | Format `uri`. |
| `eventLink.url` | Optional | string | Format `uri`. |
| `eventLink.label` | Optional | string | Length 1–unlimited. |
| `eventLink.category` | Required | string | Length 1–unlimited. |
| `eventLink.role` | Optional | string | Length 1–unlimited. |
| `eventLink.interest` | Optional | string | Length 1–unlimited. |
| `eventLink.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `eventLink.interests[]` | Array item | string | Length 1–unlimited. |
| `eventLink.intent` | Optional | string | Length 1–unlimited. |
| `eventLink.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `displayDate` | Optional | string | — |
| `displayTime` | Optional | string | — |
| `displayWeekday` | Optional | string | — |
| `calendarLabel` | Optional | string | — |
| `eventLabel` | Optional | string | — |
| `contentStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |
| `headingStyles` | Optional | object or null | — |
| `labelStylesInline` | Build-supplied | string | Generated during rendering; omit from authored source. |
| `headingStylesInline` | Build-supplied | string | Generated during rendering; omit from authored source. |
| `linkStylesInline` | Build-supplied | string | Generated during rendering; omit from authored source. |

**Example 1 with gradient, background color, content inset**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    description: <p>Example Description content.</p>
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    id: example-id
    slug: example-item
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    start: 2026-01-01T10:00:00-08:00
    date: 2026-01-01
    endsAt: 2026-01-01T11:00:00-08:00
    end: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    duration: 60
    timezone: America/Los_Angeles
    location: Example Location
    url: https://nearfuturelaboratory.com
    link:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    eventUrl:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    calendarLabel: Example Calendar label
    eventLabel: Example Event label
    contentStyles: {}
    linkStyles: {}
    headingStyles: {}
```

**Example 2 with gradient, background color, content inset**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    description: <p>Example Description content.</p>
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    id: example-id
    slug: example-item
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    start: 2026-01-01T10:00:00-08:00
    date: 2026-01-01
    endsAt: 2026-01-01T11:00:00-08:00
    end: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    duration: 60
    timezone: America/Los_Angeles
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    link:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    eventUrl:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    calendarLabel: Example Calendar label
    eventLabel: Example Event label
    contentStyles: {}
    linkStyles: {}
    headingStyles: {}
```

**Example 3 with gradient, background color, content inset**

```yaml
sections:
  - type: calendar_event
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    id: example-id
    slug: example-item
    eyebrow: Example Eyebrow
    title: Field Notes
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    start: 2026-01-01T10:00:00-08:00
    date: 2026-01-01
    endsAt: 2026-01-01T11:00:00-08:00
    end: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    duration: 60
    timezone: America/Los_Angeles
    location: Example Location
    description: <p>Example Description content.</p>
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests:
        - Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    link:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests:
        - Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    eventUrl:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests:
        - Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests:
        - Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests:
        - Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    calendarLabel: Example Calendar label
    eventLabel: Example Event label
    contentStyles: {}
    linkStyles: {}
    headingStyles: {}
```

**Example 4**

```yaml
sections:
  - type: calendar_event
    link: https://nearfuturelaboratory.com
```

**Example 5**

```yaml
sections:
  - type: calendar_event
    eventUrl: https://nearfuturelaboratory.com
```

**Example 6**

```yaml
sections:
  - type: calendar_event
    calendarLink: https://nearfuturelaboratory.com
```

**Example 7**

```yaml
sections:
  - type: calendar_event
    eventLink: https://nearfuturelaboratory.com
```

### `speculative-job`

Add a job card by its `company/role` source reference. The build resolves the live URL and card content.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Surface styles for a speculative job section or card. containerStyles controls the shared background and the space around each listing. Section cardStyles supplies inner card defaults. Item cardStyles can override them. backgroundColor accepts a solid CSS color or gradient, with an optional backgroundGradient enhancement. |
| `containerStyles.backgroundColor` | Optional | string | Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `containerStyles.padding` | Optional | string | In containerStyles, sets the padding around each job, with 15px 0 as the default. In cardStyles, sets padding inside the copy area, with 24px 0 as the default. Quoted values such as '8px 0' give explicit zero side padding. Pattern `^[^;{}<>]+$`. |
| `containerStyles.paddingTop` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `containerStyles.paddingRight` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `containerStyles.paddingBottom` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `containerStyles.paddingLeft` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `containerStyles.border` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `containerStyles.borderRadius` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"speculative-job"` | — |
| `title` | Optional | string | Length 1–unlimited. |
| `section_label` | Optional | string | Length 1–unlimited. |
| `cardStyles` | Optional | object or null | Default inner styles for all job cards in this section. An item's cardStyles can override these values. |
| `cardStyles.backgroundColor` | Optional | string | Length 1–unlimited. |
| `cardStyles.backgroundGradient` | Optional | string | Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `cardStyles.contentPadding` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `cardStyles.padding` | Optional | string | In containerStyles, sets the padding around each job, with 15px 0 as the default. In cardStyles, sets padding inside the copy area, with 24px 0 as the default. Quoted values such as '8px 0' give explicit zero side padding. Pattern `^[^;{}<>]+$`. |
| `cardStyles.paddingTop` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `cardStyles.paddingRight` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `cardStyles.paddingBottom` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `cardStyles.paddingLeft` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `cardStyles.border` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `cardStyles.borderRadius` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `items[].jobRef` | Required | string | Canonical Editorial job reference. Markdown and JSON builds resolve role copy and the active registered public destination before rendering. Missing, draft, unpublished, or incomplete jobs block output. Pattern `^[^/]+/[^/]+$`. |
| `items[].imageCaption` | Optional | string | Optional caption below the resolved job image. Default `""`. |
| `items[].logoCaption` | Optional | string | Optional caption below the resolved company logo. Default `""`. |
| `items[].cardStyles` | Optional | object or null | Surface styles for a speculative job section or card. containerStyles controls the shared background and the space around each listing. Section cardStyles supplies inner card defaults. Item cardStyles can override them. backgroundColor accepts a solid CSS color or gradient, with an optional backgroundGradient enhancement. |
| `items[].cardStyles.backgroundColor` | Optional | string | Length 1–unlimited. |
| `items[].cardStyles.backgroundGradient` | Optional | string | Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `items[].cardStyles.contentPadding` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `items[].cardStyles.padding` | Optional | string | In containerStyles, sets the padding around each job, with 15px 0 as the default. In cardStyles, sets padding inside the copy area, with 24px 0 as the default. Quoted values such as '8px 0' give explicit zero side padding. Pattern `^[^;{}<>]+$`. |
| `items[].cardStyles.paddingTop` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `items[].cardStyles.paddingRight` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `items[].cardStyles.paddingBottom` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `items[].cardStyles.paddingLeft` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `items[].cardStyles.border` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `items[].cardStyles.borderRadius` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `items[].contentStyles` | Optional | object | — |
| `items[].contentStyles.*` | Map value | string or number or boolean or null | — |
| `items[].kicker` | Optional | string | — |
| `items[].headline` | Optional | string | — |
| `items[].lede` | Optional | string | — |
| `items[].cta_label` | Optional | string | — |
| `items[].sponsor` | Optional | string | — |
| `items[].companyLogo` | Optional | object or null | — |
| `items[].companyLogo.url` | Required | string | Hosted logo image source. Click tracking uses the separate job link field. Format `uri`. |
| `items[].companyLogo.altText` | Required | string | Length 1–unlimited. |
| `items[].link` | Optional | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `items[].link.href` | Optional | string | Format `uri`. |
| `items[].link.url` | Optional | string | Format `uri`. |
| `items[].link.label` | Optional | string | Length 1–unlimited. |
| `items[].link.category` | Required | string | Length 1–unlimited. |
| `items[].link.role` | Optional | string | Length 1–unlimited. |
| `items[].link.interest` | Optional | string | Length 1–unlimited. |
| `items[].link.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `items[].link.interests[]` | Array item | string | Length 1–unlimited. |
| `items[].link.intent` | Optional | string | Length 1–unlimited. |
| `items[].link.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `items[].media` | Optional | object or null | — |
| `items[].media.src` | Required | string | Format `uri`. |
| `items[].media.altText` | Required | string | Length 1–unlimited. |
| `items[].media.width` | Optional | number | — |
| `items[].media.height` | Optional | number | — |
| `items[].media.aspectRatio` | Optional | string | Length 1–unlimited. |

**Example 1 with gradient, background color, content inset**

```yaml
sections:
  - type: speculative-job
    title: Field Notes
    items:
      - link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        jobRef: fdaa/platform-counter-inference-analyst
        imageCaption: ""
        logoCaption: ""
        cardStyles:
          backgroundColor: "#ffffff"
          backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
          contentPadding: 16px
          padding: 16px
          paddingTop: 16px
          paddingRight: 16px
          paddingBottom: 16px
          paddingLeft: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        contentStyles: {}
        kicker: Example Kicker
        headline: Field Notes
        lede: Example Lede
        cta_label: Read more
        sponsor: Example Sponsor
        companyLogo:
          url: https://nearfuturelaboratory.com
          altText: Image description for accessibility
        media:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          altText: Image description for accessibility
          width: 600
          height: 400
          aspectRatio: 4 / 3
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
      padding: 16px
      paddingTop: 16px
      paddingRight: 16px
      paddingBottom: 16px
      paddingLeft: 16px
      border: "1px solid #d1d5db"
      borderRadius: 8px
    section_label: Example Section label
    cardStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
      padding: 16px
      paddingTop: 16px
      paddingRight: 16px
      paddingBottom: 16px
      paddingLeft: 16px
      border: "1px solid #d1d5db"
      borderRadius: 8px
```

**Example 2 with gradient, background color, content inset**

```yaml
sections:
  - type: speculative-job
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
      padding: 16px
      paddingTop: 16px
      paddingRight: 16px
      paddingBottom: 16px
      paddingLeft: 16px
      border: "1px solid #d1d5db"
      borderRadius: 8px
    title: Field Notes
    section_label: Example Section label
    cardStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
      padding: 16px
      paddingTop: 16px
      paddingRight: 16px
      paddingBottom: 16px
      paddingLeft: 16px
      border: "1px solid #d1d5db"
      borderRadius: 8px
    items:
      - jobRef: fdaa/platform-counter-inference-analyst
        imageCaption: ""
        logoCaption: ""
        cardStyles:
          backgroundColor: "#ffffff"
          backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
          contentPadding: 16px
          padding: 16px
          paddingTop: 16px
          paddingRight: 16px
          paddingBottom: 16px
          paddingLeft: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        contentStyles:
          color: "#17365d"
        kicker: Example Kicker
        headline: Field Notes
        lede: Example Lede
        cta_label: Read more
        sponsor: Example Sponsor
        companyLogo:
          url: https://nearfuturelaboratory.com
          altText: Image description for accessibility
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        media:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          altText: Image description for accessibility
          width: 600
          height: 400
          aspectRatio: 4 / 3
      - link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        jobRef: fdaa/platform-counter-inference-analyst
        imageCaption: ""
        logoCaption: ""
        cardStyles:
          backgroundColor: "#ffffff"
          backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
          contentPadding: 16px
          padding: 16px
          paddingTop: 16px
          paddingRight: 16px
          paddingBottom: 16px
          paddingLeft: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        contentStyles: {}
        kicker: Example Kicker
        headline: Field Notes
        lede: Example Lede
        cta_label: Read more
        sponsor: Example Sponsor
        companyLogo:
          url: https://nearfuturelaboratory.com
          altText: Image description for accessibility
        media:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          altText: Image description for accessibility
          width: 600
          height: 400
          aspectRatio: 4 / 3
      - jobRef: fdaa/platform-counter-inference-analyst
        link: https://nearfuturelaboratory.com
        imageCaption: ""
        logoCaption: ""
        cardStyles:
          backgroundColor: "#ffffff"
          backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
          contentPadding: 16px
          padding: 16px
          paddingTop: 16px
          paddingRight: 16px
          paddingBottom: 16px
          paddingLeft: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        contentStyles:
          color: "#17365d"
        kicker: Example Kicker
        headline: Field Notes
        lede: Example Lede
        cta_label: Read more
        sponsor: Example Sponsor
        companyLogo:
          url: https://nearfuturelaboratory.com
          altText: Image description for accessibility
        media:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          altText: Image description for accessibility
          width: 600
          height: 400
          aspectRatio: 4 / 3
```

**Example 3 with gradient, background color, content inset**

```yaml
sections:
  - type: speculative-job
    items:
      - jobRef: fdaa/platform-counter-inference-analyst
        imageCaption: ""
        logoCaption: ""
        cardStyles:
          backgroundColor: "#ffffff"
          backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
          contentPadding: 16px
          padding: 16px
          paddingTop: 16px
          paddingRight: 16px
          paddingBottom: 16px
          paddingLeft: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        contentStyles:
          color: "#17365d"
        kicker: Example Kicker
        headline: Field Notes
        lede: Example Lede
        cta_label: Read more
        sponsor: Example Sponsor
        companyLogo:
          url: https://nearfuturelaboratory.com
          altText: Image description for accessibility
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        media:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          altText: Image description for accessibility
          width: 600
          height: 400
          aspectRatio: 4 / 3
      - link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        jobRef: fdaa/platform-counter-inference-analyst
        imageCaption: ""
        logoCaption: ""
        cardStyles:
          backgroundColor: "#ffffff"
          backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
          contentPadding: 16px
          padding: 16px
          paddingTop: 16px
          paddingRight: 16px
          paddingBottom: 16px
          paddingLeft: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        contentStyles: {}
        kicker: Example Kicker
        headline: Field Notes
        lede: Example Lede
        cta_label: Read more
        sponsor: Example Sponsor
        companyLogo:
          url: https://nearfuturelaboratory.com
          altText: Image description for accessibility
        media:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          altText: Image description for accessibility
          width: 600
          height: 400
          aspectRatio: 4 / 3
      - jobRef: fdaa/platform-counter-inference-analyst
        link: https://nearfuturelaboratory.com
        imageCaption: ""
        logoCaption: ""
        cardStyles:
          backgroundColor: "#ffffff"
          backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
          contentPadding: 16px
          padding: 16px
          paddingTop: 16px
          paddingRight: 16px
          paddingBottom: 16px
          paddingLeft: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        contentStyles:
          color: "#17365d"
        kicker: Example Kicker
        headline: Field Notes
        lede: Example Lede
        cta_label: Read more
        sponsor: Example Sponsor
        companyLogo:
          url: https://nearfuturelaboratory.com
          altText: Image description for accessibility
        media:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          altText: Image description for accessibility
          width: 600
          height: 400
          aspectRatio: 4 / 3
```

### `section_article_group`

Group linked stories beneath an editorial heading. Give each article its own headline, image and caption, source link, and optional continuation.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Optional | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"section_article_group"` | — |
| `section_label` | Optional | string | Section heading text (e.g. 'Top News', 'World') |
| `articleContainerStyles` | Optional | object or null | Optional surface styles applied to every article card in this group. An individual article may override them with the same field. |
| `articleContainerStyles.backgroundColor` | Optional | string | Length 1–unlimited. |
| `articleContainerStyles.background` | Optional | string | Length 1–unlimited. |
| `articleContainerStyles.padding` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `articleContainerStyles.border` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `articleContainerStyles.borderRadius` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `articleContentStyles` | Optional | object or null | Optional inherited typography and text color for article kicker, headline, lede, and text body blocks. Article prose defaults to the same Georgia 18px/26px as intro prose, with the shared 17px/1.3 mobile lock. An individual article may override it with the same field. |
| `articleContentStyles.fontFamily` | Optional | string | Length 1–unlimited. |
| `articleContentStyles.fontSize` | Optional | string | Length 1–unlimited. |
| `articleContentStyles.lineHeight` | Optional | string | Length 1–unlimited. |
| `articleContentStyles.fontWeight` | Optional | string or number | — |
| `articleContentStyles.fontStyle` | Optional | string | — |
| `articleContentStyles.letterSpacing` | Optional | string | — |
| `articleContentStyles.textTransform` | Optional | string | — |
| `articleContentStyles.textAlign` | Optional | string | — |
| `articleContentStyles.color` | Optional | string | Length 1–unlimited. |
| `articleHeadingStyles` | Optional | object or null | Optional headline-specific typography and color for article cards. An individual article may override it with the same field. |
| `articleHeadingStyles.fontFamily` | Optional | string | Length 1–unlimited. |
| `articleHeadingStyles.fontSize` | Optional | string | Length 1–unlimited. |
| `articleHeadingStyles.lineHeight` | Optional | string | Length 1–unlimited. |
| `articleHeadingStyles.fontWeight` | Optional | string or number | — |
| `articleHeadingStyles.fontStyle` | Optional | string | — |
| `articleHeadingStyles.letterSpacing` | Optional | string | — |
| `articleHeadingStyles.textTransform` | Optional | string | — |
| `articleHeadingStyles.textAlign` | Optional | string | — |
| `articleHeadingStyles.color` | Optional | string | Length 1–unlimited. |
| `articleLinkStyles` | Optional | object or null | Optional link typography, color, and decoration for article cards and inline links in lede/body_blocks text. Inline prose links inherit the surrounding body font, size, and line height, with normal weight, #333, and underline. An individual article may override these styles with the same field. |
| `articleLinkStyles.fontFamily` | Optional | string | Length 1–unlimited. |
| `articleLinkStyles.fontSize` | Optional | string | Length 1–unlimited. |
| `articleLinkStyles.lineHeight` | Optional | string | Length 1–unlimited. |
| `articleLinkStyles.fontWeight` | Optional | string or number | — |
| `articleLinkStyles.fontStyle` | Optional | string | — |
| `articleLinkStyles.letterSpacing` | Optional | string | — |
| `articleLinkStyles.textTransform` | Optional | string | — |
| `articleLinkStyles.textAlign` | Optional | string | — |
| `articleLinkStyles.color` | Optional | string | Length 1–unlimited. |
| `articles` | Optional | array | Structured article rows rendered with the Near Future Laboratory Daily Headlines table layout and inline font styles. |
| `articles[]` | Array item | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `articles[].image` | Optional | object | — |
| `articles[].image.src` | Required | string | Format `uri`. Pattern `^https?://`. |
| `articles[].image.alt` | Optional | string | — |
| `articles[].image.caption` | Optional | string | Optional plain-text caption below the image. Default `""`. |
| `articles[].href` | Optional | string | Optional legacy article URL. Prefer link for new content. Omit both href and link for a non-interactive article card. |
| `articles[].link` | Optional | see alternatives / string / object | Optional tracked article URL. Omit both link and href for a non-interactive article card. The schema allows additional keys. Use only keys the template or builder supports. |
| `articles[].link.href` | Optional | string | Format `uri`. |
| `articles[].link.url` | Optional | string | Format `uri`. |
| `articles[].link.label` | Optional | string | Length 1–unlimited. |
| `articles[].link.category` | Required | string | Length 1–unlimited. |
| `articles[].link.role` | Optional | string | Length 1–unlimited. |
| `articles[].link.interest` | Optional | string | Length 1–unlimited. |
| `articles[].link.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `articles[].link.interests[]` | Array item | string | Length 1–unlimited. |
| `articles[].link.intent` | Optional | string | Length 1–unlimited. |
| `articles[].link.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `articles[].image_src` | Optional | string | Thumbnail image URL |
| `articles[].image_alt` | Optional | string | Thumbnail alt text |
| `articles[].image_caption` | Optional | string | Optional caption below this article’s image in both row and feature layouts. Default `""`. |
| `articles[].article_layout` | Optional | `"row"`, `"feature"` | Optional presentation override. row (default) places the image right of copy on wide screens and above it on mobile, with any CTA after the copy; feature renders a full-width image above the copy at every width. |
| `articles[].articleContainerStyles` | Optional | object or null | Optional surface styles for this article only, overriding the section articleContainerStyles. |
| `articles[].articleContainerStyles.backgroundColor` | Optional | string | Length 1–unlimited. |
| `articles[].articleContainerStyles.background` | Optional | string | Length 1–unlimited. |
| `articles[].articleContainerStyles.padding` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `articles[].articleContainerStyles.border` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `articles[].articleContainerStyles.borderRadius` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `articles[].articleContentStyles` | Optional | object or null | Optional typography and text color for this article only, overriding the section articleContentStyles. |
| `articles[].articleContentStyles.fontFamily` | Optional | string | Length 1–unlimited. |
| `articles[].articleContentStyles.fontSize` | Optional | string | Length 1–unlimited. |
| `articles[].articleContentStyles.lineHeight` | Optional | string | Length 1–unlimited. |
| `articles[].articleContentStyles.fontWeight` | Optional | string or number | — |
| `articles[].articleContentStyles.fontStyle` | Optional | string | — |
| `articles[].articleContentStyles.letterSpacing` | Optional | string | — |
| `articles[].articleContentStyles.textTransform` | Optional | string | — |
| `articles[].articleContentStyles.textAlign` | Optional | string | — |
| `articles[].articleContentStyles.color` | Optional | string | Length 1–unlimited. |
| `articles[].articleHeadingStyles` | Optional | object or null | Optional headline typography and color for this article only, overriding the section articleHeadingStyles. |
| `articles[].articleHeadingStyles.fontFamily` | Optional | string | Length 1–unlimited. |
| `articles[].articleHeadingStyles.fontSize` | Optional | string | Length 1–unlimited. |
| `articles[].articleHeadingStyles.lineHeight` | Optional | string | Length 1–unlimited. |
| `articles[].articleHeadingStyles.fontWeight` | Optional | string or number | — |
| `articles[].articleHeadingStyles.fontStyle` | Optional | string | — |
| `articles[].articleHeadingStyles.letterSpacing` | Optional | string | — |
| `articles[].articleHeadingStyles.textTransform` | Optional | string | — |
| `articles[].articleHeadingStyles.textAlign` | Optional | string | — |
| `articles[].articleHeadingStyles.color` | Optional | string | Length 1–unlimited. |
| `articles[].articleLinkStyles` | Optional | object or null | Optional link typography, color, and decoration for this article, including inline links in lede/body_blocks text, overriding the section articleLinkStyles. |
| `articles[].articleLinkStyles.fontFamily` | Optional | string | Length 1–unlimited. |
| `articles[].articleLinkStyles.fontSize` | Optional | string | Length 1–unlimited. |
| `articles[].articleLinkStyles.lineHeight` | Optional | string | Length 1–unlimited. |
| `articles[].articleLinkStyles.fontWeight` | Optional | string or number | — |
| `articles[].articleLinkStyles.fontStyle` | Optional | string | — |
| `articles[].articleLinkStyles.letterSpacing` | Optional | string | — |
| `articles[].articleLinkStyles.textTransform` | Optional | string | — |
| `articles[].articleLinkStyles.textAlign` | Optional | string | — |
| `articles[].articleLinkStyles.color` | Optional | string | Length 1–unlimited. |
| `articles[].kicker` | Optional | string | Optional byline, columnist name, or article label shown above the headline |
| `articles[].headline` | Required | string | Article headline |
| `articles[].lede` | Optional | string | Article summary/deck text, accepting plain text or paragraph HTML in a styled block container. Uses the same body typography as intro prose and article text body blocks unless articleContentStyles overrides it. |
| `articles[].body_blocks` | Optional | array | Ordered text, image, and inventory-backed ad blocks rendered after the optional lede. Text blocks share the intro and lede body typography, including the mobile font lock. Keep the cover in image_src. Items 1–unlimited. |
| `articles[].body_blocks[]` | Array item | see alternatives / object | Inventory-backed ads rendered in the order supplied in items. Each item names an adId from nfl-editorial/src/content/ads.json. The shared card supports live endorsement text above the original image. Unendorsed composed snapshots retain their own chrome. Commerce uses Compact Band with the original image, live logo and price, optional rating strip, then sponsor. The schema allows additional keys. Use only keys the template or builder supports. |
| `articles[].body_blocks[].type` | Required | `"text"` / `"image"` / `"ad-block"` | — |
| `articles[].body_blocks[].html` | Required | string | Length 1–unlimited. |
| `articles[].body_blocks[].image` | Optional | see alternatives / object | — |
| `articles[].body_blocks[].image.src` | Required | string | Format `uri`. Pattern `^https?://`. |
| `articles[].body_blocks[].image.alt` | Required | string | Pattern `\S`. Length 1–unlimited. |
| `articles[].body_blocks[].image.caption` | Optional | string | Optional plain-text caption below the image. Default `""`. |
| `articles[].body_blocks[].image_src` | Optional | string | Format `uri`. Pattern `^https?://`. |
| `articles[].body_blocks[].image_alt` | Optional | string | Pattern `\S`. Length 1–unlimited. |
| `articles[].body_blocks[].image_caption` | Optional | string | Optional plain-text caption below the image. Default `""`. |
| `articles[].body_blocks[].src` | Optional | string | Format `uri`. Pattern `^https?://`. |
| `articles[].body_blocks[].alt` | Optional | string | Length 1–unlimited. |
| `articles[].body_blocks[].caption` | Optional | string | — |
| `articles[].body_blocks[].title` | Optional | string | Optional section title. If omitted, the inventory ad title may be promoted during hydration. |
| `articles[].body_blocks[].description` | Optional | string | Optional issue-specific context rendered above the ad card. |
| `articles[].body_blocks[].show_bottom_rule` | Optional | boolean | Render the light divider after the ad card. Defaults to true when omitted. |
| `articles[].body_blocks[].show_top_rule` | Optional | boolean | Render the light divider before the ad card. Defaults to true when omitted; set false when the preceding section already owns the boundary. |
| `articles[].body_blocks[].items` | Required | array | Items 1–unlimited. |
| `articles[].body_blocks[].items[]` | Array item | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `articles[].body_blocks[].items[].adId` | Required | string | Ad inventory id from nfl-editorial/src/content/ads.json. Hydrated destinations use the sponsor tracking category unless the placement supplies an explicit category. A linked media-only image without copy, a sponsor, or a link label appears without an automatic “Learn more” footer. |
| `articles[].body_blocks[].items[].label` | Compatibility | string | Optional issue-specific label override. |
| `articles[].body_blocks[].items[].readMoreText` | Compatibility | string | Optional CTA label override. |
| `articles[].body_blocks[].items[].imageCaption` | Optional | string | Optional issue-specific caption below the ad image. Default `""`. |
| `articles[].body_blocks[].items[].hideAdFooter` | Optional | boolean | Hide the sponsor and text link below the image while retaining the image link. When the ad has no other card content, display its complete image without an added border, shadow, or inset. |
| `articles[].body_blocks[].items[].adRenderMode` | Optional | `"snapshot"`, `"legacy"` | Use snapshot to embed the canonical hosted ad snapshot for media-only interstitials. Other ads retain the normal hydrated layout when omitted; live Compact Band commerce ads keep their existing presentation. |
| `articles[].body_blocks[].items[].adSnapshotPreset` | Optional | `"native"`, `"1x1"`, `"4x5"`, `"9x16"` | Snapshot composition to request when adRenderMode is snapshot. Defaults to the inventory article preset, then native. |
| `articles[].body_blocks[].items[].commerceLockup` | Compatibility | boolean | Legacy input retained for compatibility. Hydrated commerce ads use Compact Band and preserve the original image. |
| `articles[].more_link` | Optional | object | Optional normal underlined text link rendered after this article and all its body_blocks, before the next article. Its destination is independent of the article primary link. The schema allows additional keys. Use only keys the template or builder supports. |
| `articles[].more_link.href` | Optional | string | Legacy follow-up URL. Prefer link for new content. |
| `articles[].more_link.link` | Optional | see alternatives / string / object | Tracked destination for the follow-up text link. The schema allows additional keys. Use only keys the template or builder supports. |
| `articles[].more_link.link.href` | Optional | string | Format `uri`. |
| `articles[].more_link.link.url` | Optional | string | Format `uri`. |
| `articles[].more_link.link.label` | Optional | string | Length 1–unlimited. |
| `articles[].more_link.link.category` | Required | string | Length 1–unlimited. |
| `articles[].more_link.link.role` | Optional | string | Length 1–unlimited. |
| `articles[].more_link.link.interest` | Optional | string | Length 1–unlimited. |
| `articles[].more_link.link.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `articles[].more_link.link.interests[]` | Array item | string | Length 1–unlimited. |
| `articles[].more_link.link.intent` | Optional | string | Length 1–unlimited. |
| `articles[].more_link.link.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `articles[].more_link.label` | Required | string | Visible text for the follow-up link. Pattern `\S`. Length 1–unlimited. |
| `articles[].cta_label` | Optional | string | Optional visual CTA pill text. It remains visible as non-interactive text when the article has no link or href. |
| `show_bottom_rule` | Optional | boolean | Render the bottom divider used before a following 'See more' link |
| `more_link` | Optional | object | Optional section-level follow-up text link rendered after all article rows. Articles can also carry their own more_link. The schema allows additional keys. Use only keys the template or builder supports. |
| `more_link.href` | Optional | string | Legacy follow-up URL. Prefer link for new content. |
| `more_link.link` | Optional | see alternatives / string / object | Tracked destination for the follow-up text link. The schema allows additional keys. Use only keys the template or builder supports. |
| `more_link.link.href` | Optional | string | Format `uri`. |
| `more_link.link.url` | Optional | string | Format `uri`. |
| `more_link.link.label` | Optional | string | Length 1–unlimited. |
| `more_link.link.category` | Required | string | Length 1–unlimited. |
| `more_link.link.role` | Optional | string | Length 1–unlimited. |
| `more_link.link.interest` | Optional | string | Length 1–unlimited. |
| `more_link.link.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `more_link.link.interests[]` | Array item | string | Length 1–unlimited. |
| `more_link.link.intent` | Optional | string | Length 1–unlimited. |
| `more_link.link.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `more_link.label` | Required | string | Visible text for the follow-up link. Pattern `\S`. Length 1–unlimited. |
| `articles_html` | Optional | string | Legacy fallback: full rendered HTML for all article rows within the section (HTML allowed) |

**Example 1 with gradient, background color, content inset**

```yaml
sections:
  - type: section_article_group
    articles:
      - link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        href: https://nearfuturelaboratory.com
        image_src: https://fpoimg.com/800x600?text=Image%20src&bg_color=e6e6e6&text_color=4FAAAA
        image_alt: Image description for accessibility
        image_caption: ""
        article_layout: row
        articleContainerStyles:
          backgroundColor: "#ffffff"
          background: "#ffffff"
          padding: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        articleContentStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleHeadingStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleLinkStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        kicker: Optional byline, columnist name, or article label shown above the headline
        headline: Article headline
        lede: Article summary/deck text
        body_blocks:
          - type: text
            html: <p>Farm equipment is being readied for prototyping.</p>
          - type: image
            src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/eb19c79c-cd36-4d0b-35eb-42ffec7e0400/full?format=webp
            alt: A man uses a light pen beside a CRT showing a combine harvester design.
            caption: A combine harvester design on a CRT.
          - type: text
            html: <p>The investigation continues at the farm operating base.</p>
        more_link:
          href: https://nearfuturelaboratory.com
          link:
            href: https://nearfuturelaboratory.com
            url: https://nearfuturelaboratory.com
            label: Read the field notes
            category: Example Category
            role: Example Role
            interest: Example Interest
            interests: Example Interests
            intent: Example Intent
            sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
          label: Visible text for the section-level follow-up link
        cta_label: Read more
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    section_label: Section heading text (e.g. 'Top News', 'World')
    articleContainerStyles:
      backgroundColor: "#ffffff"
      background: "#ffffff"
      padding: 16px
      border: "1px solid #d1d5db"
      borderRadius: 8px
    articleContentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      fontWeight: 16
      fontStyle: normal
      letterSpacing: "0"
      textTransform: none
      textAlign: left
      color: "#111111"
    articleHeadingStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      fontWeight: "400"
      fontStyle: normal
      letterSpacing: "0"
      textTransform: none
      textAlign: left
      color: "#111111"
    articleLinkStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      fontWeight: "400"
      fontStyle: normal
      letterSpacing: "0"
      textTransform: none
      textAlign: left
      color: "#111111"
    show_bottom_rule: false
    more_link:
      href: https://nearfuturelaboratory.com
      link:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
      label: Visible text for the section-level follow-up link
    articles_html: <p>Example Articles content.</p>
```

**Example 2 with gradient, background color, content inset**

```yaml
sections:
  - type: section_article_group
    articles:
      - link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        href: https://nearfuturelaboratory.com
        image_src: https://fpoimg.com/800x600?text=Image%20src&bg_color=e6e6e6&text_color=4FAAAA
        image_alt: Image description for accessibility
        image_caption: ""
        article_layout: row
        articleContainerStyles:
          backgroundColor: "#ffffff"
          background: "#ffffff"
          padding: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        articleContentStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleHeadingStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleLinkStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        kicker: Optional byline, columnist name, or article label shown above the headline
        headline: Article headline
        lede: Article summary/deck text
        body_blocks:
          - type: text
            html: <p>Farm equipment is being readied for prototyping.</p>
          - type: image
            src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/eb19c79c-cd36-4d0b-35eb-42ffec7e0400/full?format=webp
            alt: A man uses a light pen beside a CRT showing a combine harvester design.
            caption: A combine harvester design on a CRT.
          - type: text
            html: <p>The investigation continues at the farm operating base.</p>
        more_link:
          href: https://nearfuturelaboratory.com
          link:
            href: https://nearfuturelaboratory.com
            url: https://nearfuturelaboratory.com
            label: Read the field notes
            category: Example Category
            role: Example Role
            interest: Example Interest
            interests: Example Interests
            intent: Example Intent
            sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
          label: Visible text for the section-level follow-up link
        cta_label: Read more
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    section_label: Section heading text (e.g. 'Top News', 'World')
    articleContainerStyles:
      backgroundColor: "#ffffff"
      background: "#ffffff"
      padding: 16px
      border: "1px solid #d1d5db"
      borderRadius: 8px
    articleContentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      fontWeight: "400"
      fontStyle: normal
      letterSpacing: "0"
      textTransform: none
      textAlign: left
      color: "#111111"
    articleHeadingStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      fontWeight: "400"
      fontStyle: normal
      letterSpacing: "0"
      textTransform: none
      textAlign: left
      color: "#111111"
    articleLinkStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      fontWeight: "400"
      fontStyle: normal
      letterSpacing: "0"
      textTransform: none
      textAlign: left
      color: "#111111"
    show_bottom_rule: false
    more_link:
      href: https://nearfuturelaboratory.com
      link:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
      label: Visible text for the section-level follow-up link
    articles_html: <p>Example Articles content.</p>
```

**Example 3 with gradient, background color, content inset**

```yaml
sections:
  - type: section_article_group
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    section_label: Section heading text (e.g. 'Top News', 'World')
    articleContainerStyles:
      backgroundColor: "#ffffff"
      background: "#ffffff"
      padding: 16px
      border: "1px solid #d1d5db"
      borderRadius: 8px
    articleContentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      fontWeight: "400"
      fontStyle: normal
      letterSpacing: "0"
      textTransform: none
      textAlign: left
      color: "#111111"
    articleHeadingStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      fontWeight: "400"
      fontStyle: normal
      letterSpacing: "0"
      textTransform: none
      textAlign: left
      color: "#111111"
    articleLinkStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      fontWeight: "400"
      fontStyle: normal
      letterSpacing: "0"
      textTransform: none
      textAlign: left
      color: "#111111"
    articles:
      - headline: Article headline
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        href: https://nearfuturelaboratory.com
        image_src: https://fpoimg.com/800x600?text=Image%20src&bg_color=e6e6e6&text_color=4FAAAA
        image_alt: Image description for accessibility
        image_caption: ""
        article_layout: row
        articleContainerStyles:
          backgroundColor: "#ffffff"
          background: "#ffffff"
          padding: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        articleContentStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleHeadingStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleLinkStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        kicker: Optional byline, columnist name, or article label shown above the headline
        lede: Article summary/deck text
        body_blocks:
          - type: ad-block
            title: Field Notes
            description: <p>Example Description content.</p>
            show_bottom_rule: false
            show_top_rule: false
            items:
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: false
                adRenderMode: snapshot
                adSnapshotPreset: native
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: true
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: false
                adRenderMode: legacy
          - image:
              src: https://example.com/studio.jpg
              alt: A drafting table beside an open studio window.
              caption: ""
            type: image
          - type: image
            src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/eb19c79c-cd36-4d0b-35eb-42ffec7e0400/full?format=webp
            alt: A man uses a light pen beside a CRT showing a combine harvester design.
            caption: A combine harvester design on a CRT.
          - image_src: https://example.com/studio.jpg
            image_alt: A drafting table beside an open studio window.
            type: image
            image_caption: ""
          - type: text
            html: <p>Farm equipment is being readied for prototyping.</p>
          - type: ad-block
            items:
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: false
                adRenderMode: snapshot
                adSnapshotPreset: native
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: true
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: false
                adRenderMode: legacy
            title: Field Notes
            description: <p>Example Description content.</p>
            show_bottom_rule: true
          - type: ad-block
            items:
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: false
                adRenderMode: snapshot
                adSnapshotPreset: native
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: true
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: false
                adRenderMode: legacy
            title: Field Notes
            description: <p>Example Description content.</p>
            show_bottom_rule: false
            show_top_rule: true
        more_link:
          href: https://nearfuturelaboratory.com
          link:
            href: https://nearfuturelaboratory.com
            url: https://nearfuturelaboratory.com
            label: Read the field notes
            category: Example Category
            role: Example Role
            interest: Example Interest
            interests:
              - Example Interests
            intent: Example Intent
            sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
          label: Visible text for the section-level follow-up link
        cta_label: Read more
      - headline: Article headline
        image:
          src: https://example.com/studio.jpg
          alt: A drafting table beside an open studio window.
          caption: ""
      - link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        href: https://nearfuturelaboratory.com
        image_src: https://fpoimg.com/800x600?text=Image%20src&bg_color=e6e6e6&text_color=4FAAAA
        image_alt: Image description for accessibility
        image_caption: ""
        article_layout: row
        articleContainerStyles:
          backgroundColor: "#ffffff"
          background: "#ffffff"
          padding: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        articleContentStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleHeadingStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleLinkStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        kicker: Optional byline, columnist name, or article label shown above the headline
        headline: Article headline
        lede: Article summary/deck text
        body_blocks:
          - type: text
            html: <p>Farm equipment is being readied for prototyping.</p>
          - type: image
            src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/eb19c79c-cd36-4d0b-35eb-42ffec7e0400/full?format=webp
            alt: A man uses a light pen beside a CRT showing a combine harvester design.
            caption: A combine harvester design on a CRT.
          - type: text
            html: <p>The investigation continues at the farm operating base.</p>
        more_link:
          href: https://nearfuturelaboratory.com
          link:
            href: https://nearfuturelaboratory.com
            url: https://nearfuturelaboratory.com
            label: Read the field notes
            category: Example Category
            role: Example Role
            interest: Example Interest
            interests: Example Interests
            intent: Example Intent
            sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
          label: Visible text for the section-level follow-up link
        cta_label: Read more
      - headline: Article headline
        link: https://nearfuturelaboratory.com
        href: https://nearfuturelaboratory.com
        image_src: https://fpoimg.com/800x600?text=Image%20src&bg_color=e6e6e6&text_color=4FAAAA
        image_alt: Image description for accessibility
        image_caption: ""
        article_layout: row
        articleContainerStyles:
          backgroundColor: "#ffffff"
          background: "#ffffff"
          padding: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        articleContentStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleHeadingStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleLinkStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        kicker: Optional byline, columnist name, or article label shown above the headline
        lede: Article summary/deck text
        body_blocks:
          - type: text
            html: <p>Farm equipment is being readied for prototyping.</p>
          - type: image
            src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/eb19c79c-cd36-4d0b-35eb-42ffec7e0400/full?format=webp
            alt: A man uses a light pen beside a CRT showing a combine harvester design.
            caption: A combine harvester design on a CRT.
          - type: text
            html: <p>The investigation continues at the farm operating base.</p>
        more_link:
          href: https://nearfuturelaboratory.com
          link:
            href: https://nearfuturelaboratory.com
            url: https://nearfuturelaboratory.com
            label: Read the field notes
            category: Example Category
            role: Example Role
            interest: Example Interest
            interests: Example Interests
            intent: Example Intent
            sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
          label: Visible text for the section-level follow-up link
        cta_label: Read more
      - headline: Article headline
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        href: https://nearfuturelaboratory.com
        image_src: https://fpoimg.com/800x600?text=Image%20src&bg_color=e6e6e6&text_color=4FAAAA
        image_alt: Image description for accessibility
        image_caption: ""
        article_layout: feature
        articleContainerStyles:
          backgroundColor: "#ffffff"
          background: "#ffffff"
          padding: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        articleContentStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleHeadingStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleLinkStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        kicker: Optional byline, columnist name, or article label shown above the headline
        lede: Article summary/deck text
        body_blocks:
          - type: text
            html: <p>Farm equipment is being readied for prototyping.</p>
          - type: image
            src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/eb19c79c-cd36-4d0b-35eb-42ffec7e0400/full?format=webp
            alt: A man uses a light pen beside a CRT showing a combine harvester design.
            caption: A combine harvester design on a CRT.
          - type: text
            html: <p>The investigation continues at the farm operating base.</p>
        more_link:
          href: https://nearfuturelaboratory.com
          link:
            href: https://nearfuturelaboratory.com
            url: https://nearfuturelaboratory.com
            label: Read the field notes
            category: Example Category
            role: Example Role
            interest: Example Interest
            interests: Example Interests
            intent: Example Intent
            sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
          label: Visible text for the section-level follow-up link
        cta_label: Read more
      - headline: Article headline
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        href: https://nearfuturelaboratory.com
        image_src: https://fpoimg.com/800x600?text=Image%20src&bg_color=e6e6e6&text_color=4FAAAA
        image_alt: Image description for accessibility
        image_caption: ""
        article_layout: row
        articleContainerStyles:
          backgroundColor: "#ffffff"
          background: "#ffffff"
          padding: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        articleContentStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: 16
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleHeadingStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleLinkStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        kicker: Optional byline, columnist name, or article label shown above the headline
        lede: Article summary/deck text
        body_blocks:
          - type: text
            html: <p>Farm equipment is being readied for prototyping.</p>
          - type: image
            src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/eb19c79c-cd36-4d0b-35eb-42ffec7e0400/full?format=webp
            alt: A man uses a light pen beside a CRT showing a combine harvester design.
            caption: A combine harvester design on a CRT.
          - type: text
            html: <p>The investigation continues at the farm operating base.</p>
        more_link:
          href: https://nearfuturelaboratory.com
          link:
            href: https://nearfuturelaboratory.com
            url: https://nearfuturelaboratory.com
            label: Read the field notes
            category: Example Category
            role: Example Role
            interest: Example Interest
            interests: Example Interests
            intent: Example Intent
            sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
          label: Visible text for the section-level follow-up link
        cta_label: Read more
      - headline: Article headline
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        href: https://nearfuturelaboratory.com
        image_src: https://fpoimg.com/800x600?text=Image%20src&bg_color=e6e6e6&text_color=4FAAAA
        image_alt: Image description for accessibility
        image_caption: ""
        article_layout: row
        articleContainerStyles:
          backgroundColor: "#ffffff"
          background: "#ffffff"
          padding: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        articleContentStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleHeadingStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: 16
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleLinkStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        kicker: Optional byline, columnist name, or article label shown above the headline
        lede: Article summary/deck text
        body_blocks:
          - type: text
            html: <p>Farm equipment is being readied for prototyping.</p>
          - type: image
            src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/eb19c79c-cd36-4d0b-35eb-42ffec7e0400/full?format=webp
            alt: A man uses a light pen beside a CRT showing a combine harvester design.
            caption: A combine harvester design on a CRT.
          - type: text
            html: <p>The investigation continues at the farm operating base.</p>
        more_link:
          href: https://nearfuturelaboratory.com
          link:
            href: https://nearfuturelaboratory.com
            url: https://nearfuturelaboratory.com
            label: Read the field notes
            category: Example Category
            role: Example Role
            interest: Example Interest
            interests: Example Interests
            intent: Example Intent
            sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
          label: Visible text for the section-level follow-up link
        cta_label: Read more
      - headline: Article headline
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        href: https://nearfuturelaboratory.com
        image_src: https://fpoimg.com/800x600?text=Image%20src&bg_color=e6e6e6&text_color=4FAAAA
        image_alt: Image description for accessibility
        image_caption: ""
        article_layout: row
        articleContainerStyles:
          backgroundColor: "#ffffff"
          background: "#ffffff"
          padding: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        articleContentStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleHeadingStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleLinkStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: 16
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        kicker: Optional byline, columnist name, or article label shown above the headline
        lede: Article summary/deck text
        body_blocks:
          - type: text
            html: <p>Farm equipment is being readied for prototyping.</p>
          - type: image
            src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/eb19c79c-cd36-4d0b-35eb-42ffec7e0400/full?format=webp
            alt: A man uses a light pen beside a CRT showing a combine harvester design.
            caption: A combine harvester design on a CRT.
          - type: text
            html: <p>The investigation continues at the farm operating base.</p>
        more_link:
          href: https://nearfuturelaboratory.com
          link:
            href: https://nearfuturelaboratory.com
            url: https://nearfuturelaboratory.com
            label: Read the field notes
            category: Example Category
            role: Example Role
            interest: Example Interest
            interests: Example Interests
            intent: Example Intent
            sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
          label: Visible text for the section-level follow-up link
        cta_label: Read more
      - headline: Article headline
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        href: https://nearfuturelaboratory.com
        image_src: https://fpoimg.com/800x600?text=Image%20src&bg_color=e6e6e6&text_color=4FAAAA
        image_alt: Image description for accessibility
        image_caption: ""
        article_layout: row
        articleContainerStyles:
          backgroundColor: "#ffffff"
          background: "#ffffff"
          padding: 16px
          border: "1px solid #d1d5db"
          borderRadius: 8px
        articleContentStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleHeadingStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        articleLinkStyles:
          fontFamily: Arial, Helvetica, sans-serif
          fontSize: 16px
          lineHeight: "1.5"
          fontWeight: "400"
          fontStyle: normal
          letterSpacing: "0"
          textTransform: none
          textAlign: left
          color: "#111111"
        kicker: Optional byline, columnist name, or article label shown above the headline
        lede: Article summary/deck text
        body_blocks:
          - type: ad-block
            title: Field Notes
            description: <p>Example Description content.</p>
            show_bottom_rule: false
            show_top_rule: false
            items:
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: false
                adRenderMode: snapshot
                adSnapshotPreset: native
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: true
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: false
                adRenderMode: legacy
          - image:
              src: https://example.com/studio.jpg
              alt: A drafting table beside an open studio window.
              caption: ""
            type: image
          - type: image
            src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/eb19c79c-cd36-4d0b-35eb-42ffec7e0400/full?format=webp
            alt: A man uses a light pen beside a CRT showing a combine harvester design.
            caption: A combine harvester design on a CRT.
          - image_src: https://example.com/studio.jpg
            image_alt: A drafting table beside an open studio window.
            type: image
            image_caption: ""
          - type: text
            html: <p>Farm equipment is being readied for prototyping.</p>
          - type: ad-block
            items:
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: false
                adRenderMode: snapshot
                adSnapshotPreset: native
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: true
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: false
                adRenderMode: legacy
            title: Field Notes
            description: <p>Example Description content.</p>
            show_bottom_rule: true
          - type: ad-block
            items:
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: false
                adRenderMode: snapshot
                adSnapshotPreset: native
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: true
              - adId: the-manual-pb-interstitial-01
                imageCaption: ""
                hideAdFooter: false
                adRenderMode: legacy
            title: Field Notes
            description: <p>Example Description content.</p>
            show_bottom_rule: false
            show_top_rule: true
        more_link:
          link: https://nearfuturelaboratory.com
          label: Visible text for the section-level follow-up link
          href: https://nearfuturelaboratory.com
        cta_label: Read more
    show_bottom_rule: false
    more_link:
      href: https://nearfuturelaboratory.com
      link:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests:
          - Example Interests
        intent: Example Intent
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
      label: Visible text for the section-level follow-up link
    articles_html: <p>Example Articles content.</p>
```

**Example 4**

```yaml
sections:
  - type: section_article_group
    articleHeadingStyles:
      fontWeight: 16
```

**Example 5**

```yaml
sections:
  - type: section_article_group
    articleLinkStyles:
      fontWeight: 16
```

**Example 6 with divider settings**

```yaml
sections:
  - type: section_article_group
    show_bottom_rule: true
```

**Example 7**

```yaml
sections:
  - type: section_article_group
    more_link:
      link: https://nearfuturelaboratory.com
      label: Visible text for the section-level follow-up link
```

### `section_more_link`

Place this legacy standalone follow-up link immediately after its article group. For a new group, set `more_link` on the article group itself.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Optional | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"section_more_link"` | — |
| `link_href` | Optional | string | Legacy URL for the 'see more' link. Prefer link for new content. |
| `link` | Optional | see alternatives / string / object | Tracked URL for the 'see more' link The schema allows additional keys. Use only keys the template or builder supports. |
| `link.href` | Optional | string | Format `uri`. |
| `link.url` | Optional | string | Format `uri`. |
| `link.label` | Optional | string | Length 1–unlimited. |
| `link.category` | Required | string | Length 1–unlimited. |
| `link.role` | Optional | string | Length 1–unlimited. |
| `link.interest` | Optional | string | Length 1–unlimited. |
| `link.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `link.interests[]` | Array item | string | Length 1–unlimited. |
| `link.intent` | Optional | string | Length 1–unlimited. |
| `link.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `link_label` | Optional | string | Visible text of the link (e.g. 'See more world news') |

**Example 1 with gradient, background color, content inset**

```yaml
sections:
  - type: section_more_link
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    link_href: https://nearfuturelaboratory.com
    link: https://nearfuturelaboratory.com
    link_label: Visible text of the link (e.g. 'See more world news')
```

**Example 2 with gradient, background color, content inset**

```yaml
sections:
  - type: section_more_link
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    link_href: https://nearfuturelaboratory.com
    link:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    link_label: Visible text of the link (e.g. 'See more world news')
```

**Example 3 with gradient, background color, content inset**

```yaml
sections:
  - type: section_more_link
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    link_href: https://nearfuturelaboratory.com
    link:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests:
        - Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    link_label: Visible text of the link (e.g. 'See more world news')
```

### `inline_ad_block`

Place a legacy inline ad with separate label, desktop artwork, and mobile artwork. Use the inventory-driven `ad-block` for an inventory ad.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Optional | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"inline_ad_block"` | — |
| `label_src` | Optional | string | Small 'Ad' label image src |
| `ad_href` | Optional | string | Legacy URL the ad images link to. Prefer sponsorLink for new content. |
| `sponsorLink` | Optional | see alternatives / string / object | Tracked sponsor URL the ad images link to. The schema allows additional keys. Use only keys the template or builder supports. |
| `sponsorLink.href` | Optional | string | Format `uri`. |
| `sponsorLink.url` | Optional | string | Format `uri`. |
| `sponsorLink.label` | Optional | string | Length 1–unlimited. |
| `sponsorLink.category` | Required | string | Length 1–unlimited. |
| `sponsorLink.role` | Optional | string | Length 1–unlimited. |
| `sponsorLink.interest` | Optional | string | Length 1–unlimited. |
| `sponsorLink.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `sponsorLink.interests[]` | Array item | string | Length 1–unlimited. |
| `sponsorLink.intent` | Optional | string | Length 1–unlimited. |
| `sponsorLink.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `image_caption` | Optional | string | Optional caption shared by the desktop and mobile ad artwork. Default `""`. |
| `ad_src_desktop` | Optional | string | Desktop ad image src (600px) |
| `ad_src_mobile` | Optional | string | Mobile ad image src (480px) |

**Example 1 with gradient, background color, content inset**

```yaml
sections:
  - type: inline_ad_block
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    label_src: https://fpoimg.com/800x600?text=Label%20src&bg_color=e6e6e6&text_color=4FAAAA
    ad_href: https://nearfuturelaboratory.com
    sponsorLink: https://nearfuturelaboratory.com
    image_caption: ""
    ad_src_desktop: https://fpoimg.com/800x600?text=Ad%20src%20desktop&bg_color=e6e6e6&text_color=4FAAAA
    ad_src_mobile: https://fpoimg.com/800x600?text=Ad%20src%20mobile&bg_color=e6e6e6&text_color=4FAAAA
```

**Example 2 with gradient, background color, content inset**

```yaml
sections:
  - type: inline_ad_block
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    label_src: https://fpoimg.com/800x600?text=Label%20src&bg_color=e6e6e6&text_color=4FAAAA
    ad_href: https://nearfuturelaboratory.com
    sponsorLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    image_caption: ""
    ad_src_desktop: https://fpoimg.com/800x600?text=Ad%20src%20desktop&bg_color=e6e6e6&text_color=4FAAAA
    ad_src_mobile: https://fpoimg.com/800x600?text=Ad%20src%20mobile&bg_color=e6e6e6&text_color=4FAAAA
```

**Example 3 with gradient, background color, content inset**

```yaml
sections:
  - type: inline_ad_block
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    label_src: https://fpoimg.com/800x600?text=Label%20src&bg_color=e6e6e6&text_color=4FAAAA
    ad_href: https://nearfuturelaboratory.com
    sponsorLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests:
        - Example Interests
      intent: Example Intent
      sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    image_caption: ""
    ad_src_desktop: https://fpoimg.com/800x600?text=Ad%20src%20desktop&bg_color=e6e6e6&text_color=4FAAAA
    ad_src_mobile: https://fpoimg.com/800x600?text=Ad%20src%20mobile&bg_color=e6e6e6&text_color=4FAAAA
```

### `tracking_pixel_row`

Keep this legacy hidden pixel row only where the edition requires it. Use the authorized pixel markup.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Optional | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"tracking_pixel_row"` | — |
| `pixels_html` | Optional | string | Full HTML of all pixel <img> elements (HTML allowed) |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
sections:
  - type: tracking_pixel_row
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    pixels_html: <p>Example Pixels content.</p>
title: Field Notes
```

**Dispatch issue**

```yaml
sections:
  - type: tracking_pixel_row
title: Dispatch
```

**Weekly review issue**

```yaml
sections:
  - type: tracking_pixel_row
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    pixels_html: <p>Example Pixels content.</p>
title: Weekly Review
```

### `share_this`

Place the sharing callout after editorial content. A managed public issue uses its registered View Online destination.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Optional | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"share_this"` | — |
| `eyebrow` | Optional | string | Small uppercase label above the statement. Defaults to 'Share this issue'. |
| `statement` | Optional | string | One-line CTA statement. May include simple <em>/<strong>/<a> HTML. Defaults to a 'pass it along' line. |
| `email_label` | Optional | string | Label for the primary (solid) email button. Defaults to 'Forward by email'. |
| `email_href` | Optional | string | Optional override for the email button when online_url is available. If you omit this field, the build derives the mailto URL from online_url. |
| `online_label` | Optional | string | Label for the secondary (outline) button. Defaults to 'Open online →'. Both buttons are omitted when online_url is absent. |
| `online_url` | Optional | string | Optional public issue URL override for the Open online button and forward email. When omitted, the public build uses the masthead’s View Online destination or the canonical archive URL. |
| `background` | Optional | string | CSS background for the share bar; defaults to white. |
| `text_color` | Optional | string | CSS color for the statement copy. Defaults to '#333'. Honored in light mode; dark-mode flatten overrides it. |
| `eyebrow_color` | Optional | string | CSS color for the small uppercase eyebrow label. Defaults to '#555'. |
| `space_top` | Optional | number or string | Additional spacing in pixels; accepts zero, decimals, numeric strings, and px strings. Default `28`. Pattern `^(?:\d+(?:\.\d+)?\|\.\d+)(?:px)?$`. Range 0–open. |
| `space_bottom` | Optional | number or string | Additional spacing in pixels; accepts zero, decimals, numeric strings, and px strings. Default `28`. Pattern `^(?:\d+(?:\.\d+)?\|\.\d+)(?:px)?$`. Range 0–open. |

**Example 1 with gradient, background color, content inset**

```yaml
sections:
  - type: share_this
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    eyebrow: Small uppercase label above the statement. Defaults to 'Share this issue'.
    statement: One-line CTA statement. May include simple <em>/<strong>/<a> HTML. Defaults to a 'pass it along' line.
    email_label: Label for the primary (solid) email button. Defaults to 'Forward by email'.
    email_href: mailto:?subject=Newsletter&body=Check%20this%20out
    online_label: Label for the secondary (outline) button. Defaults to 'Open online →'. Button is omitted entirely if online_url is absent.
    online_url: https://nearfuturelaboratory.com
    background: "#ffffff"
    text_color: "#111111"
    eyebrow_color: "#111111"
    space_top: 28
    space_bottom: 28
```

**Example 2 with gradient, background color, content inset**

```yaml
sections:
  - type: share_this
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    eyebrow: Small uppercase label above the statement. Defaults to 'Share this issue'.
    statement: One-line CTA statement. May include simple <em>/<strong>/<a> HTML. Defaults to a 'pass it along' line.
    email_label: Label for the primary (solid) email button. Defaults to 'Forward by email'.
    email_href: mailto:?subject=Newsletter&body=Check%20this%20out
    online_label: Label for the secondary (outline) button. Defaults to 'Open online →'. Button is omitted entirely if online_url is absent.
    online_url: https://nearfuturelaboratory.com
    background: "#ffffff"
    text_color: "#111111"
    eyebrow_color: "#111111"
    space_top: 16px
    space_bottom: 28
```

**Example 3 with gradient, background color, content inset**

```yaml
sections:
  - type: share_this
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    eyebrow: Small uppercase label above the statement. Defaults to 'Share this issue'.
    statement: One-line CTA statement. May include simple <em>/<strong>/<a> HTML. Defaults to a 'pass it along' line.
    email_label: Label for the primary (solid) email button. Defaults to 'Forward by email'.
    email_href: mailto:?subject=Newsletter&body=Check%20this%20out
    online_label: Label for the secondary (outline) button. Defaults to 'Open online →'. Button is omitted entirely if online_url is absent.
    online_url: https://nearfuturelaboratory.com
    background: "#ffffff"
    text_color: "#111111"
    eyebrow_color: "#111111"
    space_top: 28
    space_bottom: 16px
```

### `inline_cta`

Place a callout with a primary action between sections. Add a secondary action, artwork, or button styling only where this template exposes it.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Optional | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"inline_cta"` | — |
| `renderFor` | Optional | `"public"`, `"preview"`, `"full"`, `"both"` | Edition visibility. Omit or use both to render in both editions; public and preview mean the public preview only. |
| `eyebrow` | Optional | string | Small uppercase label above the CTA statement. |
| `statement` | Optional | string | CTA statement. Simple inline HTML such as <em>, <strong>, and <a> is allowed. |
| `artwork` | Optional | object | Artwork for the platform export's captioned CTA graphic. |
| `artwork.src` | Required | string | Publicly hosted artwork URL. Format `uri`. Pattern `^https?://`. |
| `artwork.alt` | Required | string | Accessible description of the artwork. Pattern `\S`. |
| `primaryAction` | Required | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `primaryAction.label` | Required | string | — |
| `primaryAction.url` | Required | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `primaryAction.url.href` | Optional | string | Format `uri`. |
| `primaryAction.url.url` | Optional | string | Format `uri`. |
| `primaryAction.url.label` | Optional | string | Length 1–unlimited. |
| `primaryAction.url.category` | Required | string | Length 1–unlimited. |
| `primaryAction.url.role` | Optional | string | Length 1–unlimited. |
| `primaryAction.url.interest` | Optional | string | Length 1–unlimited. |
| `primaryAction.url.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `primaryAction.url.interests[]` | Array item | string | Length 1–unlimited. |
| `primaryAction.url.intent` | Optional | string | Length 1–unlimited. |
| `primaryAction.url.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `secondaryAction` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `secondaryAction.label` | Required | string | — |
| `secondaryAction.url` | Required | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `secondaryAction.url.href` | Optional | string | Format `uri`. |
| `secondaryAction.url.url` | Optional | string | Format `uri`. |
| `secondaryAction.url.label` | Optional | string | Length 1–unlimited. |
| `secondaryAction.url.category` | Required | string | Length 1–unlimited. |
| `secondaryAction.url.role` | Optional | string | Length 1–unlimited. |
| `secondaryAction.url.interest` | Optional | string | Length 1–unlimited. |
| `secondaryAction.url.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `secondaryAction.url.interests[]` | Array item | string | Length 1–unlimited. |
| `secondaryAction.url.intent` | Optional | string | Length 1–unlimited. |
| `secondaryAction.url.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `font_family` | Optional | string | Use mono, sans, or a CSS font-family stack such as Arial, Helvetica, sans-serif. Default `"mono"`. Length 1–unlimited. |
| `background` | Optional | string | CSS background color. |
| `text_color` | Optional | string | CSS color for the statement. |
| `eyebrow_color` | Optional | string | CSS color for the eyebrow. |
| `border_color` | Optional | string | CSS color for the full border on all four edges. |
| `border_width` | Optional | number or string | Border thickness in pixels. Zero removes the border. Accepts a nonnegative number, a numeric string, or a px string such as 32px. Default `1`. Pattern `^(?:\d+(?:\.\d+)?\|\.\d+)(?:px)?$`. Range 0–open. |
| `border_radius` | Optional | number or string | Corner radius in pixels. Zero gives square corners. Accepts a nonnegative number, a numeric string, or a px string such as 32px. Default `0`. Pattern `^(?:\d+(?:\.\d+)?\|\.\d+)(?:px)?$`. Range 0–open. |
| `button_background` | Optional | string | Primary button background color. |
| `button_text_color` | Optional | string | Primary button text color. |
| `button_border_color` | Optional | string | Primary button border color. |
| `secondary_button_background` | Optional | string | Secondary button background color. |
| `secondary_button_text_color` | Optional | string | Secondary button text color. |
| `secondary_button_border_color` | Optional | string | Secondary button border color. |
| `space_top` | Optional | number or string | Extra space above the card in pixels; added to any preceding section spacing. Zero removes this spacer. Accepts a nonnegative number, a numeric string, or a px string such as 32px. Default `28`. Pattern `^(?:\d+(?:\.\d+)?\|\.\d+)(?:px)?$`. Range 0–open. |
| `space_bottom` | Optional | number or string | Extra space below the card in pixels; added to any following section spacing. Zero removes this spacer. Accepts a nonnegative number, a numeric string, or a px string such as 32px. Default `28`. Pattern `^(?:\d+(?:\.\d+)?\|\.\d+)(?:px)?$`. Range 0–open. |

**Example 1 with gradient, background color, content inset**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url: https://nearfuturelaboratory.com
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    renderFor: public
    eyebrow: Small uppercase label above the CTA statement.
    statement: CTA statement. Simple inline HTML such as <em>, <strong>, and <a> is allowed.
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    font_family: mono
    background: "#ffffff"
    text_color: "#111111"
    eyebrow_color: "#111111"
    border_color: "#d1d5db"
    border_width: 1
    border_radius: 0
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    space_top: 28
    space_bottom: 28
    artwork:
      src: https://example.com/studio.jpg
      alt: A drafting table beside an open studio window.
```

**Example 2 with gradient, background color, content inset**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    renderFor: public
    eyebrow: Small uppercase label above the CTA statement.
    statement: CTA statement. Simple inline HTML such as <em>, <strong>, and <a> is allowed.
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    font_family: mono
    background: "#ffffff"
    text_color: "#111111"
    eyebrow_color: "#111111"
    border_color: "#d1d5db"
    border_width: 1
    border_radius: 0
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    space_top: 28
    space_bottom: 28
```

**Example 3 with gradient, background color, content inset**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests:
          - Example Interests
        intent: Example Intent
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    renderFor: public
    eyebrow: Small uppercase label above the CTA statement.
    statement: CTA statement. Simple inline HTML such as <em>, <strong>, and <a> is allowed.
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests:
          - Example Interests
        intent: Example Intent
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    font_family: mono
    background: "#ffffff"
    text_color: "#111111"
    eyebrow_color: "#111111"
    border_color: "#d1d5db"
    border_width: 16px
    border_radius: 0
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    space_top: 28
    space_bottom: 28
    artwork:
      src: https://example.com/studio.jpg
      alt: A drafting table beside an open studio window.
```

**Example 4**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        category: Example Category
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    renderFor: preview
```

**Example 5**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        category: Example Category
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    renderFor: full
```

**Example 6**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        category: Example Category
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    renderFor: both
```

**Example 7 with second action**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        category: Example Category
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    secondaryAction:
      label: Read the field notes
      url: https://nearfuturelaboratory.com
```

**Example 8**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        category: Example Category
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    border_radius: 16px
```

**Example 9**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        category: Example Category
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    space_top: 16px
```

**Example 10**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        category: Example Category
        sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
    space_bottom: 16px
```

### `email_footer`

Place the legal and service footer at the end of the issue. In Strategic Signals, the build supplies the copy and links.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Optional | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"email_footer"` | — |
| `paragraphs` | Optional | array | Boilerplate/legal body paragraphs (the #666 block under the heavy black rule). Each entry is one paragraph's inner HTML and may contain simple inline markup including <a href> links. Add data-link-category/data-link-label to footer anchors for tracking (same convention as footer_html). |
| `paragraphs[]` | Array item | string | — |
| `address` | Optional | string | The lighter #999 legal line (organization, location, copyright). May contain an inline <a> (e.g. the publication link). Rendered in the same paragraph as the unsubscribe link, separated by a non-breaking space. |
| `unsubscribe_label` | Optional | string | Visible text for the unsubscribe link (e.g. 'Unsubscribe'). The link is omitted entirely when this is absent. |
| `unsubscribe_href` | Optional | string | Href for the unsubscribe link. Defaults to '[unsubscribe]' (the ESP merge-tag placeholder), which the live-link check leaves unvalidated. |
| `social_links` | Optional | array | Optional row of social/profile links rendered above the address line. |
| `social_links[]` | Array item | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `social_links[].label` | Required | string | Visible link text (e.g. 'Mastodon'). |
| `social_links[].href` | Required | string | Destination URL. Keep it real or mailto so the live-link check passes. |
| `social_links[].category` | Optional | string | data-link-category for tracking. Defaults to 'social'. |
| `footer_html` | Optional | string | Legacy fallback: complete inner HTML of the footer table (the <tr><td>… rows). Used verbatim only when no structured slot (paragraphs/address/unsubscribe_label/social_links) is set. |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
sections:
  - type: email_footer
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    paragraphs:
      - Example Paragraphs
    address: © 2025 Your Company<br>City, State<br>Country
    unsubscribe_label: Visible text for the unsubscribe link (e.g. 'Unsubscribe'). The link is omitted entirely when this is absent.
    unsubscribe_href: "[unsubscribe]"
    social_links:
      - label: Visible link text (e.g. 'Mastodon').
        href: https://nearfuturelaboratory.com
        category: Example Category
    footer_html: <p>Example Footer content.</p>
title: Field Notes
```

**Dispatch issue**

```yaml
sections:
  - type: email_footer
title: Dispatch
```

**Weekly review issue**

```yaml
sections:
  - type: email_footer
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6e6e6 100%)"
      contentPadding: 16px
    paragraphs:
      - Example Paragraphs
    address: © 2025 Your Company<br>City, State<br>Country
    unsubscribe_label: Visible text for the unsubscribe link (e.g. 'Unsubscribe'). The link is omitted entirely when this is absent.
    unsubscribe_href: "[unsubscribe]"
    social_links:
      - label: Visible link text (e.g. 'Mastodon').
        href: https://nearfuturelaboratory.com
        category: Example Category
    footer_html: <p>Example Footer content.</p>
title: Weekly Review
```

### `image`

Use this standalone image section between articles or before the footer. `image` and `aesthetically-pleasing` share a renderer.

Set `items[].image.caption` for visible copy and `items[].image.alt` for alternative text.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Optional | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"image"` | — |
| `show_top_rule` | Optional | boolean | Render a light horizontal rule above the image section. Default `false`. |
| `show_bottom_rule` | Optional | boolean | Render a light horizontal rule below the image section. Default `false`. |
| `section_label` | Optional | string | Heading above the images when title is missing or empty. |
| `title` | Optional | string | Heading above the images. Takes precedence over section_label. |
| `description` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].image` | Required | see alternatives / object | — |
| `items[].image.src` | Required | string | Format `uri`. Pattern `^https?://`. |
| `items[].image.alt` | Required | string | Pattern `\S`. Length 1–unlimited. |
| `items[].image.caption` | Optional | string | Optional plain-text caption below the image. Default `""`. |
| `items[].title` | Optional | string | — |
| `items[].description` | Optional | string | — |
| `items[].link` | Optional | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `items[].link.href` | Optional | string | Format `uri`. |
| `items[].link.url` | Optional | string | Format `uri`. |
| `items[].link.label` | Optional | string | Length 1–unlimited. |
| `items[].link.category` | Required | string | Length 1–unlimited. |
| `items[].link.role` | Optional | string | Length 1–unlimited. |
| `items[].link.interest` | Optional | string | Length 1–unlimited. |
| `items[].link.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `items[].link.interests[]` | Array item | string | Length 1–unlimited. |
| `items[].link.intent` | Optional | string | Length 1–unlimited. |
| `items[].link.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `items[].readMoreText` | Optional | string | — |

**Image and alt text**

```yaml
sections:
  - type: image
    items:
      - image:
          src: https://example.com/studio.jpg
          alt: A drafting table beside an open studio window.
```

**Heading and visible caption**

```yaml
sections:
  - type: image
    title: Today's Office
    items:
      - image:
          src: https://example.com/studio.jpg
          alt: A drafting table beside an open studio window.
          caption: The studio in the afternoon.
```

**Linked image with a caption, dividers, and gradient**

```yaml
sections:
  - type: image
    section_label: Studio Notes
    description: Work tables and tools from the field trial.
    show_top_rule: true
    show_bottom_rule: true
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6f1ff 100%)"
      contentPadding: 16px
    items:
      - image:
          src: https://example.com/studio.jpg
          alt: A drafting table beside an open studio window.
          caption: The studio in the afternoon.
        title: The drafting table
        description: The first assembly drawings are on the table.
        link:
          href: https://example.com/studio
          label: Studio photographs
          category: editorial
        readMoreText: See the studio
```

**Additional option 1**

```yaml
sections:
  - type: image
    show_top_rule: false
    show_bottom_rule: false
    items:
      - image:
          src: https://fpoimg.com/800x600?text=Studio
          alt: Studio photograph placeholder.
        link:
          category: editorial
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
      - image:
          src: https://fpoimg.com/800x600?text=Studio
          alt: Studio photograph placeholder.
        link:
          label: Studio photograph
          category: editorial
          url: https://nearfuturelaboratory.com
          role: Example Role
          interest: Example Interest
          interests: Example Interests
      - image:
          src: https://fpoimg.com/800x600?text=Studio
          alt: Studio photograph placeholder.
```

### `aesthetically-pleasing`

Use this standalone image section between articles or before the footer. `image` and `aesthetically-pleasing` share a renderer.

Set `items[].image.caption` for visible copy and `items[].image.alt` for alternative text.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `containerStyles` | Optional | object or null | Section appearance and layout values. backgroundColor accepts a solid CSS color or an existing CSS gradient; backgroundGradient is an optional separate gradient enhancement. contentPadding controls the horizontal inset for text inside a colored surface. |
| `containerStyles.backgroundColor` | Optional | string | Solid CSS color or CSS gradient for the section. A gradient value is emitted as background-image; use a solid value here as the fallback when backgroundGradient is present. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Optional CSS linear-gradient(...) enhancement. Use with a solid backgroundColor so clients without gradient support retain the intended color. Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | CSS padding shorthand for the text inset inside a colored section surface. Defaults to 0; the outer background remains full width. Pattern `^[^;{}<>]+$`. |
| `type` | Required | `"aesthetically-pleasing"` | — |
| `show_top_rule` | Optional | boolean | Render a light horizontal rule above the image section. Default `false`. |
| `show_bottom_rule` | Optional | boolean | Render a light horizontal rule below the image section. Default `false`. |
| `section_label` | Optional | string | Heading above the images when title is missing or empty. |
| `title` | Optional | string | Heading above the images. Takes precedence over section_label. |
| `description` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].image` | Required | see alternatives / object | — |
| `items[].image.src` | Required | string | Format `uri`. Pattern `^https?://`. |
| `items[].image.alt` | Required | string | Pattern `\S`. Length 1–unlimited. |
| `items[].image.caption` | Optional | string | Optional plain-text caption below the image. Default `""`. |
| `items[].title` | Optional | string | — |
| `items[].description` | Optional | string | — |
| `items[].link` | Optional | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `items[].link.href` | Optional | string | Format `uri`. |
| `items[].link.url` | Optional | string | Format `uri`. |
| `items[].link.label` | Optional | string | Length 1–unlimited. |
| `items[].link.category` | Required | string | Length 1–unlimited. |
| `items[].link.role` | Optional | string | Length 1–unlimited. |
| `items[].link.interest` | Optional | string | Length 1–unlimited. |
| `items[].link.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `items[].link.interests[]` | Array item | string | Length 1–unlimited. |
| `items[].link.intent` | Optional | string | Length 1–unlimited. |
| `items[].link.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `items[].readMoreText` | Optional | string | — |

**Image and alt text**

```yaml
sections:
  - type: aesthetically-pleasing
    items:
      - image:
          src: https://example.com/studio.jpg
          alt: A drafting table beside an open studio window.
```

**Heading and visible caption**

```yaml
sections:
  - type: aesthetically-pleasing
    title: Today's Office
    items:
      - image:
          src: https://example.com/studio.jpg
          alt: A drafting table beside an open studio window.
          caption: The studio in the afternoon.
```

**Linked image with a caption, dividers, and gradient**

```yaml
sections:
  - type: aesthetically-pleasing
    section_label: Studio Notes
    description: Work tables and tools from the field trial.
    show_top_rule: true
    show_bottom_rule: true
    containerStyles:
      backgroundColor: "#ffffff"
      backgroundGradient: "linear-gradient(135deg, #ffffff 0%, #e6f1ff 100%)"
      contentPadding: 16px
    items:
      - image:
          src: https://example.com/studio.jpg
          alt: A drafting table beside an open studio window.
          caption: The studio in the afternoon.
        title: The drafting table
        description: The first assembly drawings are on the table.
        link:
          href: https://example.com/studio
          label: Studio photographs
          category: editorial
        readMoreText: See the studio
```

**Additional option 1**

```yaml
sections:
  - type: aesthetically-pleasing
    show_top_rule: false
    show_bottom_rule: false
    items:
      - image:
          src: https://fpoimg.com/800x600?text=Studio
          alt: Studio photograph placeholder.
        link:
          category: editorial
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
      - image:
          src: https://fpoimg.com/800x600?text=Studio
          alt: Studio photograph placeholder.
        link:
          label: Studio photograph
          category: editorial
          url: https://nearfuturelaboratory.com
          role: Example Role
          interest: Example Interest
          interests: Example Interests
      - image:
          src: https://fpoimg.com/800x600?text=Studio
          alt: Studio photograph placeholder.
```

### footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footer` | Optional | object | Email footer settings. socialLinks uses the shared Icons8 strip above the email_footer address; omit it to use section.social_links text links. The schema allows additional keys. Use only keys the template or builder supports. |
| `footer.footerCta` | Optional | object | Commissions callout above the footer. Uses the shared newsletter preset unless the issue supplies overrides. The schema allows additional keys. Use only keys the template or builder supports. |
| `footer.footerCta.enabled` | Optional | boolean | Default `true`. |
| `footer.footerCta.variant` | Optional | string or null | Default `"default"`. |
| `footer.socialLinks` | Optional | object | Platform account lists rendered with the shared 24-pixel Icons8 icons. Backoffice supplies the established accounts for public issues and preserves authored overrides. |
| `footer.socialLinks.github` | Optional | array | — |
| `footer.socialLinks.github[]` | Array item | object | — |
| `footer.socialLinks.github[].url` | Required | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `footer.socialLinks.github[].url.href` | Optional | string | Format `uri`. |
| `footer.socialLinks.github[].url.url` | Optional | string | Format `uri`. |
| `footer.socialLinks.github[].url.label` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.github[].url.category` | Required | string | Length 1–unlimited. |
| `footer.socialLinks.github[].url.role` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.github[].url.interest` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.github[].url.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `footer.socialLinks.github[].url.interests[]` | Array item | string | Length 1–unlimited. |
| `footer.socialLinks.github[].url.intent` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.github[].url.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `footer.socialLinks.github[].title` | Optional | string or null | — |
| `footer.socialLinks.applepodcasts` | Optional | array | — |
| `footer.socialLinks.applepodcasts[]` | Array item | object | — |
| `footer.socialLinks.applepodcasts[].url` | Required | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `footer.socialLinks.applepodcasts[].url.href` | Optional | string | Format `uri`. |
| `footer.socialLinks.applepodcasts[].url.url` | Optional | string | Format `uri`. |
| `footer.socialLinks.applepodcasts[].url.label` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.applepodcasts[].url.category` | Required | string | Length 1–unlimited. |
| `footer.socialLinks.applepodcasts[].url.role` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.applepodcasts[].url.interest` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.applepodcasts[].url.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `footer.socialLinks.applepodcasts[].url.interests[]` | Array item | string | Length 1–unlimited. |
| `footer.socialLinks.applepodcasts[].url.intent` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.applepodcasts[].url.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `footer.socialLinks.applepodcasts[].title` | Optional | string or null | — |
| `footer.socialLinks.spotify` | Optional | array | — |
| `footer.socialLinks.spotify[]` | Array item | object | — |
| `footer.socialLinks.spotify[].url` | Required | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `footer.socialLinks.spotify[].url.href` | Optional | string | Format `uri`. |
| `footer.socialLinks.spotify[].url.url` | Optional | string | Format `uri`. |
| `footer.socialLinks.spotify[].url.label` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.spotify[].url.category` | Required | string | Length 1–unlimited. |
| `footer.socialLinks.spotify[].url.role` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.spotify[].url.interest` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.spotify[].url.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `footer.socialLinks.spotify[].url.interests[]` | Array item | string | Length 1–unlimited. |
| `footer.socialLinks.spotify[].url.intent` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.spotify[].url.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `footer.socialLinks.spotify[].title` | Optional | string or null | — |
| `footer.socialLinks.instagram` | Optional | array | — |
| `footer.socialLinks.instagram[]` | Array item | object | — |
| `footer.socialLinks.instagram[].url` | Required | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `footer.socialLinks.instagram[].url.href` | Optional | string | Format `uri`. |
| `footer.socialLinks.instagram[].url.url` | Optional | string | Format `uri`. |
| `footer.socialLinks.instagram[].url.label` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.instagram[].url.category` | Required | string | Length 1–unlimited. |
| `footer.socialLinks.instagram[].url.role` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.instagram[].url.interest` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.instagram[].url.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `footer.socialLinks.instagram[].url.interests[]` | Array item | string | Length 1–unlimited. |
| `footer.socialLinks.instagram[].url.intent` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.instagram[].url.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `footer.socialLinks.instagram[].title` | Optional | string or null | — |
| `footer.socialLinks.linkedin` | Optional | array | — |
| `footer.socialLinks.linkedin[]` | Array item | object | — |
| `footer.socialLinks.linkedin[].url` | Required | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `footer.socialLinks.linkedin[].url.href` | Optional | string | Format `uri`. |
| `footer.socialLinks.linkedin[].url.url` | Optional | string | Format `uri`. |
| `footer.socialLinks.linkedin[].url.label` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.linkedin[].url.category` | Required | string | Length 1–unlimited. |
| `footer.socialLinks.linkedin[].url.role` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.linkedin[].url.interest` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.linkedin[].url.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `footer.socialLinks.linkedin[].url.interests[]` | Array item | string | Length 1–unlimited. |
| `footer.socialLinks.linkedin[].url.intent` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.linkedin[].url.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `footer.socialLinks.linkedin[].title` | Optional | string or null | — |
| `footer.socialLinks.youtube` | Optional | array | — |
| `footer.socialLinks.youtube[]` | Array item | object | — |
| `footer.socialLinks.youtube[].url` | Required | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `footer.socialLinks.youtube[].url.href` | Optional | string | Format `uri`. |
| `footer.socialLinks.youtube[].url.url` | Optional | string | Format `uri`. |
| `footer.socialLinks.youtube[].url.label` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.youtube[].url.category` | Required | string | Length 1–unlimited. |
| `footer.socialLinks.youtube[].url.role` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.youtube[].url.interest` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.youtube[].url.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `footer.socialLinks.youtube[].url.interests[]` | Array item | string | Length 1–unlimited. |
| `footer.socialLinks.youtube[].url.intent` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.youtube[].url.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `footer.socialLinks.youtube[].title` | Optional | string or null | — |
| `footer.socialLinks.discord` | Optional | array | — |
| `footer.socialLinks.discord[]` | Array item | object | — |
| `footer.socialLinks.discord[].url` | Required | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `footer.socialLinks.discord[].url.href` | Optional | string | Format `uri`. |
| `footer.socialLinks.discord[].url.url` | Optional | string | Format `uri`. |
| `footer.socialLinks.discord[].url.label` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.discord[].url.category` | Required | string | Length 1–unlimited. |
| `footer.socialLinks.discord[].url.role` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.discord[].url.interest` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.discord[].url.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `footer.socialLinks.discord[].url.interests[]` | Array item | string | Length 1–unlimited. |
| `footer.socialLinks.discord[].url.intent` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.discord[].url.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `footer.socialLinks.discord[].title` | Optional | string or null | — |
| `footer.socialLinks.patreon` | Optional | array | — |
| `footer.socialLinks.patreon[]` | Array item | object | — |
| `footer.socialLinks.patreon[].url` | Required | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `footer.socialLinks.patreon[].url.href` | Optional | string | Format `uri`. |
| `footer.socialLinks.patreon[].url.url` | Optional | string | Format `uri`. |
| `footer.socialLinks.patreon[].url.label` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.patreon[].url.category` | Required | string | Length 1–unlimited. |
| `footer.socialLinks.patreon[].url.role` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.patreon[].url.interest` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.patreon[].url.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `footer.socialLinks.patreon[].url.interests[]` | Array item | string | Length 1–unlimited. |
| `footer.socialLinks.patreon[].url.intent` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.patreon[].url.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `footer.socialLinks.patreon[].title` | Optional | string or null | — |
| `footer.socialLinks.substack` | Optional | array | — |
| `footer.socialLinks.substack[]` | Array item | object | — |
| `footer.socialLinks.substack[].url` | Required | see alternatives / string / object | Tracked link accepted by nfl-maizzle-mail. Object-valued links normalize to URL strings before Maizzle renders and then enrich matching anchors with data-link-label, data-link-category, data-link-interest, and data-link-intent. The schema allows additional keys. Use only keys the template or builder supports. |
| `footer.socialLinks.substack[].url.href` | Optional | string | Format `uri`. |
| `footer.socialLinks.substack[].url.url` | Optional | string | Format `uri`. |
| `footer.socialLinks.substack[].url.label` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.substack[].url.category` | Required | string | Length 1–unlimited. |
| `footer.socialLinks.substack[].url.role` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.substack[].url.interest` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.substack[].url.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `footer.socialLinks.substack[].url.interests[]` | Array item | string | Length 1–unlimited. |
| `footer.socialLinks.substack[].url.intent` | Optional | string | Length 1–unlimited. |
| `footer.socialLinks.substack[].url.sourceRef` | Optional | string | Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url. Length 1–unlimited. |
| `footer.socialLinks.substack[].title` | Optional | string or null | — |

**Example 1**

```yaml
footer:
  footerCta:
    enabled: true
    variant: null
  socialLinks:
    github:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    applepodcasts:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    spotify:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    instagram:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    linkedin:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    youtube:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    discord:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    patreon:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    substack:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
```

**Example 2**

```yaml
footer:
  footerCta:
    enabled: true
    variant: default
  socialLinks:
    github:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    applepodcasts:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    spotify:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    instagram:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    linkedin:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    youtube:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    discord:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    patreon:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
    substack:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
```

**Example 3**

```yaml
footer:
  footerCta:
    enabled: true
    variant: default
  socialLinks:
    github:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url: https://nearfuturelaboratory.com
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: null
    applepodcasts:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url: https://nearfuturelaboratory.com
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: null
    spotify:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url: https://nearfuturelaboratory.com
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: null
    instagram:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url: https://nearfuturelaboratory.com
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: null
    linkedin:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url: https://nearfuturelaboratory.com
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: null
    youtube:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url: https://nearfuturelaboratory.com
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: null
    discord:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url: https://nearfuturelaboratory.com
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: null
    patreon:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url: https://nearfuturelaboratory.com
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: null
    substack:
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: Personal GitHub
      - url: https://nearfuturelaboratory.com
        title: Personal GitHub
      - url:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests:
            - Example Interests
          intent: Example Intent
          sourceRef: Adjacency artifact slug or content entry id. Resolved to an edition-specific popup href by the newsletter build before Maizzle renders; mutually exclusive with href/url.
        title: null
```

**Example 4**

```yaml
footer:
  footerCta:
    enabled: false
```

### socialCard

Configure socialcard in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `socialCard` | Optional | object or null | — |
| `socialCard.topLine` | Optional | string or null | First line of the lower text block. Takes precedence over kicker. Default `""`. |
| `socialCard.middleLine` | Optional | string or null | Line below topLine in the lower text block. Takes precedence over subtitle. Default `""`. |
| `socialCard.bottomLine` | Optional | string or null | Headline below middleLine by default. With titlePosition set to top-right, the headline moves to the upper right. Takes precedence over title. Default `"Tomorrow's News Today"`. |
| `socialCard.kicker` | Legacy | string or null | Compatibility name for topLine. |
| `socialCard.subtitle` | Legacy | string or null | Compatibility name for middleLine. |
| `socialCard.title` | Legacy | string or null | Compatibility name for bottomLine. |
| `socialCard.backgroundImage` | Optional | string or null | Default `null`. |
| `socialCard.logoUrl` | Optional | string or null | Default `"https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/e98285d8-5856-4005-6fbd-1c322688e700/full?format=webp"`. |
| `socialCard.logoPosition` | Optional | object | Logo anchor and proportional movement within the padded social-card area. Omitted controls keep the upper-left anchor. Default `{"side":"left","nudge":{"x":0,"y":0,"east":0,"west":0,"north":0,"south":0}}`. |
| `socialCard.logoPosition.side` | Optional | `"left"`, `"right"`, `"top-left"` | Upper-edge horizontal anchor before nudges are applied. Default `"left"`. |
| `socialCard.logoPosition.nudge` | Optional | object | Movement relative to the available padded travel area. Combine x/east/west and y/north/south, then clamp each resulting axis to -1..1. Default `{"x":0,"y":0,"east":0,"west":0,"north":0,"south":0}`. |
| `socialCard.logoPosition.nudge.x` | Optional | number | Positive moves right; negative moves left. Default `0`. |
| `socialCard.logoPosition.nudge.y` | Optional | number | Positive moves up; negative moves down. Default `0`. |
| `socialCard.logoPosition.nudge.east` | Optional | number | Adds rightward movement. Default `0`. |
| `socialCard.logoPosition.nudge.west` | Optional | number | Adds leftward movement. Default `0`. |
| `socialCard.logoPosition.nudge.north` | Optional | number | Adds upward movement. Default `0`. |
| `socialCard.logoPosition.nudge.south` | Optional | number | Adds downward movement; 1 reaches the lower padded edge. Default `0`. |
| `socialCard.textNudge` | Optional | object | Translate the top, middle, and bottom lines in output pixels. Opposing directions subtract. The logo and footer stay in place. |
| `socialCard.textNudge.north` | Optional | number or null | Output pixels up, or null for no movement. Default `null`. Range 0–open. |
| `socialCard.textNudge.south` | Optional | number or null | Output pixels down, or null for no movement. Default `null`. Range 0–open. |
| `socialCard.textNudge.east` | Optional | number or null | Output pixels right, or null for no movement. Default `null`. Range 0–open. |
| `socialCard.textNudge.west` | Optional | number or null | Output pixels left, or null for no movement. Default `null`. Range 0–open. |
| `socialCard.baseFontSizePt` | Optional | number or null | Shared point size multiplied by each line's font scale. Omit to use 33 points. Default `33`. |
| `socialCard.topLineFontSizePt` | Optional | number or null | Absolute point size for the top line. Overrides the shared base and scale. Default `null`. |
| `socialCard.middleLineFontSizePt` | Optional | number or null | Absolute point size for the middle line. Overrides the shared base and scale. Default `null`. |
| `socialCard.bottomLineFontSizePt` | Optional | number or null | Absolute point size for the bottom line. Overrides the shared base and scale. Default `null`. |
| `socialCard.footerFontSizePt` | Optional | number or null | Absolute point size for the footer. Overrides the shared base and scale. Default `null`. |
| `socialCard.topLineFont` | Optional | string | Font registry key for topLine. Takes precedence over kickerFont. Default `"nfl-kicker"`. |
| `socialCard.topLineFontScale` | Optional | number or string | Multiplier for the shared base font size of topLine. Takes precedence over kickerFontScale. Default `1`. Pattern `^(normal\|[0-9]+(?:\.[0-9]+)?%?)$`. |
| `socialCard.middleLineFont` | Optional | string | Font registry key for middleLine. Takes precedence over subtitleFont. Default `"nfl-subtitle"`. |
| `socialCard.middleLineFontScale` | Optional | number or string | Multiplier for the shared base font size of middleLine. Takes precedence over subtitleFontScale. Default `0.9`. Pattern `^(normal\|[0-9]+(?:\.[0-9]+)?%?)$`. |
| `socialCard.bottomLineFont` | Optional | string | Font registry key for bottomLine. Takes precedence over titleFont. Default `"nfl-title-untitled"`. |
| `socialCard.bottomLineFontScale` | Optional | number or string | Multiplier for the shared base font size of bottomLine. Takes precedence over titleFontScale. Default `0.7`. Pattern `^(normal\|[0-9]+(?:\.[0-9]+)?%?)$`. |
| `socialCard.kickerFont` | Legacy | string | Compatibility name for topLineFont. |
| `socialCard.kickerFontScale` | Legacy | number or string | Compatibility name for topLineFontScale. Pattern `^(normal\|[0-9]+(?:\.[0-9]+)?%?)$`. |
| `socialCard.subtitleFont` | Legacy | string | Compatibility name for middleLineFont. |
| `socialCard.subtitleFontScale` | Legacy | number or string | Compatibility name for middleLineFontScale. Pattern `^(normal\|[0-9]+(?:\.[0-9]+)?%?)$`. |
| `socialCard.titleFont` | Legacy | string | Compatibility name for bottomLineFont. |
| `socialCard.titleFontScale` | Legacy | number or string | Compatibility name for bottomLineFontScale. Pattern `^(normal\|[0-9]+(?:\.[0-9]+)?%?)$`. |
| `socialCard.footer` | Optional | string or null | Optional social-card footer text, separate from the email footer. HTML is converted to plain text. Omitted, empty, or null values hide the footer. An explicitly supplied footer takes precedence over footerCopy. Default `""`. |
| `socialCard.footerCopy` | Legacy | string or null | Compatibility name for socialCard.footer. Existing sources remain supported; an explicitly supplied footer takes precedence, including empty or null values. Default `""`. |
| `socialCard.footerFont` | Optional | string or null | Font registry key for social-card footer copy. Omitted, empty, or null values inherit the resolved subtitle font. Default `null`. |
| `socialCard.footerFontScale` | Optional | number or string | Multiplier for the shared base font size. Applies when footer text is present, authored through footer or footerCopy. Default `1`. Pattern `^(normal\|[0-9]+(?:\.[0-9]+)?%?)$`. |
| `socialCard.backgroundOpacity` | Optional | number | — |
| `socialCard.backgroundHueRotate` | Optional | number | — |
| `socialCard.backgroundSaturation` | Optional | number | — |
| `socialCard.overlayStrength` | Optional | number | — |
| `socialCard.imageBrightness` | Optional | number | — |
| `socialCard.textColor` | Optional | string or null | — |
| `socialCard.mutedTextColor` | Optional | string or null | — |
| `socialCard.kickerColor` | Optional | string or null | — |
| `socialCard.animation` | Optional | object | — |
| `socialCard.animation.mode` | Optional | string or null | Static cards by default. Select a supported animation mode explicitly to animate exports. Default `"none"`. |
| `socialCard.animation.animeModule` | Optional | string or null | Default `""`. |
| `socialCard.animation.durationMs` | Optional | integer | — |
| `socialCard.animation.duration` | Optional | see alternatives / integer / `"source"` | Timeline duration in milliseconds, or source to preserve native timing for source/asset animation. Default `"source"`. Range 1–open. |
| `socialCard.animation.fps` | Optional | integer | — |
| `socialCard.animation.loop` | Optional | boolean | — |
| `socialCard.animation.posterFrame` | Optional | number | — |
| `socialCard.animation.formats` | Optional | array | Animated social-card export formats supported by the shared exporter. |
| `socialCard.animation.formats[]` | Array item | `"webp"`, `"gif"`, `"mp4"` | — |
| `socialCard.animation.disableForPresets` | Optional | array | Default `[]`. |
| `socialCard.animation.disableForPresets[]` | Array item | string | — |
| `socialCard.titlePosition` | Optional | `"bottom-left"`, `"top-right"` | Default `"bottom-left"`. |

**Example 1**

```yaml
socialCard:
  topLine: ""
  middleLine: ""
  bottomLine: Tomorrow's News Today
  backgroundImage: null
  logoUrl: null
  logoPosition:
    side: left
    nudge:
      x: 0
      y: 0
      east: 0
      west: 0
      north: 0
      south: 0
  textNudge:
    north: null
    south: null
    east: null
    west: null
  baseFontSizePt: 33
  topLineFontSizePt: null
  middleLineFontSizePt: null
  bottomLineFontSizePt: null
  footerFontSizePt: null
  topLineFont: nfl-kicker
  topLineFontScale: 1
  middleLineFont: nfl-subtitle
  middleLineFontScale: 0.9
  bottomLineFont: nfl-title-untitled
  bottomLineFontScale: 0.7
  footer: ""
  footerFont: null
  footerFontScale: 1
  backgroundOpacity: 0.5
  backgroundHueRotate: 0
  backgroundSaturation: 1
  overlayStrength: 0.5
  imageBrightness: 1
  textColor: "#111111"
  mutedTextColor: "#666666"
  kickerColor: "#111111"
  animation:
    mode: none
    animeModule: ""
    durationMs: 1000
    duration: source
    fps: 30
    loop: false
    posterFrame: 0
    formats:
      - webp
      - mp4
    disableForPresets: []
  titlePosition: bottom-left
```

**Example 2**

```yaml
socialCard:
  topLine: ""
  middleLine: ""
  bottomLine: Tomorrow's News Today
  backgroundImage: null
  logoUrl: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/e98285d8-5856-4005-6fbd-1c322688e700/full?format=webp
  logoPosition:
    side: left
    nudge:
      x: 0
      y: 0
      east: 0
      west: 0
      north: 0
      south: 0
  textNudge:
    north: null
    south: null
    east: null
    west: null
  baseFontSizePt: 33
  topLineFontSizePt: null
  middleLineFontSizePt: null
  bottomLineFontSizePt: null
  footerFontSizePt: null
  topLineFont: nfl-kicker
  topLineFontScale: 1
  middleLineFont: nfl-subtitle
  middleLineFontScale: 0.9
  bottomLineFont: nfl-title-untitled
  bottomLineFontScale: 0.7
  footer: ""
  footerFont: null
  footerFontScale: 1
  backgroundOpacity: 0.5
  backgroundHueRotate: 0
  backgroundSaturation: 1
  overlayStrength: 0.5
  imageBrightness: 1
  textColor: "#111111"
  mutedTextColor: "#666666"
  kickerColor: "#111111"
  animation:
    mode: none
    animeModule: ""
    durationMs: 1000
    duration: source
    fps: 30
    loop: false
    posterFrame: 0
    formats:
      - webp
      - mp4
    disableForPresets: []
  titlePosition: bottom-left
```

**Example 3**

```yaml
socialCard:
  topLine: ""
  middleLine: ""
  bottomLine: Tomorrow's News Today
  backgroundImage: null
  logoUrl: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/e98285d8-5856-4005-6fbd-1c322688e700/full?format=webp
  logoPosition:
    side: left
    nudge:
      x: 0
      y: 0
      east: 0
      west: 0
      north: 0
      south: 0
  textNudge:
    north: null
    south: null
    east: null
    west: null
  baseFontSizePt: 33
  topLineFontSizePt: null
  middleLineFontSizePt: null
  bottomLineFontSizePt: null
  footerFontSizePt: null
  topLineFont: nfl-kicker
  topLineFontScale: 1
  middleLineFont: nfl-subtitle
  middleLineFontScale: 0.9
  bottomLineFont: nfl-title-untitled
  bottomLineFontScale: 0.7
  footer: ""
  footerFont: null
  footerFontScale: 1
  backgroundOpacity: 0.5
  backgroundHueRotate: 0
  backgroundSaturation: 1
  overlayStrength: 0.5
  imageBrightness: 1
  textColor: "#111111"
  mutedTextColor: "#666666"
  kickerColor: "#111111"
  animation:
    mode: null
    animeModule: ""
    durationMs: 1000
    duration: source
    fps: 30
    loop: false
    posterFrame: 0
    formats:
      - webp
      - mp4
    disableForPresets: []
  titlePosition: bottom-left
```

**Example 4**

```yaml
socialCard:
  animation:
    disableForPresets:
      - Example Disable for presets
```

**Example 5**

```yaml
socialCard:
  topLine: null
```

**Example 6**

```yaml
socialCard:
  middleLine: null
```

**Example 7**

```yaml
socialCard:
  bottomLine: null
```

**Example 8**

```yaml
socialCard:
  backgroundImage: https://fpoimg.com/800x600?text=Background%20image&bg_color=e6e6e6&text_color=4FAAAA
```

**Example 9**

```yaml
socialCard:
  textNudge:
    north: 16
```

**Example 10**

```yaml
socialCard:
  textNudge:
    south: 16
```

**Example 11**

```yaml
socialCard:
  textNudge:
    east: 16
```

**Example 12**

```yaml
socialCard:
  textNudge:
    west: 16
```

**Example 13**

```yaml
socialCard:
  baseFontSizePt: null
```

**Example 14**

```yaml
socialCard:
  topLineFontSizePt: 16
```

**Example 15**

```yaml
socialCard:
  middleLineFontSizePt: 16
```

**Example 16**

```yaml
socialCard:
  bottomLineFontSizePt: 16
```

**Example 17**

```yaml
socialCard:
  footerFontSizePt: 16
```

**Example 18**

```yaml
socialCard:
  topLineFontScale: "16"
```

**Example 19**

```yaml
socialCard:
  middleLineFontScale: "16"
```

**Example 20**

```yaml
socialCard:
  bottomLineFontScale: "16"
```

**Example 21**

```yaml
socialCard:
  footer: null
```

**Example 22**

```yaml
socialCard:
  footerFont: Field Notes
```

**Example 23**

```yaml
socialCard:
  footerFontScale: "16"
```

**Example 24**

```yaml
socialCard:
  textColor: null
```

**Example 25**

```yaml
socialCard:
  mutedTextColor: null
```

**Example 26**

```yaml
socialCard:
  kickerColor: null
```

**Example 27**

```yaml
socialCard:
  animation:
    mode: Field Notes
```

**Example 28**

```yaml
socialCard:
  animation:
    mode: Studio Notes
```

**Example 29**

```yaml
socialCard:
  animation:
    mode: 2026-06-12
```

**Example 30**

```yaml
socialCard:
  animation:
    mode: "#ffffff"
```

**Example 31**

```yaml
socialCard:
  animation:
    mode: 16px
```

**Example 32**

```yaml
socialCard:
  animation:
    mode: "16"
```

**Example 33**

```yaml
socialCard:
  animation:
    mode: "1"
```

**Example 34**

```yaml
socialCard:
  animation:
    mode: full
```

**Example 35**

```yaml
socialCard:
  animation:
    mode: public
```

**Example 36**

```yaml
socialCard:
  animation:
    animeModule: null
```

**Example 37**

```yaml
socialCard:
  animation:
    duration: 2400
```

**Example 38**

```yaml
socialCard:
  animation:
    loop: true
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `title` | Optional | string | Default `"Tomorrow's News Today"`. |
| `preheader` | Optional | string | Short inbox preview text shown by email clients. |
| `ogImage` | Optional | string | Hosted image URL used for the public newsletter unfurl preview. Format `uri`. |
| `ogImageAltText` | Optional | string | Accessible description of the public newsletter unfurl image. Length 1–unlimited. |
| `webPublicationStatus` | Optional | `"draft"`, `"published"` | Controls whether the built issue may be exposed on the public newsletter site. Default `"draft"`. |
| `sectionStylesFile` | Optional | string | Template-owned section style configuration path. |

**Example 1**

```yaml
title: Tomorrow's News Today
```

**Example 2**

```yaml
title: Tomorrow's News Today
preheader: Short preview text that appears in email clients
ogImage: https://fpoimg.com/800x600?text=Og%20image&bg_color=e6e6e6&text_color=4FAAAA
ogImageAltText: Open graph preview image for this newsletter
webPublicationStatus: draft
sectionStylesFile: templates/near-future-lab-daily-headlines/section-styles.json
```

**Example 3**

```yaml
{}
```

<!-- section-reference:end -->

## Standalone image section

Use `type: image` in `sections` for one or more standalone images. The existing `aesthetically-pleasing` name accepts the same fields and renders the same component.

```yaml
sections:
  - type: image
    items:
      - image:
          src: https://example.com/studio.jpg
          alt: A drafting table beside an open studio window.
          caption: The studio in the afternoon.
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

  # Standalone image with a caption and no heading.
  - type: image
    items:
      - image:
          src: https://example.com/studio.jpg
          alt: A drafting table beside an open studio window.
          caption: The studio in the afternoon.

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
