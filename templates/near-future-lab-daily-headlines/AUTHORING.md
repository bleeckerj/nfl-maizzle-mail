# Daily Headlines author and operator guide

Use this guide for Tomorrow's News Today: `template: near-future-lab-daily-headlines`, `newsletterFormat: speculative`, and an issue ID such as `nfl-dh-w43-y26`.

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

## Where to edit and what to copy

Edit the Markdown master at `/Users/julian/Code/nfl-backoffice/public/outbox/data/<year>/<issue-id>.md`. Maizzle owns the template, schema, styles, and rendering. Backoffice owns edition selection, build receipts, publication preparation, and archive output. The [schema](newsletter.schema.json) defines the supported fields; the [component reference](README.md) describes rendering behavior.

The [small complete issue](#small-complete-issue) shows a full Markdown document. The [section examples](#section-examples) cover every top-level section type. Paste an entry beneath the document's existing `sections:` line, at the same indentation as neighboring sections. Replace the example prose with the intended copy. Keep existing metadata, footer copy, images, and links when editing an established issue.

| Task | Example |
| --- | --- |
| Find a YAML example for any section type | [Section examples](#section-examples) |
| See the whole document structure | [Small complete issue](#small-complete-issue) |
| Add an intro lead image and caption | [Intro with text, an image, and an ad](#intro-with-text-an-image-and-an-ad) |
| Insert an ad in the middle of an article | [Article with an interstitial ad and continuation](#article-with-an-interstitial-ad-and-continuation) |
| Keep two book reviews and their separate links | [Two books with covers, an interior image, and follow-up links](#two-books-with-covers-an-interior-image-and-follow-up-links) |
| Place an ad between sections | [Standalone ad](#standalone-ad) |
| Add inline references with the normal link style | [Inline references and typography](#inline-references-and-typography) |
| Add a job using its canonical reference | [Job card](#job-card) |
| Preview, build, verify, or send a test | [Operator commands](#operator-commands) |
| Fix YAML or stale build errors | [Troubleshooting](#troubleshooting) |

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

## Indentation and field ownership

Use spaces. The examples use two spaces per mapping level. A list item may align with its owning list key, as `articles:` and `- headline:` do below; the fields belonging to that item sit two spaces farther in.

| Field or list | Typical leading spaces | Belongs to |
| --- | --- | --- |
| `- type: section_article_group` | 0 | `sections` |
| `section_label`, `articles`, section-level `more_link` | 2 | The article group |
| `- headline:` | 2 | The `articles` list |
| `kicker`, `lede`, `body_blocks`, article-level `more_link` | 4 | One article |
| `- type: text`, `- type: image`, `- type: ad-block` | 4 | That article's `body_blocks` |
| A text block's `html`, or an ad block's `items` | 6 | One body block |
| Paragraphs following that `html: |-` | 8 | The text block's HTML |
| `- adId:` inside that ad block | 6 | The ad's `items` list |
| That ad item's `adRenderMode`, `adSnapshotPreset` | 8 | One inventory ad placement |

Keep each prose paragraph on one physical source line, with a blank line between paragraphs. Use `|-` for a literal string without a final newline. Do not reflow prose or run a Markdown/YAML formatter over the issue. Quote short YAML values containing `: `, for example `headline: "Tonight: Qwentin"`.

A bare `- type: text` is a body block, not a supported top-level section. To resume an article after an ad, keep the text under that article's `body_blocks`. Its `headline`, `kicker`, and heading styles remain article fields. The complete interstitial example below shows all of these parents together.

## Small complete issue

This example shows the frontmatter delimiters, root metadata, `sections`, masthead, introductory paragraphs, and footer. It illustrates the document structure; use the established boilerplate's full footer and service links for a real issue. It is not a replacement for the current w43 source.

```yaml
---
template: near-future-lab-daily-headlines
newsletterFormat: speculative
issueId: nfl-dh-w43-y26
title: Tomorrow's News Today
preheader: Dispatches from an adjacent now.
pubDate: '2026-10-19 12:00:00-07:00'
webPublicationStatus: draft
ogImage: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/1acdd0f3-0d4c-4620-9a9d-256a99c38400/full?format=webp
ogImageAltText: Delegates gathered around a computer cart beneath a chandelier.
socialCard:
  topLine: ''
  middleLine: ''
  bottomLine: Tomorrow's News Today
  backgroundImage: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/1acdd0f3-0d4c-4620-9a9d-256a99c38400/full?format=webp
  logoUrl: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/e98285d8-5856-4005-6fbd-1c322688e700/full?format=webp
  logoPosition:
    side: left
    nudge:
      x: 0
      'y': 0
      east: 0
      west: 0
      north: 0
      south: 0
  topLineFont: nfl-kicker
  topLineFontScale: 1
  middleLineFont: nfl-subtitle
  middleLineFontScale: 0.9
  bottomLineFont: nfl-title-untitled
  bottomLineFontScale: 0.7
  baseFontSizePt: 60
  textNudge:
    north: null
    south: null
    east: null
    west: null
  topLineFontSizePt: null
  middleLineFontSizePt: null
  bottomLineFontSizePt: 72
  footerFontSizePt: null
  footer: ''
  footerFont: null
  footerFontScale: 1
  backgroundOpacity: 0.5
  backgroundHueRotate: 0
  backgroundSaturation: 1
  overlayStrength: 0.5
  imageBrightness: 1
  textColor: '#111111'
  mutedTextColor: '#666666'
  kickerColor: '#111111'
  animation:
    mode: ''
    animeModule: ''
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
sections:
- type: newsletter_masthead
  logoLink:
    href: https://nearfuturelaboratory.com
    label: nfl-dh-w43-y26 | masthead | Near Future Laboratory home
    category: operations
  logo_src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/f6918220-7209-42cb-1f35-3207cc1c6b00/w=300?format=webp
  logo_alt: Near Future Laboratory
  logo_width: 300
  title_src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/19ab94ad-2a10-4467-911e-14e8783e7a00/full?format=webp
  title_alt: Tomorrow's News Today
  title_width: 300
  dateline: Week 43, Year 26
- type: intro_statement
  label: This week
  statement: |-
    <p>Good morning,</p>

    <p>We begin at Höfði House, where the delegates are preparing for another visitor.</p>
  show_bottom_rule: false
- type: email_footer
  paragraphs:
  - Thank you for reading the Near Future Laboratory newsletter.
  address: Near Future Laboratory
  unsubscribe_label: Unsubscribe
  unsubscribe_href: '[unsubscribe]'
---
```

Use the issue's actual metadata and an approved hosted image. `ogImage` supplies public preview metadata; `socialCard.backgroundImage` supplies the social-card background. For the visible lead image, use either form in [Image captions](#image-captions).

## Intro with text, an image, and an ad

Set the intro lead image on the `intro_statement` section. To insert an image between paragraphs, add an entry with `type: image` to `body_blocks`.

```yaml
- type: intro_statement
  label: Returning to Höfði
  image_src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/7a04356a-a61b-4da2-7d61-e28ae07eda00/full?format=webp
  image_alt: Delegates pose beside a wheeled computer cart carrying a monitor, keyboard, and speakers.
  image_caption: Delegates at Höfði House in Reykjavík.
  body_blocks:
  - type: text
    html: |-
      <p>Good morning,</p>

      <p>The delegates returned to Höfði with another visitor on the guest list.</p>
  - type: image
    src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/63631f4e-6ba7-4bf0-9b6a-2da39ecaa100/full?format=webp
    alt: Jimmy Kimmel holds a giant yellow pencil beside an announcement of Qwentin's appearance.
    caption: Tonight's guest has already attracted the attention of the late-night hosts.
  - type: ad-block
    show_top_rule: false
    show_bottom_rule: false
    items:
    - adId: interstitial-john-deere-rtx8080
      adRenderMode: snapshot
      adSnapshotPreset: native
  - type: text
    html: |-
      <p>At Höfði, the organizers were still discussing the visitor's pass.</p>
  show_bottom_rule: false
  containerStyles:
    backgroundColor: '#ffffff'
```

The sequence is lead image and caption, label, first text block, additional image and caption, ad, then continuation. `statement` remains supported for a simple intro. If both `statement` and `body_blocks` are present, the statement renders first. When migrating a passage into body blocks, remove its old copy from `statement` to avoid repeating it.

## Article with an interstitial ad and continuation

This is a complete feature section with an opening passage, an inventory ad, more paragraphs, and a final normal text link. Copy the entire section structure when learning the nesting. Keep `body_blocks` aligned with `lede`; keep `kicker` and `articleHeadingStyles` aligned with `headline`.

```yaml
- type: section_article_group
  section_label: Opinion
  articles:
  - article_layout: feature
    image_src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/2c5c9b94-2c4c-4c8a-f31f-efd111b91800/full?format=webp
    image_alt: AI Nutrition Label for GPT-5.6 Luna, showing the overall evaluation and category grades.
    kicker: AI & Information Design
    headline: The Label Isn't The Problem With the AI Nutrition Label
    articleHeadingStyles:
      fontSize: 28px
      lineHeight: 32px
    lede: |-
      <p>MIT's ImpactBench has given AI models nutrition labels, and I can see why. I already have a way of looking at this familiar object before I have read a line about what the model does.</p>

      <p>And yet I keep getting stuck on that notion of a serving. What is a serving of AI?</p>
    body_blocks:
    - type: ad-block
      show_top_rule: false
      show_bottom_rule: false
      items:
      - adId: interstitial-profasic-hydrolase-breyers-pharmagentic
        adRenderMode: snapshot
        adSnapshotPreset: native
    - type: text
      html: |-
        <p>How about a medical warning label, with its account of dose, interactions, and what one should avoid after taking it?</p>

        <p>I find myself returning to the choices that were made before anyone filled in a single row of the label.</p>
    more_link:
      label: Explore the AI Nutrition Labels →
      link:
        href: https://impactbench.media.mit.edu/nutrition
        label: nfl-dh-w43-y26 | AI Nutrition Label | ImpactBench
        category: design-research
        intent: read
        role: primary
  show_bottom_rule: false
  containerStyles:
    backgroundColor: '#ffffff'
```

`lede` renders before all body blocks. An alternative is to put the opening passage in a first `type: text` block and omit `lede`; the remaining blocks still follow in order. Keep each paragraph in one location.

To insert an ad into an existing long `lede`, leave the opening paragraphs in `lede`, move the remaining paragraphs into a text body block, and put an ad body block immediately before that continuation. The indentation of the moved HTML increases from six spaces to eight in this layout. Preserve its wording and blank paragraph breaks. If the ad is being moved from a standalone placement, remove that old placement unless a repeat is intentional.

The ad is an ordinary `ad-block` using the shared inventory, snapshot handling, image checks, and tracked links. Its source contains an `adId`; do not paste rendered ad HTML into the article text. Top and bottom rules are controlled on the ad block, separately from the article group's bottom rule.

## Two books with covers, an interior image, and follow-up links

Every article has its own cover and destination. The interior photograph belongs only to the second article. Its text resumes after the photograph; its follow-up link appears after the complete body. This example includes the primary and follow-up links explicitly so neither book loses its destination when the section changes.

```yaml
- type: section_article_group
  section_label: Books From An Adjacent Now
  articles:
  - article_layout: feature
    image_src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/3678d41a-3431-48b9-ea3d-b48e8db4f300/public?format=webp
    image_alt: A hand holds the worn teal cover of Farming in the Age of Intelligent Machines by Manuel DeLanda.
    kicker: Book Review · Manuel DeLanda
    headline: Farming in the Age of Intelligent Machines
    link:
      href: https://nearfuturelaboratory.com/library/2026/10/2026-10-18-war-in-the-age-of-intelligent-machines/
      label: nfl-dh-w43-y26 | Farming in the Age of Intelligent Machines | library | Manuel DeLanda
      category: books-writing
      intent: read
      role: primary
    lede: |-
      <p>DeLanda follows the Agrarian Intelligence Research Unit through its work on autonomous vehicles, farm operations, and earth monitoring.</p>
    more_link:
      label: Read the book review →
      link:
        href: https://nearfuturelaboratory.com/library/2026/10/2026-10-18-war-in-the-age-of-intelligent-machines/
        label: nfl-dh-w43-y26 | Farming in the Age of Intelligent Machines | library | Manuel DeLanda
        category: books-writing
        intent: read
        role: primary
  - article_layout: feature
    image_src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/36481ada-8759-45ad-a7cd-8766d3059000/full?format=webp
    image_alt: Worn cover of The Agricultural Machine by Nicholas Negroponte, arranged as a grid of gray squares.
    kicker: Book Review · Nicholas Negroponte
    headline: The Agricultural Machine
    link:
      href: https://nearfuturelaboratory.com/library/2010/11/the-architecture-machine/
      label: nfl-dh-w43-y26 | The Agricultural Machine | library | Nicholas Negroponte
      category: books-writing
      intent: read
      role: primary
    lede: |-
      <p>Negroponte describes the computational machines being investigated at MIT and their work in agriculture.</p>
    body_blocks:
    - type: text
      html: |-
        <p>The farm equipment is being designed and readied for manufacture.</p>
    - type: image
      src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/eb19c79c-cd36-4d0b-35eb-42ffec7e0400/full?format=webp
      alt: A man uses a light pen beside a CRT showing a combine harvester design.
      caption: A combine harvester design on a CRT.
    - type: text
      html: |-
        <p>The research continues at farm operating bases established on former civil defense and military sites.</p>
    more_link:
      label: Read the book review →
      link:
        href: https://nearfuturelaboratory.com/library/2010/11/the-architecture-machine/
        label: nfl-dh-w43-y26 | The Agricultural Machine | library | Nicholas Negroponte
        category: books-writing
        intent: read
        role: primary
  show_bottom_rule: false
```

These are the established destinations used for these two entries. Their URL paths preserve the library titles; keep the verified destination when the newsletter uses another title. For a different book, verify its actual library URL before replacing the link.

Keep the cover on the article when adding images inside `body_blocks`. The `feature` layout places the full cover above the copy. The `row` layout places it beside the copy on desktop and above it on mobile.

## Image captions

Use either form for an article’s lead image, the intro image, or a visual divider. Pick one form per image. The caption appears below the image.

```yaml
image_src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/5b0556fb-138e-4c9e-eb20-c784d3b68c00/w=600?format=webp
image_alt: Two graphs compare the AI 2027 forecast with measured AI task lengths.
image_caption: Ramez Naam compares the AI 2027 forecast with results from OpenAI and Google’s internal AI tests.
```

```yaml
image:
  src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/5b0556fb-138e-4c9e-eb20-c784d3b68c00/w=600?format=webp
  alt: Two graphs compare the AI 2027 forecast with measured AI task lengths.
  caption: Ramez Naam compares the AI 2027 forecast with results from OpenAI and Google’s internal AI tests.
```

- An entry with `type: image` inside `body_blocks` accepts either form above or the existing `src`, `alt`, and optional `caption` fields directly on the entry.
- For a Short Take, ad card, or speculative job, put `imageCaption` on the item beside `shortTakeId`, `adId`, or `jobRef`. Use `logoCaption` on a job item for its company mark.
- For masthead artwork, use `logo_caption` or `title_caption`. Legacy masthead and inline ad bars use one `image_caption` for their desktop and mobile ad images.

Captions are optional plain text. Keep alt text in its own field.

## Primary links and normal follow-up links

| Field | Position | Effect |
| --- | --- | --- |
| Article `link` | Alongside `headline` and `lede` | Primary destination for the cover and opening copy. Optional for an unlinked article. |
| Article `more_link` | Alongside that article's `body_blocks` | Underlined text after that article's complete body, before the next article. |
| Section `more_link` | Alongside `articles` and `section_label` | One follow-up after every article in the group. |
| Article `cta_label` | Alongside `headline` | Existing pill-style CTA using the primary destination. |

Use article-level `more_link` for a separate book-review link beneath each book. Use section-level `more_link` for a destination shared by the whole group. An article may have a primary destination and a different follow-up destination; give the two links the corresponding labels and categories. When both links have the same URL and click intent, keep their tracking metadata identical.

A complete section with one shared follow-up looks like this:

```yaml
- type: section_article_group
  section_label: Reading
  articles:
  - headline: Notes from the Laboratory
    lede: |-
      <p>The reading list continues in the library.</p>
  more_link:
    label: Browse the library →
    link:
      href: https://nearfuturelaboratory.com/library/
      label: nfl-dh-w43-y26 | Reading | library
      category: books-writing
      intent: read
      role: primary
  show_bottom_rule: false
```

Each `more_link` needs its own nonempty `label` and `link` or legacy `href`. A second `link:` aligned with an article's existing `link:` creates a duplicate key. Its tracking fields belong beneath `more_link.link`, as in the book examples.

## Inline references and typography

Use inline anchors for citations in prose and preserve their tracking attributes. This complete article leaves the primary card unlinked and places its inline references in a text body block.

```yaml
- type: section_article_group
  section_label: References
  articles:
  - headline: Reading the label
    articleHeadingStyles:
      fontSize: 28px
      lineHeight: 32px
    lede: |-
      <p>The label's history and methodology are available in the following sources.</p>
    body_blocks:
    - type: text
      html: |-
        <p><a href="https://www.fda.gov/important-nlea-dates" data-link-label="nfl-dh-w43-y26 | Nutrition Facts implementation dates | FDA" data-link-category="design-research" data-link-role="secondary" data-link-intent="read">Nutrition labeling history — FDA →</a><br><a href="https://impactbench.media.mit.edu/about" data-link-label="nfl-dh-w43-y26 | AI Nutrition Label methodology | ImpactBench" data-link-category="design-research" data-link-role="secondary" data-link-intent="read">ImpactBench methodology →</a></p>
  show_bottom_rule: false
```

Article prose links inherit the surrounding body font, size, and line height, with normal weight, `#333`, and an underline. Normal article follow-up links use the same typography. Their styling belongs to the template; adding more inline HTML styling to every reference is unnecessary.

Intro prose, article ledes, continuation text, and article follow-up links default to Georgia at 18px with 26px line height on desktop. Up to 599px wide, they share the 17px/1.3 mobile lock. `articleHeadingStyles` changes headings; `articleContentStyles` changes article copy; `articleLinkStyles` changes link styles. Group-level values apply to its articles, and an individual article may override them. Keep approved shared typography unless a particular change is intended.

## Standalone ad

A standalone ad belongs directly in `sections`, aligned with an article group or intro. It uses the same inventory contract as nested ads.

```yaml
- type: ad-block
  title: Track Your Daily Inference Dose
  show_top_rule: false
  show_bottom_rule: false
  items:
  - adId: apple-watch-inframaximal-6502-commerce-01
```

A linked media-only image without copy, a sponsor, or a link label appears without an automatic “Learn more” footer. Set `hideAdFooter: true` on an ad item to hide the sponsor and text link beneath the image while keeping the image linked. The label above the image remains visible. When no other card content is present, the complete image displays without an additional border, shadow, or inset.

Omitting `adRenderMode` uses the ordinary live card. To request a composed snapshot, add `adRenderMode: snapshot` and `adSnapshotPreset: native` beneath the same `- adId:` item, as in the interstitial example. One ad block contains one item. Use separate blocks for several ads.

The inventory is `/Users/julian/Code/nfl-editorial/src/content/ads.json`. Verify the chosen ID there or through the Editorial tools. The build supplies the image, copy, destination, sponsor, and tracking metadata. A missing ID is a build error. Standalone, intro, and article placements all use the shared card. Section titles and optional divider rules sit outside its frame; snapshots retain their composed presentation.

## Job card

A reference-only job section is sufficient:

```yaml
- type: speculative-job
  title: Tomorrow's Jobs Today
  containerStyles:
    backgroundColor: '#ffffff'
    padding: '8px 20px'
  cardStyles:
    padding: '6px 0'
  items:
  - jobRef: fdaa/platform-counter-inference-analyst
```

`containerStyles.padding` sets the inset around each job inside the colored area. The example gives each listing 8 px above and below and 20 px on each side. Set it to `'8px 0'` for zero side padding. Use the usual CSS order of top, right, bottom, and left for four values. The title shares the side inset. Existing `contentPadding` still supplies a horizontal inset, and the individual `paddingTop`, `paddingRight`, `paddingBottom`, and `paddingLeft` settings take precedence.

Set section-level `cardStyles.padding` for the space inside every job’s copy area. Use `items[].cardStyles` to override one listing. The default outer inset is `'15px 0'` and the default copy padding is `'24px 0'`.

The build reads `/Users/julian/Code/nfl-editorial/src/content/jobs/<jobRef>.mdx`, expands its newsletter copy, company logo, and media, and resolves the destination through the active publication registry. Preserve `company/role` syntax. A `jobRef` is a source reference, not a public URL.

Markdown builds, JSON builds, and normalized exports resolve bare job references. Missing or draft jobs, unavailable registered destinations, and incomplete cards block output. The renderer and Maizzle test sender reject empty or literal `undefined` job titles or destinations. Do not work around a missing lookup by filling guessed job links into the newsletter.

## Calendar event

Add `calendar_event` directly to `sections`. Supply the event time with a UTC offset, its duration in minutes, and the IANA time zone. Use `url` for the event or RSVP page. `calendarLink` selects a separate calendar action. With that field omitted, the build links to the generated `.ics` file.

```yaml
- type: calendar_event
  id: office-hours-n335
  title: Office Hours N°335
  startsAt: '2026-12-04T09:00:00-08:00'
  durationMinutes: 90
  timezone: America/Los_Angeles
  location: Zoom
  calendarLabel: Add to Google Calendar
  calendarLink:
    href: 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=Office+Hours+N%C2%B0335&dates=20261204T170000Z%2F20261204T183000Z&ctz=America%2FLos_Angeles&details=RSVP+on+Luma%3A+https%3A%2F%2Fluma.com%2F0h1mudgt&location=Zoom'
    label: Office Hours N335 | Add to Google Calendar
    category: events
    intent: attend-event
  eventLabel: RSVP on Luma
  url:
    href: https://luma.com/0h1mudgt
    label: Office Hours N335 | RSVP
    category: events
    intent: attend-event
```

For a new event, verify the RSVP page and set the Google Calendar `dates` to the same start and end instants in UTC. The card places the date beside the description and links on desktop. At 599px and below, the date appears above them.

## Sharing and commissions

A public issue with an `email_footer` gets a **Share this issue** callout above the footer. It offers **Forward by email** and **Open online** using the issue’s View Online destination. Add a `share_this` section to place it yourself or customize its copy and links.

The footer also includes the shared **Commissions, Collaborations, Integrated Roles** callout with **Let’s Talk** and **See How I Work**. The starter enables the default preset. Set `footer.footerCta.enabled: false` to omit it for an individual issue.

## Operator commands

Run these commands from `/Users/julian/Code/nfl-backoffice`. The examples use the existing w43 issue; substitute the intended issue ID for another newsletter. A command printed here is an instruction example; it does not itself authorize sending or deployment.

### 1. Check the source layout

```sh
cd /Users/julian/Code/nfl-backoffice
npm run lint:frontmatter-layout -- public/outbox/data/2026/nfl-dh-w43-y26.md
```

This checks source formatting. A clean result does not certify YAML/schema validity, remote links, or rendered output. Preview runs the parsing and template checks as part of rendering.

### 2. Preview while editing

```sh
npm run newsletter:preview -- nfl-dh-w43-y26 --edition full
```

For a public/full split preview:

```sh
npm run newsletter:preview -- nfl-dh-w43-y26 --edition both
```

Review files are written under `/Users/julian/Code/nfl-backoffice/output/newsletter-editions/2026/`. A full preview writes `nfl-dh-w43-y26__full.html`; a split preview also writes `nfl-dh-w43-y26__public.html`. Preview preserves the issue's publication status and deployable archive HTML. Validation failures shown during a preview remain unresolved until a canonical build passes.

### 3. Build and verify the intended edition

For the ordinary full issue:

```sh
npm run newsletter:build -- nfl-dh-w43-y26 --edition full
npm run newsletter:check-build -- nfl-dh-w43-y26 --edition full
```

The shorter `npm run newsletter:build -- nfl-dh-w43-y26` defaults to full for an ordinary issue ID. A public/full split requires `--edition both` explicitly; adding `sourceRef` does not select both editions automatically.

For a split issue:

```sh
npm run newsletter:build -- nfl-dh-w43-y26 --edition both
npm run newsletter:check-build -- nfl-dh-w43-y26 --edition both
```

| Build mode | Main HTML outputs under Backoffice |
| --- | --- |
| Full | `public/outbox/issues/2026/nfl-dh-w43-y26.html` |
| Preview/public edition | `output/newsletter-editions/2026/nfl-dh-w43-y26__public.html`, with the public archive mirror |
| Both | `output/newsletter-editions/2026/nfl-dh-w43-y26__public.html`, `nfl-dh-w43-y26__full.html`, and the public archive mirror |

`preview` is the edition name for public/preview destinations; the output filename uses `__public.html`. The `newsletter:preview` command is the separate private drafting workflow. Select the edition explicitly when the distinction matters.

For edition-sensitive artifact links, use a verified registry `sourceRef` in the tracked link object instead of inventing a destination from the slug. Public and full destinations come from the active registry. Ordinary external links and verified library URLs may use `href`.

The final build prepares web publication and prints `READY FOR SITE DEPLOYMENT`; deploying the site remains a separate action. Read [the completion policy](/Users/julian/Code/nfl-backoffice/docs/newsletter-build-completion-policy.md) for the authoritative gates.

### 4. Send a test only when requested

This command rebuilds the full edition, validates the final HTML and links, then sends the test:

```sh
npm run newsletter:build -- nfl-dh-w43-y26 --edition full --send-test
npm run newsletter:check-build -- nfl-dh-w43-y26 --edition full
```

The recipient is the configured `SES_TO`, or `bleeckerj@gmail.com` when Backoffice has no explicit recipient. Check the effective sender and recipient in the sender configuration and command output. Keep durable configuration in the approved `.env` files; do not add an inline environment override to the command.

The subject comes from an explicit `emailSubject`, `subject`, or `campaignSubject` when supplied; otherwise it uses the title and preheader. For `--edition both --send-test`, both editions build but only the full edition is sent as the test. SES acceptance confirms submission; it does not establish delivery or reading. This workflow does not dispatch the broadcast campaign.

### 5. Finish editing before the final receipt check

Source, schema, or rendered HTML changes invalidate the matching build receipt. Save the intended version, let the build finish, then check its receipt. After another edit, rebuild that version. Do not certify an earlier render as the current newsletter.

Build receipts live under `/Users/julian/Code/nfl-backoffice/output/newsletter-build-receipts/2026/`. Match the edition and any `--force` setting in the checker. `--force` waives supported recurring-content requirements; it does not waive malformed YAML, schema, job, link, or image failures.

## Troubleshooting

| Symptom | Check | Correction |
| --- | --- | --- |
| `bad indentation of a mapping entry` at `kicker` or a style field | The preceding `lede` or body block and the nearest `- type:` | Keep article fields at article indentation. Put ad/text continuations inside that article's `body_blocks`. The reported line may be where the parser noticed the problem. |
| Top-level `type: text` | Whether it was pasted alongside `section_article_group` | Move it into an article or intro `body_blocks`; retain the correct parent. |
| Article text repeats | The same passage in both `lede`/`statement` and a body text block | Keep the passage in one field. |
| The ad appears twice | A nested placement plus its old standalone placement | Remove the old placement when moving the ad. |
| YAML duplicate `link` key | Indentation of `more_link.link` | Nest the follow-up's destination beneath its own `more_link`. |
| A book loses its review destination | The article's `link` and `more_link.link` | Preserve both intended destinations when adding images or splitting the body. |
| A body image or caption disappears | Missing `type: image` or fields from more than one image form | Use `type: image` and one of the forms in [Image captions](#image-captions). |
| An unknown ad or job reference fails | Current inventory or canonical job plus active publication registry | Use the verified ID; repair the source/publication lookup rather than guessing a URL. |
| Job title or link is `undefined` in a received message | Which HTML was sent and whether its canonical build is current | Rebuild through the canonical path. The maintained renderer and test sender reject incomplete job cards. |
| `Source Markdown changed during this build` | Edits saved while rendering | Finish the intended edits and rebuild. Preserve the newer source. |
| `BUILD NOT CURRENT` after a successful build | The receipt's source, schema, output, edition, and force setting | Rebuild the current version and check the same edition/options. |
| Snapshot upload fallback warning | The snapshot result and Photarium namespace configuration | Inspect the rendered fallback and resolve upload configuration before requiring snapshot output. Do not substitute an unchecked local image path. |
| Gmail clipping warning | Final HTML size and rendered footer | Inspect the received test. Shorten or simplify only the intended copy/markup; image bytes themselves are not counted in the HTML size. |

## MCP use and limits

Start with `newsletter_get(issue_id="nfl-dh-w43-y26")`. Inspect the selected template with `newsletter_get_section_schema(section_type="section_article_group", template="near-future-lab-daily-headlines")` before constructing a new payload.

Maizzle's `get_template_authoring_guide(name="near-future-lab-daily-headlines")` returns this file on each call. `get_template_schema(name="near-future-lab-daily-headlines")` returns the full schema.

Generic Backoffice item/image tools target `items`; Daily Headlines article groups use `articles`. Do not use an item mutation to place an article photograph or an article-level follow-up. `newsletter_update_section` can replace an entire `articles` array, but performs a shallow section update and rewrites YAML. It has no expected-source-hash guard. Use a narrow source patch to preserve a hand-edited issue, reading the latest file first.

Maizzle's `build_newsletter` renders through its canonical renderer. It does not run Backoffice's edition selection or issue receipt gate. Maizzle's lint tool has a documented mismatch for reference-only job sections. See the [MCP coverage audit](../../docs/mcp-coverage-audit-2026-10-19.md). The Backoffice final build plus matching receipt check remains the release verification workflow.

## Starter requirements

Daily Headlines and Dense Discovery share the complete social-card controls. The canonical schema generator reads the current shared contract on every invocation and rejects a missing card schema or missing nested controls before returning Markdown. This check also runs for an already-connected Backoffice MCP client. Daily Headlines starters include the publication title, canonical logo, font defaults, logo nudges, image adjustments, footer controls, and animation settings; no background image is selected automatically.

Backoffice checks the resulting card again after starter cleanup and before writing. A null or incomplete card returns `saved: false` and preserves an existing draft when overwrite was requested. Authored optional settings on ordinary saves retain their existing behavior. Run `npm run test:newsletter-contracts` here and `npm run test:newsletter-starters` in Backoffice after changing the schema or generator.

## Short Takes

Use a standalone Short Take section. The registry ID supplies the image, alt text, default headline and caption, and any destination. For copy specific to an issue, set `headline`, `bodyText`, or both. Write each body paragraph on its own line. The email renders the headline and caption as selectable text. Older sources may still contain `snapshotImage`. The email uses the inventory photo.

```yaml
- type: short-take
  items:
  - shortTakeId: handbook-of-homemade-compute
    headline: The Handbook of Homemade Compute
```

To use the photo and alt text chosen for a specific export, set `imagePreset` on that item. For example, this issue uses the wide photo from the 4×5 edition. The email shows the whole photo at its natural proportions and keeps the text selectable.

```yaml
- type: short-take
  items:
  - shortTakeId: no-steering-wheel-no-horn
    imagePreset: 4x5
    bodyFontSize: 18px
    bodyLineHeight: 24px
```

Choose a key defined under `image.presets` for that Short Take. The build reports a missing preset. Omit `imagePreset` to use the primary photo.

Set any of `headlineFontSize`, `headlineLineHeight`, `bodyFontSize` and `bodyLineHeight` beside `shortTakeId` for this card. Use positive whole pixels such as `16px`. Leave out a field to keep its template default. The headline defaults to 24px with 30px line height and the body to 16px with 20px line height at every width. To adjust the headline too, add `headlineFontSize: 26px` and `headlineLineHeight: 32px` at the same indentation.

## Closing image

Use either `title` or `section_label` alongside `type` for the heading above the images. In the example below, `section_label: Today's Office` gives the same heading. If you supply both, a nonempty `title` takes precedence.

Place a `type: image` section immediately before `email_footer` for a closing photograph, illustration, or GIF. The existing `aesthetically-pleasing` name is interchangeable. Each item needs an image URL and descriptive alt text. Omit the optional heading and caption for an image-only ending.

```yaml
- type: image
  title: Today's Office
  items:
    - image:
        src: https://example.com/studio.jpg
        alt: A drafting table beside an open studio window.
        caption: The studio on Friday afternoon.
```

Use `items[].link` for a clickable image. Add `readMoreText` to show a separate text link to the same destination. The section and its items can each have a title and description.

For an image interstitial between sections, omit the heading and caption. The optional `show_top_rule` and `show_bottom_rule` fields each default to `false`. Set either to `true` to draw a 1 px divider on the corresponding edge.
