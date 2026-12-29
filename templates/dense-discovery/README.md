(# Dense Discovery — Template Notes)

💛 Gratitude

This email template is a tuned up fork within this repo, a Markdown-JSON-Python-Maizzle based production workflow. It's a work-in-progress building on a refactor of the <a href="https://densediscovery.com">Dense Discovery</a> newsletter's look and vibe, created by <a href="https://www.brizk.com">Kai Brach</a>. I have been a paid ‘friend of Dense Discovery’ for, well… I'm not sure how many years now. It's a great newsletter and I would encourage you to subscribe and become a paid member.

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`ad-block`](#ad-block)
- [`adjacency-editorial-remarks`](#adjacency-editorial-remarks)
- [`adjacency-feature`](#adjacency-feature)
- [`adjacency-help-wanted`](#adjacency-help-wanted)
- [`adjacency-job-posting`](#adjacency-job-posting)
- [`adjacency-todays-mix`](#adjacency-todays-mix)
- [`aesthetically-pleasing`](#aesthetically-pleasing)
- [`animated-image`](#animated-image)
- [`apps-sites`](#apps-sites)
- [`apps-sites-single-column`](#apps-sites-single-column)
- [`books-accessories`](#books-accessories)
- [`calendar_event`](#calendar_event)
- [`callout`](#callout)
- [`classifieds`](#classifieds)
- [`dispatch`](#dispatch)
- [`feature`](#feature)
- [`food-for-thought`](#food-for-thought)
- [`image`](#image)
- [`indie-mag`](#indie-mag)
- [`indie-mag-single-column`](#indie-mag-single-column)
- [`inline_cta`](#inline_cta)
- [`microdrop-institution-service`](#microdrop-institution-service)
- [`microdrop-product-launch`](#microdrop-product-launch)
- [`quote`](#quote)
- [`short-take`](#short-take)
- [`signals-adjacent-now`](#signals-adjacent-now)
- [`single-column`](#single-column)
- [`speculative-job`](#speculative-job)
- [`sponsor`](#sponsor)
- [`visual_dingbat`](#visual_dingbat)
- [`footer`](#footer)
- [`darkModePolicy`](#darkmodepolicy)
- [`header`](#header)
- [`intro`](#intro)
- [`socialCard`](#socialcard)
- [`Issue settings`](#issue-settings)

### `ad-block`

Insert a standalone ad from Editorial inventory. Supply an existing `adId`; the build supplies the artwork, destination, and available copy.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"ad-block"` | — |
| `show_bottom_rule` | Optional | boolean | Render the light divider after the ad unless explicitly false. Default `true`. |
| `title` | Optional | string or null | Plain-text section heading. Author punctuation directly; the renderer escapes HTML once, preserving literal entity text and treating markup as text. |
| `containerStyles` | Compatibility | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Compatibility | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `containerStyles.borderRadius` | Compatibility | string or null | Optional CSS radius applied to the section's outer corners, such as 10px. |
| `sectionHeaderHeadingStylesInline` | Build-supplied | string or null | Build-generated heading CSS; font-family values, including fallback fonts, are normalized before serialization to avoid escaped quotes in CSS inlining. |
| `description` | Optional | string or null | — |
| `descriptionStyles` | Build-supplied | object | Generated during rendering; omit from authored source. |
| `descriptionStyles.fontFamily` | Compatibility | string or null | — |
| `descriptionStyles.fontSize` | Compatibility | string or null | — |
| `descriptionStyles.lineHeight` | Compatibility | string or null | — |
| `descriptionStyles.fontWeight` | Compatibility | string or null | — |
| `descriptionStyles.color` | Compatibility | string or null | — |
| `descriptionStyles.textAlign` | Compatibility | string or null | — |
| `contentStyles` | Compatibility | object or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | — |
| `items[].label` | Compatibility | string or null | — |
| `items[].renderMode` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `items[].commerce` | Compatibility | object | — |
| `items[].commerce.lockup` | Compatibility | object | — |
| `items[].commerce.lockup.pricePositionStyle` | Compatibility | string or null | — |
| `items[].commerce.lockup.textColor` | Compatibility | string or null | — |
| `items[].commerce.lockup.iconPositionStyle` | Compatibility | string or null | — |
| `items[].commerce.presentation` | Compatibility | `"compact-band"`, `"body"`, `"overlay-lockup"` | Default `"compact-band"`. |
| `items[].commerce.reviewCountText` | Compatibility | string or null | — |
| `items[].commerce.priceText` | Compatibility | string or null | — |
| `items[].commerce.icon` | Compatibility | object | — |
| `items[].commerce.icon.src` | Compatibility | string or null | — |
| `items[].commerce.icon.altText` | Compatibility | string or null | — |
| `items[].commerce.rating` | Compatibility | number or string | Pattern `^\d+(?:\.\d+)?(?:px)?$`. Range 0–open. |
| `items[].commerce.reviewCount` | Compatibility | number or string | Pattern `^\d+(?:\.\d+)?(?:px)?$`. Range 0–open. |
| `items[].commerce.availability` | Compatibility | string or null | — |
| `items[].link` | Compatibility | see alternatives / string or null / object | — |
| `items[].link.href` | Compatibility | string | — |
| `items[].link.label` | Compatibility | string | — |
| `items[].link.category` | Compatibility | string | — |
| `items[].link.intent` | Compatibility | string | — |
| `items[].link.role` | Compatibility | string | — |
| `items[].link.interest` | Compatibility | string | — |
| `items[].link.interests` | Compatibility | array | — |
| `items[].link.interests[]` | Compatibility | string | — |
| `items[].readMoreLink` | Compatibility | see alternatives / string or null / object | — |
| `items[].readMoreLink.href` | Compatibility | string | — |
| `items[].readMoreLink.label` | Compatibility | string | — |
| `items[].readMoreLink.category` | Compatibility | string | — |
| `items[].readMoreLink.intent` | Compatibility | string | — |
| `items[].readMoreLink.role` | Compatibility | string | — |
| `items[].readMoreLink.interest` | Compatibility | string | — |
| `items[].readMoreLink.interests` | Compatibility | array | — |
| `items[].readMoreLink.interests[]` | Compatibility | string | — |
| `items[].content` | Compatibility | object | — |
| `items[].content.id` | Compatibility | string | Authored content IDs are retained in HTML. When no ID is authored, Dense Discovery may omit a URL-derived data-content-id that the sending platform can reconstruct exactly from href; the full ID remains in the tracking manifest. Length 1–unlimited. |
| `items[].content.label` | Compatibility | string | Length 1–unlimited. |
| `items[].content.category` | Compatibility | string | Length 1–unlimited. |
| `items[].content.tags` | Compatibility | array | — |
| `items[].content.tags[]` | Compatibility | string | Length 1–unlimited. |
| `items[].title` | Compatibility | string or null | Heading above this ad's image. Overrides the inventory label; an empty string hides the heading. |
| `items[].description` | Compatibility | string or null | — |
| `items[].sponsor` | Compatibility | string or null | — |
| `items[].readMoreText` | Compatibility | string or null | — |
| `items[].adId` | Optional | string or null | Editorial inventory ID. Optional inventory endorsements render as live text above the original image. Commerce ads retain their Compact Band with live logo, price, and optional ratings. A linked media-only image without copy, a sponsor, or a link label appears without an automatic “Learn more” footer. |
| `labelStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `headingStyles` | Compatibility | object or null | — |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `linkStyles` | Compatibility | object or null | — |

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

**Example 4 with divider settings**

```yaml
sections:
  - type: ad-block
    show_bottom_rule: true
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - {}
      - adId: null
      - {}
```

**Example 5 with divider settings**

```yaml
sections:
  - type: ad-block
    show_bottom_rule: false
```

**Example 6**

```yaml
sections:
  - type: ad-block
    title: null
```

**Example 7**

```yaml
sections:
  - type: ad-block
    description: null
```

### `adjacency-editorial-remarks`

Place a short editorial note between cards. Use the body for the note and the footer action only when it has a destination.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"adjacency-editorial-remarks"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `bodyHtml` | Optional | string or null | — |
| `contentStyles` | Optional | object or null | — |
| `footerCta` | Optional | object | — |
| `footerCta.eyebrow` | Optional | string or null | — |
| `footerCta.textHtml` | Optional | string or null | — |
| `footerCta.primaryAction` | Optional | object | — |
| `footerCta.primaryAction.url` | Optional | see alternatives / string or null / object | — |
| `footerCta.primaryAction.url.href` | Required | string | — |
| `footerCta.primaryAction.url.label` | Optional | string | — |
| `footerCta.primaryAction.url.category` | Optional | string | — |
| `footerCta.primaryAction.url.intent` | Optional | string | — |
| `footerCta.primaryAction.url.role` | Optional | string | — |
| `footerCta.primaryAction.url.interest` | Optional | string | — |
| `footerCta.primaryAction.url.interests` | Optional | array | — |
| `footerCta.primaryAction.url.interests[]` | Array item | string | — |
| `footerCta.primaryAction.label` | Optional | string or null | — |
| `footerCta.primaryAction.enabled` | Optional | boolean | Whether this footer action is displayed. Default `true`. |
| `footerCta.secondaryAction` | Optional | object | — |
| `footerCta.secondaryAction.url` | Optional | see alternatives / string or null / object | — |
| `footerCta.secondaryAction.url.href` | Required | string | — |
| `footerCta.secondaryAction.url.label` | Optional | string | — |
| `footerCta.secondaryAction.url.category` | Optional | string | — |
| `footerCta.secondaryAction.url.intent` | Optional | string | — |
| `footerCta.secondaryAction.url.role` | Optional | string | — |
| `footerCta.secondaryAction.url.interest` | Optional | string | — |
| `footerCta.secondaryAction.url.interests` | Optional | array | — |
| `footerCta.secondaryAction.url.interests[]` | Array item | string | — |
| `footerCta.secondaryAction.label` | Optional | string or null | — |
| `footerCta.secondaryAction.enabled` | Optional | boolean | Whether this footer action is displayed. Default `true`. |
| `ctaLink` | Optional | see alternatives / string or null / object | — |
| `ctaLink.href` | Required | string | — |
| `ctaLink.label` | Optional | string | — |
| `ctaLink.category` | Optional | string | — |
| `ctaLink.intent` | Optional | string | — |
| `ctaLink.role` | Optional | string | — |
| `ctaLink.interest` | Optional | string | — |
| `ctaLink.interests` | Optional | array | — |
| `ctaLink.interests[]` | Array item | string | — |
| `ctaText` | Optional | string or null | — |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `items` | Legacy | array | Legacy empty collection; this section renders its own named content fields. |
| `items[]` | Compatibility | object | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, second action**

```yaml
sections:
  - type: adjacency-editorial-remarks
    containerStyles:
      backgroundColor: "#ffffff"
    bodyHtml: <p>Example Body content.</p>
    contentStyles: {}
    footerCta:
      eyebrow: Example Eyebrow
      textHtml: <p>Example Text content.</p>
      primaryAction:
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        enabled: true
      secondaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
    ctaLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    ctaText: Read more
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, second action**

```yaml
sections:
  - type: adjacency-editorial-remarks
    containerStyles:
      backgroundColor: "#ffffff"
    bodyHtml: <p>Example Body content.</p>
    contentStyles: {}
    footerCta:
      eyebrow: Example Eyebrow
      textHtml: <p>Example Text content.</p>
      primaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
      secondaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
    ctaLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    ctaText: Read more
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, second action**

```yaml
sections:
  - type: adjacency-editorial-remarks
    containerStyles:
      backgroundColor: null
    bodyHtml: <p>Example Body content.</p>
    contentStyles: {}
    footerCta:
      eyebrow: Example Eyebrow
      textHtml: <p>Example Text content.</p>
      primaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
      secondaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
    ctaLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    ctaText: Read more
    headingStyles: {}
    linkStyles: {}
```

**Example 4**

```yaml
sections:
  - type: adjacency-editorial-remarks
    bodyHtml: null
```

**Example 5**

```yaml
sections:
  - type: adjacency-editorial-remarks
    footerCta:
      eyebrow: null
```

**Example 6**

```yaml
sections:
  - type: adjacency-editorial-remarks
    footerCta:
      textHtml: null
```

**Example 7**

```yaml
sections:
  - type: adjacency-editorial-remarks
    footerCta:
      primaryAction:
        label: null
```

**Example 8**

```yaml
sections:
  - type: adjacency-editorial-remarks
    footerCta:
      primaryAction:
        enabled: false
```

**Example 9**

```yaml
sections:
  - type: adjacency-editorial-remarks
    footerCta:
      secondaryAction:
        url: https://nearfuturelaboratory.com
```

**Example 10 with second action**

```yaml
sections:
  - type: adjacency-editorial-remarks
    footerCta:
      secondaryAction:
        label: null
```

**Example 11**

```yaml
sections:
  - type: adjacency-editorial-remarks
    footerCta:
      secondaryAction:
        enabled: false
```

**Example 12**

```yaml
sections:
  - type: adjacency-editorial-remarks
    ctaLink: https://nearfuturelaboratory.com
```

**Example 13**

```yaml
sections:
  - type: adjacency-editorial-remarks
    ctaText: null
```

### `adjacency-feature`

Lead with a feature article, its hero image, byline, and body. Keep the excerpt and follow-up action with the story.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"adjacency-feature"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `rubric` | Optional | string or null | — |
| `labelStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `dek` | Optional | string or null | — |
| `author` | Optional | string or null | — |
| `dateLabel` | Optional | string or null | — |
| `tags` | Optional | string or array or null | — |
| `tags[]` | Array item | string | — |
| `explainerHtml` | Optional | string or null | — |
| `heroImage` | Optional | object | — |
| `heroImage.src` | Optional | string or null | — |
| `heroImage.alt` | Optional | string or null | — |
| `heroImage.caption` | Optional | string or null | — |
| `heroImage.credit` | Optional | string or null | — |
| `bodyHtml` | Optional | string or null | — |
| `contentStyles` | Optional | object or null | — |
| `footerCta` | Optional | object | — |
| `footerCta.eyebrow` | Optional | string or null | — |
| `footerCta.textHtml` | Optional | string or null | — |
| `footerCta.primaryAction` | Optional | object | — |
| `footerCta.primaryAction.url` | Optional | see alternatives / string or null / object | — |
| `footerCta.primaryAction.url.href` | Required | string | — |
| `footerCta.primaryAction.url.label` | Optional | string | — |
| `footerCta.primaryAction.url.category` | Optional | string | — |
| `footerCta.primaryAction.url.intent` | Optional | string | — |
| `footerCta.primaryAction.url.role` | Optional | string | — |
| `footerCta.primaryAction.url.interest` | Optional | string | — |
| `footerCta.primaryAction.url.interests` | Optional | array | — |
| `footerCta.primaryAction.url.interests[]` | Array item | string | — |
| `footerCta.primaryAction.label` | Optional | string or null | — |
| `footerCta.primaryAction.enabled` | Optional | boolean | Whether this footer action is displayed. Default `true`. |
| `footerCta.secondaryAction` | Optional | object | — |
| `footerCta.secondaryAction.url` | Optional | see alternatives / string or null / object | — |
| `footerCta.secondaryAction.url.href` | Required | string | — |
| `footerCta.secondaryAction.url.label` | Optional | string | — |
| `footerCta.secondaryAction.url.category` | Optional | string | — |
| `footerCta.secondaryAction.url.intent` | Optional | string | — |
| `footerCta.secondaryAction.url.role` | Optional | string | — |
| `footerCta.secondaryAction.url.interest` | Optional | string | — |
| `footerCta.secondaryAction.url.interests` | Optional | array | — |
| `footerCta.secondaryAction.url.interests[]` | Array item | string | — |
| `footerCta.secondaryAction.label` | Optional | string or null | — |
| `footerCta.secondaryAction.enabled` | Optional | boolean | Whether this footer action is displayed. Default `true`. |
| `ctaLink` | Optional | see alternatives / string or null / object | — |
| `ctaLink.href` | Required | string | — |
| `ctaLink.label` | Optional | string | — |
| `ctaLink.category` | Optional | string | — |
| `ctaLink.intent` | Optional | string | — |
| `ctaLink.role` | Optional | string | — |
| `ctaLink.interest` | Optional | string | — |
| `ctaLink.interests` | Optional | array | — |
| `ctaLink.interests[]` | Array item | string | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `ctaText` | Optional | string or null | — |
| `items` | Legacy | array | Legacy empty collection; this section renders its own named content fields. |
| `items[]` | Compatibility | object | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |
| `canonicalUrl` | Legacy | string | Legacy source reference. The rendered article action uses ctaLink; this field does not change its destination. |

**Example 1 with background color, caption, second action**

```yaml
sections:
  - type: adjacency-feature
    title: Field Notes
    containerStyles:
      backgroundColor: "#ffffff"
    rubric: Example Rubric
    dek: Example Dek
    author: Author Name
    dateLabel: Example Date label
    tags:
      - design
    explainerHtml: <p>Example Explainer content.</p>
    heroImage:
      src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      alt: Image description for accessibility
      caption: The studio in the afternoon.
      credit: Example Credit
    bodyHtml: <p>Example Body content.</p>
    contentStyles: {}
    footerCta:
      eyebrow: Example Eyebrow
      textHtml: <p>Example Text content.</p>
      primaryAction:
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        enabled: true
      secondaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
    ctaLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    ctaText: Read more
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, second action**

```yaml
sections:
  - type: adjacency-feature
    title: Field Notes
    containerStyles:
      backgroundColor: "#ffffff"
    rubric: Example Rubric
    dek: Example Dek
    author: Author Name
    dateLabel: Example Date label
    tags:
      - design
    explainerHtml: <p>Example Explainer content.</p>
    heroImage:
      src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      alt: Image description for accessibility
      caption: The studio in the afternoon.
      credit: Example Credit
    bodyHtml: <p>Example Body content.</p>
    contentStyles: {}
    footerCta:
      eyebrow: Example Eyebrow
      textHtml: <p>Example Text content.</p>
      primaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
      secondaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
    ctaLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    ctaText: Read more
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, second action**

```yaml
sections:
  - type: adjacency-feature
    title: Field Notes
    containerStyles:
      backgroundColor: null
    rubric: Example Rubric
    dek: Example Dek
    author: Author Name
    dateLabel: Example Date label
    tags:
      - design
    explainerHtml: <p>Example Explainer content.</p>
    heroImage:
      src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      alt: Image description for accessibility
      caption: The studio in the afternoon.
      credit: Example Credit
    bodyHtml: <p>Example Body content.</p>
    contentStyles: {}
    footerCta:
      eyebrow: Example Eyebrow
      textHtml: <p>Example Text content.</p>
      primaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
      secondaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
    ctaLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    ctaText: Read more
    headingStyles: {}
    linkStyles: {}
```

**Example 4**

```yaml
sections:
  - type: adjacency-feature
    rubric: null
```

**Example 5**

```yaml
sections:
  - type: adjacency-feature
    title: null
```

**Example 6**

```yaml
sections:
  - type: adjacency-feature
    dek: null
```

**Example 7**

```yaml
sections:
  - type: adjacency-feature
    author: null
```

**Example 8**

```yaml
sections:
  - type: adjacency-feature
    dateLabel: null
```

**Example 9**

```yaml
sections:
  - type: adjacency-feature
    tags: Field Notes
```

**Example 10**

```yaml
sections:
  - type: adjacency-feature
    explainerHtml: null
```

**Example 11**

```yaml
sections:
  - type: adjacency-feature
    heroImage:
      src: null
```

**Example 12**

```yaml
sections:
  - type: adjacency-feature
    heroImage:
      alt: null
```

**Example 13 with caption**

```yaml
sections:
  - type: adjacency-feature
    heroImage:
      caption: null
```

**Example 14**

```yaml
sections:
  - type: adjacency-feature
    heroImage:
      credit: null
```

**Example 15**

```yaml
sections:
  - type: adjacency-feature
    bodyHtml: null
```

**Example 16**

```yaml
sections:
  - type: adjacency-feature
    footerCta:
      eyebrow: null
```

**Example 17**

```yaml
sections:
  - type: adjacency-feature
    footerCta:
      textHtml: null
```

**Example 18**

```yaml
sections:
  - type: adjacency-feature
    footerCta:
      primaryAction:
        label: null
```

**Example 19**

```yaml
sections:
  - type: adjacency-feature
    footerCta:
      primaryAction:
        enabled: false
```

**Example 20**

```yaml
sections:
  - type: adjacency-feature
    footerCta:
      secondaryAction:
        url: https://nearfuturelaboratory.com
```

**Example 21 with second action**

```yaml
sections:
  - type: adjacency-feature
    footerCta:
      secondaryAction:
        label: null
```

**Example 22**

```yaml
sections:
  - type: adjacency-feature
    footerCta:
      secondaryAction:
        enabled: false
```

**Example 23**

```yaml
sections:
  - type: adjacency-feature
    ctaLink: https://nearfuturelaboratory.com
```

**Example 24**

```yaml
sections:
  - type: adjacency-feature
    ctaText: null
```

### `adjacency-help-wanted`

Present a set of help-wanted listings with a shared heading. Give each listing its own content and destination.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"adjacency-help-wanted"` | — |
| `eyebrow` | Optional | string or null | — |
| `heading` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | — |
| `items[].sourceRef` | Optional | string or null | — |
| `items[].publicUrl` | Optional | see alternatives / string or null / object | — |
| `items[].publicUrl.href` | Required | string | — |
| `items[].publicUrl.label` | Optional | string | — |
| `items[].publicUrl.category` | Optional | string | — |
| `items[].publicUrl.intent` | Optional | string | — |
| `items[].publicUrl.role` | Optional | string | — |
| `items[].publicUrl.interest` | Optional | string | — |
| `items[].publicUrl.interests` | Optional | array | — |
| `items[].publicUrl.interests[]` | Array item | string | — |
| `items[].companyLogo` | Optional | object | — |
| `items[].companyLogo.url` | Optional | see alternatives / string or null / object | — |
| `items[].companyLogo.url.href` | Required | string | — |
| `items[].companyLogo.url.label` | Optional | string | — |
| `items[].companyLogo.url.category` | Optional | string | — |
| `items[].companyLogo.url.intent` | Optional | string | — |
| `items[].companyLogo.url.role` | Optional | string | — |
| `items[].companyLogo.url.interest` | Optional | string | — |
| `items[].companyLogo.url.interests` | Optional | array | — |
| `items[].companyLogo.url.interests[]` | Array item | string | — |
| `items[].companyLogo.altText` | Optional | string or null | — |
| `items[].company` | Optional | string or null | — |
| `items[].title` | Optional | string or null | — |
| `items[].location` | Optional | string or null | — |
| `items[].department` | Optional | string or null | — |
| `items[].posted` | Optional | string or null | — |
| `items[].ledeHtml` | Optional | string or null | — |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `contentStyles` | Optional | object or null | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color**

```yaml
sections:
  - type: adjacency-help-wanted
    items:
      - title: Field Notes
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        companyLogo:
          url:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          altText: Image description for accessibility
        company: Example Company
        location: Example Location
        department: Example Department
        posted: Example Posted
        ledeHtml: <p>Example Lede content.</p>
    eyebrow: null
    heading: Example Heading
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color**

```yaml
sections:
  - type: adjacency-help-wanted
    items:
      - title: Field Notes
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        companyLogo:
          url:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          altText: Image description for accessibility
        company: Example Company
        location: Example Location
        department: Example Department
        posted: Example Posted
        ledeHtml: <p>Example Lede content.</p>
    eyebrow: Example Eyebrow
    heading: Example Heading
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color**

```yaml
sections:
  - type: adjacency-help-wanted
    items:
      - title: Field Notes
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        companyLogo:
          url:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          altText: Image description for accessibility
        company: Example Company
        location: Example Location
        department: Example Department
        posted: Example Posted
        ledeHtml: <p>Example Lede content.</p>
      - title: Field Notes
        sourceRef: null
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        companyLogo:
          url:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          altText: Image description for accessibility
        company: Example Company
        location: Example Location
        department: Example Department
        posted: Example Posted
        ledeHtml: <p>Example Lede content.</p>
      - title: Field Notes
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl: https://nearfuturelaboratory.com
        companyLogo:
          url:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          altText: Image description for accessibility
        company: Example Company
        location: Example Location
        department: Example Department
        posted: Example Posted
        ledeHtml: <p>Example Lede content.</p>
      - title: Field Notes
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        companyLogo:
          url: https://nearfuturelaboratory.com
          altText: Image description for accessibility
        company: Example Company
        location: Example Location
        department: Example Department
        posted: Example Posted
        ledeHtml: <p>Example Lede content.</p>
      - title: Field Notes
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        companyLogo:
          url:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          altText: null
        company: Example Company
        location: Example Location
        department: Example Department
        posted: Example Posted
        ledeHtml: <p>Example Lede content.</p>
      - title: Field Notes
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        companyLogo:
          url:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          altText: Image description for accessibility
        company: null
        location: Example Location
        department: Example Department
        posted: Example Posted
        ledeHtml: <p>Example Lede content.</p>
      - title: null
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        companyLogo:
          url:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          altText: Image description for accessibility
        company: Example Company
        location: Example Location
        department: Example Department
        posted: Example Posted
        ledeHtml: <p>Example Lede content.</p>
      - title: Field Notes
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        companyLogo:
          url:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          altText: Image description for accessibility
        company: Example Company
        location: null
        department: Example Department
        posted: Example Posted
        ledeHtml: <p>Example Lede content.</p>
      - title: Field Notes
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        companyLogo:
          url:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          altText: Image description for accessibility
        company: Example Company
        location: Example Location
        department: null
        posted: Example Posted
        ledeHtml: <p>Example Lede content.</p>
      - title: Field Notes
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        companyLogo:
          url:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          altText: Image description for accessibility
        company: Example Company
        location: Example Location
        department: Example Department
        posted: null
        ledeHtml: <p>Example Lede content.</p>
      - title: Field Notes
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        companyLogo:
          url:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          altText: Image description for accessibility
        company: Example Company
        location: Example Location
        department: Example Department
        posted: Example Posted
        ledeHtml: null
    eyebrow: Example Eyebrow
    heading: Example Heading
    containerStyles:
      backgroundColor: null
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 4**

```yaml
sections:
  - type: adjacency-help-wanted
    heading: null
```

### `adjacency-job-posting`

Present the full job notice, its employer identity, role details, and application action. Put the application destination on the role.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"adjacency-job-posting"` | — |
| `jobStyles` | Build-supplied | object | Generated during rendering; omit from authored source. |
| `jobStyles.shell` | Compatibility | string or null | — |
| `jobStyles.header` | Compatibility | string or null | — |
| `jobStyles.headerInner` | Compatibility | string or null | — |
| `jobStyles.companyIcon` | Compatibility | string or null | — |
| `jobStyles.company` | Compatibility | string or null | — |
| `jobStyles.companyTagline` | Compatibility | string or null | — |
| `jobStyles.title` | Compatibility | string or null | — |
| `jobStyles.tag` | Compatibility | string or null | — |
| `jobStyles.metaChip` | Compatibility | string or null | — |
| `jobStyles.metaRow` | Compatibility | string or null | — |
| `jobStyles.ctaPrimary` | Compatibility | string or null | — |
| `jobStyles.ctaSecondary` | Compatibility | string or null | — |
| `jobStyles.contentSection` | Compatibility | string or null | — |
| `jobStyles.sectionHeading` | Compatibility | string or null | — |
| `jobStyles.divider` | Compatibility | string or null | — |
| `jobStyles.list` | Compatibility | string or null | — |
| `jobStyles.listItem` | Compatibility | string or null | — |
| `jobStyles.compensationBox` | Compatibility | string or null | — |
| `jobStyles.sourceLink` | Compatibility | string or null | — |
| `jobStyles.footerNotesBox` | Compatibility | string or null | — |
| `jobStyles.footerCtaBox` | Compatibility | string or null | — |
| `companyIcon` | Optional | object | — |
| `companyIcon.src` | Optional | string or null | — |
| `companyIcon.alt` | Optional | string or null | — |
| `companyLogo` | Optional | object | Hosted full company logo, rendered at its natural aspect ratio in the job header. |
| `companyLogo.src` | Optional | string | — |
| `companyLogo.alt` | Optional | string | — |
| `company` | Optional | string or null | — |
| `companyTagline` | Optional | string or null | — |
| `title` | Optional | string or null | — |
| `tags` | Optional | array or null | — |
| `tags[]` | Array item | string | — |
| `jobPresentation` | Build-supplied | object | Generated during rendering; omit from authored source. |
| `jobPresentation.metaPresentation` | Compatibility | string or null | — |
| `location` | Optional | string or null | — |
| `team` | Optional | string or null | — |
| `department` | Optional | string or null | — |
| `employmentType` | Optional | string or null | — |
| `posted` | Optional | string or null | — |
| `roleNumber` | Optional | string or null | — |
| `weeklyHours` | Optional | string or null | — |
| `applyUrl` | Optional | see alternatives / string or null / object | — |
| `applyUrl.href` | Required | string | — |
| `applyUrl.label` | Optional | string | — |
| `applyUrl.category` | Optional | string | — |
| `applyUrl.intent` | Optional | string | — |
| `applyUrl.role` | Optional | string | — |
| `applyUrl.interest` | Optional | string | — |
| `applyUrl.interests` | Optional | array | — |
| `applyUrl.interests[]` | Array item | string | — |
| `applyLabel` | Optional | string or null | — |
| `locationPickerUrl` | Optional | see alternatives / string or null / object | — |
| `locationPickerUrl.href` | Required | string | — |
| `locationPickerUrl.label` | Optional | string | — |
| `locationPickerUrl.category` | Optional | string | — |
| `locationPickerUrl.intent` | Optional | string | — |
| `locationPickerUrl.role` | Optional | string | — |
| `locationPickerUrl.interest` | Optional | string | — |
| `locationPickerUrl.interests` | Optional | array | — |
| `locationPickerUrl.interests[]` | Array item | string | — |
| `locationPickerLabel` | Optional | string or null | — |
| `summaryHtml` | Optional | string or null | — |
| `descriptionHtml` | Optional | string or null | — |
| `lists` | Optional | array | — |
| `lists[]` | Array item | object | — |
| `lists[].title` | Optional | string or null | — |
| `lists[].itemsHtml` | Build-supplied | array | Build-generated HTML derived from items. Legacy HTML-only lists are accepted when items is absent; items takes precedence when both fields exist. Do not maintain a second copy in editable sources. |
| `lists[].itemsHtml[]` | Compatibility | string or null | — |
| `lists[].id` | Optional | string or null | — |
| `lists[].items` | Optional | array | Authoritative editable job-list entries. Inline Markdown is converted to HTML during the build, replacing any stale itemsHtml copy. |
| `lists[].items[]` | Array item | string or null | — |
| `payRangeHtml` | Optional | string or null | — |
| `bodyHtml` | Optional | string or null | — |
| `originalSourceUrl` | Optional | see alternatives / string or null / object | — |
| `originalSourceUrl.href` | Required | string | — |
| `originalSourceUrl.label` | Optional | string | — |
| `originalSourceUrl.category` | Optional | string | — |
| `originalSourceUrl.intent` | Optional | string | — |
| `originalSourceUrl.role` | Optional | string | — |
| `originalSourceUrl.interest` | Optional | string | — |
| `originalSourceUrl.interests` | Optional | array | — |
| `originalSourceUrl.interests[]` | Array item | string | — |
| `footerNotesHtml` | Optional | array or null | — |
| `footerNotesHtml[]` | Array item | string | — |
| `footerCta` | Optional | object | — |
| `footerCta.eyebrow` | Optional | string or null | — |
| `footerCta.textHtml` | Optional | string or null | — |
| `footerCta.primaryAction` | Optional | object | — |
| `footerCta.primaryAction.url` | Optional | see alternatives / string or null / object | — |
| `footerCta.primaryAction.url.href` | Required | string | — |
| `footerCta.primaryAction.url.label` | Optional | string | — |
| `footerCta.primaryAction.url.category` | Optional | string | — |
| `footerCta.primaryAction.url.intent` | Optional | string | — |
| `footerCta.primaryAction.url.role` | Optional | string | — |
| `footerCta.primaryAction.url.interest` | Optional | string | — |
| `footerCta.primaryAction.url.interests` | Optional | array | — |
| `footerCta.primaryAction.url.interests[]` | Array item | string | — |
| `footerCta.primaryAction.label` | Optional | string or null | — |
| `footerCta.primaryAction.enabled` | Optional | boolean | Whether this footer action is displayed. Default `true`. |
| `footerCta.secondaryAction` | Optional | object | — |
| `footerCta.secondaryAction.url` | Optional | see alternatives / string or null / object | — |
| `footerCta.secondaryAction.url.href` | Required | string | — |
| `footerCta.secondaryAction.url.label` | Optional | string | — |
| `footerCta.secondaryAction.url.category` | Optional | string | — |
| `footerCta.secondaryAction.url.intent` | Optional | string | — |
| `footerCta.secondaryAction.url.role` | Optional | string | — |
| `footerCta.secondaryAction.url.interest` | Optional | string | — |
| `footerCta.secondaryAction.url.interests` | Optional | array | — |
| `footerCta.secondaryAction.url.interests[]` | Array item | string | — |
| `footerCta.secondaryAction.label` | Optional | string or null | — |
| `footerCta.secondaryAction.enabled` | Optional | boolean | Whether this footer action is displayed. Default `true`. |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `items` | Legacy | array | Legacy empty collection; this section renders its own named content fields. |
| `items[]` | Compatibility | object | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `contentStyles` | Optional | object or null | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |
| `brandVariant` | Optional | string or null | — |
| `canonicalUrl` | Optional | see alternatives / string or null / object | — |
| `canonicalUrl.href` | Required | string | — |
| `canonicalUrl.label` | Optional | string | — |
| `canonicalUrl.category` | Optional | string | — |
| `canonicalUrl.intent` | Optional | string | — |
| `canonicalUrl.role` | Optional | string | — |
| `canonicalUrl.interest` | Optional | string | — |
| `canonicalUrl.interests` | Optional | array | — |
| `canonicalUrl.interests[]` | Array item | string | — |

**Example 1 with background color, second action**

```yaml
sections:
  - type: adjacency-job-posting
    title: Field Notes
    companyIcon:
      src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      alt: Image description for accessibility
    companyLogo:
      src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      alt: Image description for accessibility
    company: Example Company
    companyTagline: Example Company tagline
    tags:
      - design-technology
      - organizational-imagination
      - brand
      - prototyping
    location: Example Location
    team: Example Team
    department: Example Department
    employmentType: Example Employment type
    posted: Example Posted
    roleNumber: Example Role number
    weeklyHours: Example Weekly hours
    applyUrl: https://nearfuturelaboratory.com
    applyLabel: Example Apply label
    locationPickerUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    locationPickerLabel: Example Location picker label
    summaryHtml: <p>Example Summary content.</p>
    descriptionHtml: <p>Example Description content.</p>
    lists:
      - title: Field Notes
        id: example-id
        items:
          - Example Items
    payRangeHtml: <p>Example Pay range content.</p>
    bodyHtml: <p>Example Body content.</p>
    originalSourceUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    footerNotesHtml:
      - <p>Footer note</p>
    footerCta:
      eyebrow: Example Eyebrow
      textHtml: <p>Example Text content.</p>
      primaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
      secondaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
    brandVariant: Example Brand variant
    canonicalUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
```

**Example 2 with background color, second action**

```yaml
sections:
  - type: adjacency-job-posting
    title: Field Notes
    companyIcon:
      src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      alt: Image description for accessibility
    companyLogo:
      src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      alt: Image description for accessibility
    company: Example Company
    companyTagline: Example Company tagline
    tags:
      - design-technology
      - organizational-imagination
      - brand
      - prototyping
    location: Example Location
    team: Example Team
    department: Example Department
    employmentType: Example Employment type
    posted: Example Posted
    roleNumber: Example Role number
    weeklyHours: Example Weekly hours
    applyUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    applyLabel: Example Apply label
    locationPickerUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    locationPickerLabel: Example Location picker label
    summaryHtml: <p>Example Summary content.</p>
    descriptionHtml: <p>Example Description content.</p>
    lists:
      - title: Field Notes
        id: example-id
        items:
          - Example Items
    payRangeHtml: <p>Example Pay range content.</p>
    bodyHtml: <p>Example Body content.</p>
    originalSourceUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    footerNotesHtml:
      - <p>Footer note</p>
    footerCta:
      eyebrow: Example Eyebrow
      textHtml: <p>Example Text content.</p>
      primaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
      secondaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
    brandVariant: Example Brand variant
    canonicalUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
```

**Example 3 with background color, second action**

```yaml
sections:
  - type: adjacency-job-posting
    title: Field Notes
    companyIcon:
      src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      alt: Image description for accessibility
    companyLogo:
      src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      alt: Image description for accessibility
    company: Example Company
    companyTagline: Example Company tagline
    tags:
      - design-technology
      - organizational-imagination
      - brand
      - prototyping
    location: Example Location
    team: Example Team
    department: Example Department
    employmentType: Example Employment type
    posted: Example Posted
    roleNumber: Example Role number
    weeklyHours: Example Weekly hours
    applyUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    applyLabel: Example Apply label
    locationPickerUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    locationPickerLabel: Example Location picker label
    summaryHtml: <p>Example Summary content.</p>
    descriptionHtml: <p>Example Description content.</p>
    lists:
      - title: Field Notes
        id: example-id
        items:
          - Example Items
      - title: null
        id: example-id
        items:
          - Example Items
      - title: Field Notes
        id: null
        items:
          - Example Items
    payRangeHtml: null
    bodyHtml: <p>Example Body content.</p>
    originalSourceUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    footerNotesHtml:
      - <p>Footer note</p>
    footerCta:
      eyebrow: Example Eyebrow
      textHtml: <p>Example Text content.</p>
      primaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
      secondaryAction:
        url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        enabled: true
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
    brandVariant: Example Brand variant
    canonicalUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
```

**Example 4**

```yaml
sections:
  - type: adjacency-job-posting
    companyIcon:
      src: null
```

**Example 5**

```yaml
sections:
  - type: adjacency-job-posting
    companyIcon:
      alt: null
```

**Example 6**

```yaml
sections:
  - type: adjacency-job-posting
    company: null
```

**Example 7**

```yaml
sections:
  - type: adjacency-job-posting
    companyTagline: null
```

**Example 8**

```yaml
sections:
  - type: adjacency-job-posting
    title: null
```

**Example 9**

```yaml
sections:
  - type: adjacency-job-posting
    tags: null
```

**Example 10**

```yaml
sections:
  - type: adjacency-job-posting
    location: null
```

**Example 11**

```yaml
sections:
  - type: adjacency-job-posting
    team: null
```

**Example 12**

```yaml
sections:
  - type: adjacency-job-posting
    department: null
```

**Example 13**

```yaml
sections:
  - type: adjacency-job-posting
    employmentType: null
```

**Example 14**

```yaml
sections:
  - type: adjacency-job-posting
    posted: null
```

**Example 15**

```yaml
sections:
  - type: adjacency-job-posting
    roleNumber: null
```

**Example 16**

```yaml
sections:
  - type: adjacency-job-posting
    weeklyHours: null
```

**Example 17**

```yaml
sections:
  - type: adjacency-job-posting
    applyLabel: null
```

**Example 18**

```yaml
sections:
  - type: adjacency-job-posting
    locationPickerUrl: https://nearfuturelaboratory.com
```

**Example 19**

```yaml
sections:
  - type: adjacency-job-posting
    locationPickerLabel: null
```

**Example 20**

```yaml
sections:
  - type: adjacency-job-posting
    summaryHtml: null
```

**Example 21**

```yaml
sections:
  - type: adjacency-job-posting
    descriptionHtml: null
```

**Example 22**

```yaml
sections:
  - type: adjacency-job-posting
    bodyHtml: null
```

**Example 23**

```yaml
sections:
  - type: adjacency-job-posting
    originalSourceUrl: https://nearfuturelaboratory.com
```

**Example 24**

```yaml
sections:
  - type: adjacency-job-posting
    footerNotesHtml: null
```

**Example 25**

```yaml
sections:
  - type: adjacency-job-posting
    footerCta:
      eyebrow: null
```

**Example 26**

```yaml
sections:
  - type: adjacency-job-posting
    footerCta:
      textHtml: null
```

**Example 27**

```yaml
sections:
  - type: adjacency-job-posting
    footerCta:
      primaryAction:
        url: https://nearfuturelaboratory.com
```

**Example 28**

```yaml
sections:
  - type: adjacency-job-posting
    footerCta:
      primaryAction:
        label: null
```

**Example 29**

```yaml
sections:
  - type: adjacency-job-posting
    footerCta:
      primaryAction:
        enabled: false
```

**Example 30**

```yaml
sections:
  - type: adjacency-job-posting
    footerCta:
      secondaryAction:
        url: https://nearfuturelaboratory.com
```

**Example 31 with second action**

```yaml
sections:
  - type: adjacency-job-posting
    footerCta:
      secondaryAction:
        label: null
```

**Example 32**

```yaml
sections:
  - type: adjacency-job-posting
    footerCta:
      secondaryAction:
        enabled: false
```

**Example 33 with background color**

```yaml
sections:
  - type: adjacency-job-posting
    containerStyles:
      backgroundColor: null
```

**Example 34**

```yaml
sections:
  - type: adjacency-job-posting
    brandVariant: null
```

**Example 35**

```yaml
sections:
  - type: adjacency-job-posting
    canonicalUrl: https://nearfuturelaboratory.com
```

### `adjacency-todays-mix`

Present a set of editorial picks under one heading. Supply a destination and descriptive text for each pick.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"adjacency-todays-mix"` | — |
| `eyebrow` | Optional | string or null | — |
| `heading` | Optional | string or null | — |
| `subheading` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].sourceRef` | Optional | string or null | — |
| `items[].image` | Optional | see alternatives / string or null / object | A hosted source image, optionally with caption, accessibility text, and a destination. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].publicUrl` | Optional | see alternatives / string or null / object | — |
| `items[].publicUrl.href` | Required | string | — |
| `items[].publicUrl.label` | Optional | string | — |
| `items[].publicUrl.category` | Optional | string | — |
| `items[].publicUrl.intent` | Optional | string | — |
| `items[].publicUrl.role` | Optional | string | — |
| `items[].publicUrl.interest` | Optional | string | — |
| `items[].publicUrl.interests` | Optional | array | — |
| `items[].publicUrl.interests[]` | Array item | string | — |
| `items[].title` | Optional | string or null | — |
| `items[].label` | Optional | string or null | — |
| `items[].contextTags` | Optional | array or null | — |
| `items[].contextTags[]` | Array item | string | — |
| `items[].lede` | Optional | string or null | — |
| `items[].author` | Optional | string or null | — |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `contentStyles` | Optional | object or null | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: adjacency-todays-mix
    items:
      - title: Field Notes
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        contextTags:
          - Entry text
        lede: Example Lede
        author: Author Name
    eyebrow: Example Eyebrow
    heading: Example Heading
    subheading: null
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: adjacency-todays-mix
    items:
      - title: Field Notes
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        contextTags:
          - Entry text
        lede: Example Lede
        author: Author Name
    eyebrow: Example Eyebrow
    heading: Example Heading
    subheading: Example Subheading
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: adjacency-todays-mix
    items:
      - title: Field Notes
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        contextTags:
          - Entry text
        lede: Example Lede
        author: Author Name
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
        label: Read the field notes
        contextTags:
          - Entry text
        lede: Example Lede
        author: Author Name
      - title: Field Notes
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        sourceRef: null
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        contextTags:
          - Entry text
        lede: Example Lede
        author: Author Name
      - title: Field Notes
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        contextTags:
          - Entry text
        lede: Example Lede
        author: Author Name
      - title: Field Notes
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        contextTags:
          - Entry text
        lede: Example Lede
        author: Author Name
      - title: Field Notes
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl: https://nearfuturelaboratory.com
        label: Read the field notes
        contextTags:
          - Entry text
        lede: Example Lede
        author: Author Name
      - title: null
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        contextTags:
          - Entry text
        lede: Example Lede
        author: Author Name
      - title: Field Notes
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: null
        contextTags:
          - Entry text
        lede: Example Lede
        author: Author Name
      - title: Field Notes
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        contextTags: null
        lede: Example Lede
        author: Author Name
      - title: Field Notes
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        contextTags:
          - Entry text
        lede: null
        author: Author Name
      - title: Field Notes
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        sourceRef: features/issue/4/vintage-models-find-new-value
        publicUrl:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        label: Read the field notes
        contextTags:
          - Entry text
        lede: Example Lede
        author: null
    eyebrow: Example Eyebrow
    heading: Example Heading
    subheading: Example Subheading
    containerStyles:
      backgroundColor: null
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 4**

```yaml
sections:
  - type: adjacency-todays-mix
    eyebrow: null
```

**Example 5**

```yaml
sections:
  - type: adjacency-todays-mix
    heading: null
```

### `aesthetically-pleasing`

Place an image-led interstitial or closing image. Use a caption for visible context and alt text for the image description.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"aesthetically-pleasing"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `description` | Optional | string or null | — |
| `contentStyles` | Optional | object or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].image` | Optional | see alternatives / string or null / object | A hosted source image, optionally with caption, accessibility text, and a destination. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].title` | Optional | string or null | — |
| `items[].imageLink` | Optional | see alternatives / string or null / object | — |
| `items[].imageLink.href` | Required | string | — |
| `items[].imageLink.label` | Optional | string | — |
| `items[].imageLink.category` | Optional | string | — |
| `items[].imageLink.intent` | Optional | string | — |
| `items[].imageLink.role` | Optional | string | — |
| `items[].imageLink.interest` | Optional | string | — |
| `items[].imageLink.interests` | Optional | array | — |
| `items[].imageLink.interests[]` | Array item | string | — |
| `items[].description` | Optional | string or null | — |
| `items[].readMoreText` | Optional | string or null | — |
| `items[].readMoreTxt` | Optional | string or null | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: aesthetically-pleasing
    title: Field Notes
    description: null
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreText: Read more →
        readMoreTxt: Read more →
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: aesthetically-pleasing
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreText: Read more →
        readMoreTxt: Read more →
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: aesthetically-pleasing
    containerStyles:
      backgroundColor: "#ffffff"
    title: Field Notes
    description: <p>Example Description content.</p>
    contentStyles: {}
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreText: Read more →
        readMoreTxt: Read more →
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        description: <p>Example Description content.</p>
        readMoreText: Read more →
        readMoreTxt: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        description: <p>Example Description content.</p>
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreText: Read more →
        readMoreTxt: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        description: <p>Example Description content.</p>
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreText: Read more →
        readMoreTxt: Read more →
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreText: Read more →
        readMoreTxt: Read more →
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreText: Read more →
        readMoreTxt: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        imageLink: https://nearfuturelaboratory.com
        readMoreText: Read more →
        readMoreTxt: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: null
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreText: Read more →
        readMoreTxt: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreText: null
        readMoreTxt: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreText: Read more →
        readMoreTxt: null
    headingStyles: {}
    linkStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: aesthetically-pleasing
    containerStyles:
      backgroundColor: null
```

**Example 5**

```yaml
sections:
  - type: aesthetically-pleasing
    title: null
```

### `animated-image`

Place animated artwork in the issue. Supply alt text that still makes sense when the client shows a static frame.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"animated-image"` | — |
| `title` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].title` | Optional | string or null | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].image` | Optional | see alternatives / string or null / object | A hosted source image, optionally with caption, accessibility text, and a destination. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].description` | Optional | string | HTML fragment for the image item description; simple tags such as <p>, <a href>, <strong>, and <em> are supported. |
| `itemTitlePlacement` | Optional | `"above-image"`, `"below-image-centered"`, `"below-image-before-description"` | Controls where an image-section item title appears relative to its image and description. Default `"below-image-before-description"`. |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `contentStyles` | Optional | object or null | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: animated-image
    title: null
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
    itemTitlePlacement: above-image
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: animated-image
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
    itemTitlePlacement: above-image
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: animated-image
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        description: <p>Example Description content.</p>
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        description: <p>Example Description content.</p>
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        description: <p>Example Description content.</p>
    itemTitlePlacement: below-image-centered
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 4**

```yaml
sections:
  - type: animated-image
    itemTitlePlacement: below-image-before-description
```

**Example 5 with background color**

```yaml
sections:
  - type: animated-image
    containerStyles:
      backgroundColor: null
```

### `apps-sites`

Group app and website recommendations in the template’s compact recommendation layout. Keep each link with its recommendation.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"apps-sites"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].image` | Optional | see alternatives / string or null / object | A hosted source image, optionally with caption, accessibility text, and a destination. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].title` | Optional | string or null | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].content` | Optional | object | — |
| `items[].content.id` | Optional | string | Authored content IDs are retained in HTML. When no ID is authored, Dense Discovery may omit a URL-derived data-content-id that the sending platform can reconstruct exactly from href; the full ID remains in the tracking manifest. Length 1–unlimited. |
| `items[].content.label` | Optional | string | Length 1–unlimited. |
| `items[].content.category` | Optional | string | Length 1–unlimited. |
| `items[].content.tags` | Optional | array | — |
| `items[].content.tags[]` | Array item | string | Length 1–unlimited. |
| `items[].subtitle` | Optional | string or null | — |
| `items[].description` | Optional | string or null | — |
| `items[].readMoreText` | Optional | string or null | — |
| `items[].readMoreTxt` | Optional | string or null | — |
| `items[].readMoreLink` | Optional | see alternatives / string or null / object | — |
| `items[].readMoreLink.href` | Required | string | — |
| `items[].readMoreLink.label` | Optional | string | — |
| `items[].readMoreLink.category` | Optional | string | — |
| `items[].readMoreLink.intent` | Optional | string | — |
| `items[].readMoreLink.role` | Optional | string | — |
| `items[].readMoreLink.interest` | Optional | string | — |
| `items[].readMoreLink.interests` | Optional | array | — |
| `items[].readMoreLink.interests[]` | Array item | string | — |
| `items[].paywall` | Optional | boolean | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `contentStyles` | Optional | object or null | — |
| `itemSpacing` | Optional | number or string | Pattern `^\d+(?:\.\d+)?(?:px)?$`. Range 0–open. |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: apps-sites
    title: null
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    itemSpacing: 1
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: apps-sites
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    itemSpacing: 1
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: apps-sites
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        description: <p>Example Description content.</p>
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: null
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: null
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: null
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: null
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink: https://nearfuturelaboratory.com
        paywall: false
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: true
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    itemSpacing: 16px
    headingStyles: {}
    linkStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: apps-sites
    containerStyles:
      backgroundColor: null
```

### `apps-sites-single-column`

Stack app and site recommendations for entries that need more room for an image or description.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"apps-sites-single-column"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `description` | Optional | string or null | — |
| `descriptionStyles` | Build-supplied | object | Generated during rendering; omit from authored source. |
| `descriptionStyles.fontFamily` | Compatibility | string or null | — |
| `descriptionStyles.fontSize` | Compatibility | string or null | — |
| `descriptionStyles.lineHeight` | Compatibility | string or null | — |
| `descriptionStyles.fontWeight` | Compatibility | string or null | — |
| `descriptionStyles.color` | Compatibility | string or null | — |
| `descriptionStyles.textAlign` | Compatibility | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].image` | Optional | see alternatives / string or null / object | A hosted source image, optionally with caption, accessibility text, and a destination. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].title` | Optional | string or null | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].subtitle` | Optional | string or null | — |
| `items[].description` | Optional | string or null | — |
| `items[].readMoreText` | Optional | string or null | — |
| `items[].readMoreTxt` | Optional | string or null | — |
| `items[].readMoreLink` | Optional | see alternatives / string or null / object | — |
| `items[].readMoreLink.href` | Required | string | — |
| `items[].readMoreLink.label` | Optional | string | — |
| `items[].readMoreLink.category` | Optional | string | — |
| `items[].readMoreLink.intent` | Optional | string | — |
| `items[].readMoreLink.role` | Optional | string | — |
| `items[].readMoreLink.interest` | Optional | string | — |
| `items[].readMoreLink.interests` | Optional | array | — |
| `items[].readMoreLink.interests[]` | Array item | string | — |
| `spacerBackgroundColor` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `contentStyles` | Optional | object or null | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: apps-sites-single-column
    title: Field Notes
    description: null
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: apps-sites-single-column
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: apps-sites-single-column
    containerStyles:
      backgroundColor: "#ffffff"
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        subtitle: Field Notes
        description: <p>Example Description content.</p>
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: null
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: null
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        readMoreText: null
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: null
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink: https://nearfuturelaboratory.com
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: apps-sites-single-column
    containerStyles:
      backgroundColor: null
```

**Example 5**

```yaml
sections:
  - type: apps-sites-single-column
    title: null
```

### `books-accessories`

Group book and accessory recommendations. Supply each cover and source link with the item it describes.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"books-accessories"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `byline` | Optional | string or null | — |
| `bylineLink` | Optional | see alternatives / string or null / object | — |
| `bylineLink.href` | Required | string | — |
| `bylineLink.label` | Optional | string | — |
| `bylineLink.category` | Optional | string | — |
| `bylineLink.intent` | Optional | string | — |
| `bylineLink.role` | Optional | string | — |
| `bylineLink.interest` | Optional | string | — |
| `bylineLink.interests` | Optional | array | — |
| `bylineLink.interests[]` | Array item | string | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `items` | Optional | array | — |
| `items[]` | Array item | object | Do not combine `image`, `images`. `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].images` | Optional | array | — |
| `items[].images[]` | Array item | object | — |
| `items[].images[].link` | Optional | see alternatives / string or null / object | — |
| `items[].images[].link.href` | Required | string | — |
| `items[].images[].link.label` | Optional | string | — |
| `items[].images[].link.category` | Optional | string | — |
| `items[].images[].link.intent` | Optional | string | — |
| `items[].images[].link.role` | Optional | string | — |
| `items[].images[].link.interest` | Optional | string | — |
| `items[].images[].link.interests` | Optional | array | — |
| `items[].images[].link.interests[]` | Array item | string | — |
| `items[].images[].src` | Optional | string or null | — |
| `items[].images[].alt` | Optional | string or null | — |
| `items[].images[].caption` | Optional | string or null | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].title` | Optional | string or null | — |
| `items[].image` | Optional | see alternatives / string or null / object | A hosted source image, optionally with caption, accessibility text, and a destination. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].subtitle` | Optional | string or null | — |
| `items[].authorName` | Optional | string or null | — |
| `items[].authorLabel` | Optional | string or null | — |
| `items[].authorLink` | Optional | see alternatives / string or null / object | — |
| `items[].authorLink.href` | Required | string | — |
| `items[].authorLink.label` | Optional | string | — |
| `items[].authorLink.category` | Optional | string | — |
| `items[].authorLink.intent` | Optional | string | — |
| `items[].authorLink.role` | Optional | string | — |
| `items[].authorLink.interest` | Optional | string | — |
| `items[].authorLink.interests` | Optional | array | — |
| `items[].authorLink.interests[]` | Array item | string | — |
| `items[].isbn` | Optional | string or null | — |
| `items[].description` | Optional | string or null | — |
| `items[].linkText` | Optional | string or null | — |
| `authorLabel` | Optional | string or null | — |
| `contentStyles` | Optional | object or null | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: books-accessories
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        authorName: Author Name
        authorLabel: Example Author label
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        isbn: Example Isbn
        linkText: Read more →
    containerStyles:
      backgroundColor: "#ffffff"
    byline: Example Byline
    bylineLink: https://nearfuturelaboratory.com
    authorLabel: Example Author label
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: books-accessories
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        authorName: Author Name
        authorLabel: Example Author label
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        isbn: Example Isbn
        linkText: Read more →
    containerStyles:
      backgroundColor: "#ffffff"
    byline: Example Byline
    bylineLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    authorLabel: Example Author label
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: books-accessories
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        authorName: Author Name
        authorLabel: Example Author label
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        isbn: Example Isbn
        linkText: Read more →
      - images:
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: Image description for accessibility
            caption: The studio in the afternoon.
          - link: https://nearfuturelaboratory.com
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: null
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: null
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: Image description for accessibility
            caption: null
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
        subtitle: Field Notes
        authorName: Author Name
        authorLabel: Example Author label
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        isbn: Example Isbn
        description: <p>Example Description content.</p>
        linkText: Read more →
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        authorName: Author Name
        authorLabel: Example Author label
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        isbn: Example Isbn
        linkText: Read more →
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        authorName: Author Name
        authorLabel: Example Author label
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        isbn: Example Isbn
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        authorName: Author Name
        authorLabel: Example Author label
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        isbn: Example Isbn
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        authorName: Author Name
        authorLabel: Example Author label
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        isbn: Example Isbn
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: null
        authorName: Author Name
        authorLabel: Example Author label
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        isbn: Example Isbn
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        authorName: null
        authorLabel: Example Author label
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        isbn: Example Isbn
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        authorName: Author Name
        authorLabel: null
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        isbn: Example Isbn
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        authorName: Author Name
        authorLabel: Example Author label
        authorLink: https://nearfuturelaboratory.com
        isbn: Example Isbn
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        authorName: Author Name
        authorLabel: Example Author label
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        isbn: null
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: null
        subtitle: Field Notes
        authorName: Author Name
        authorLabel: Example Author label
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        isbn: Example Isbn
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        subtitle: Field Notes
        authorName: Author Name
        authorLabel: Example Author label
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        isbn: Example Isbn
        linkText: null
    containerStyles:
      backgroundColor: "#ffffff"
    byline: Example Byline
    bylineLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    authorLabel: null
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: books-accessories
    containerStyles:
      backgroundColor: null
```

**Example 5**

```yaml
sections:
  - type: books-accessories
    title: null
```

**Example 6**

```yaml
sections:
  - type: books-accessories
    byline: null
```

### `calendar_event`

Show an event card with its time, location, and calendar or RSVP action. Use a UTC offset and the actual event time zone where supported.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"calendar_event"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `contentStyles` | Optional | object or null | — |
| `eyebrow` | Optional | string or null | — |
| `title` | Required | string or null | — |
| `subtitle` | Optional | string or null | — |
| `displayDate` | Optional | string or null | — |
| `displayTime` | Optional | string or null | — |
| `location` | Optional | string or null | — |
| `description` | Optional | string or null | — |
| `calendarLink` | Optional | see alternatives / string or null / object | — |
| `calendarLink.href` | Required | string | — |
| `calendarLink.label` | Optional | string | — |
| `calendarLink.category` | Optional | string | — |
| `calendarLink.intent` | Optional | string | — |
| `calendarLink.role` | Optional | string | — |
| `calendarLink.interest` | Optional | string | — |
| `calendarLink.interests` | Optional | array | — |
| `calendarLink.interests[]` | Array item | string | — |
| `calendarLabel` | Optional | string or null | — |
| `eventLink` | Optional | see alternatives / string or null / object | — |
| `eventLink.href` | Required | string | — |
| `eventLink.label` | Optional | string | — |
| `eventLink.category` | Optional | string | — |
| `eventLink.intent` | Optional | string | — |
| `eventLink.role` | Optional | string | — |
| `eventLink.interest` | Optional | string | — |
| `eventLink.interests` | Optional | array | — |
| `eventLink.interests[]` | Array item | string | — |
| `eventLabel` | Optional | string or null | — |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `items` | Legacy | array | Legacy empty collection; this section renders its own named content fields. |
| `items[]` | Compatibility | object | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |
| `id` | Optional | string | — |
| `slug` | Optional | string | — |
| `startsAt` | Required | string | — |
| `start` | Optional | string | — |
| `date` | Optional | string | — |
| `endsAt` | Optional | string | — |
| `end` | Optional | string | — |
| `durationMinutes` | Optional | integer or number or string | — |
| `duration` | Optional | integer or number or string | — |
| `timezone` | Optional | string | — |
| `url` | Optional | see alternatives / string or null / object | — |
| `url.href` | Required | string | — |
| `url.label` | Optional | string | — |
| `url.category` | Optional | string | — |
| `url.intent` | Optional | string | — |
| `url.role` | Optional | string | — |
| `url.interest` | Optional | string | — |
| `url.interests` | Optional | array | — |
| `url.interests[]` | Array item | string | — |
| `link` | Optional | see alternatives / string or null / object | — |
| `link.href` | Required | string | — |
| `link.label` | Optional | string | — |
| `link.category` | Optional | string | — |
| `link.intent` | Optional | string | — |
| `link.role` | Optional | string | — |
| `link.interest` | Optional | string | — |
| `link.interests` | Optional | array | — |
| `link.interests[]` | Array item | string | — |
| `eventUrl` | Optional | see alternatives / string or null / object | — |
| `eventUrl.href` | Required | string | — |
| `eventUrl.label` | Optional | string | — |
| `eventUrl.category` | Optional | string | — |
| `eventUrl.intent` | Optional | string | — |
| `eventUrl.role` | Optional | string | — |
| `eventUrl.interest` | Optional | string | — |
| `eventUrl.interests` | Optional | array | — |
| `eventUrl.interests[]` | Array item | string | — |
| `displayWeekday` | Optional | string | — |

**Example 1 with background color, tracked link**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    description: <p>Example Description content.</p>
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    location: Example Location
    calendarLink: https://nearfuturelaboratory.com
    calendarLabel: Example Calendar label
    eventLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    eventLabel: Example Event label
    headingStyles: {}
    linkStyles: {}
    id: example-id
    slug: example-item
    start: 2026-01-01T10:00:00-08:00
    date: 2026-01-01
    endsAt: 2026-01-01T11:00:00-08:00
    end: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    duration: 60
    timezone: America/Los_Angeles
    url:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    link:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    eventUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    displayWeekday: Thursday
```

**Example 2 with background color, tracked link**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    description: <p>Example Description content.</p>
    startsAt: 2026-01-01T10:00:00-08:00
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    location: Example Location
    calendarLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    calendarLabel: Example Calendar label
    eventLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    eventLabel: Example Event label
    headingStyles: {}
    linkStyles: {}
    id: example-id
    slug: example-item
    start: 2026-01-01T10:00:00-08:00
    date: 2026-01-01
    endsAt: 2026-01-01T11:00:00-08:00
    end: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    duration: 60
    timezone: America/Los_Angeles
    url:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    link:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    eventUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    displayWeekday: Thursday
```

**Example 3 with background color, tracked link**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    description: <p>Example Description content.</p>
    containerStyles:
      backgroundColor: null
    contentStyles: {}
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    location: Example Location
    calendarLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    calendarLabel: Example Calendar label
    eventLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    eventLabel: Example Event label
    headingStyles: {}
    linkStyles: {}
    id: example-id
    slug: example-item
    start: 2026-01-01T10:00:00-08:00
    date: 2026-01-01
    endsAt: 2026-01-01T11:00:00-08:00
    end: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    duration: 60
    timezone: America/Los_Angeles
    url:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    link:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    eventUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    displayWeekday: Thursday
```

**Example 4**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    eyebrow: null
```

**Example 5**

```yaml
sections:
  - type: calendar_event
    title: null
    startsAt: 2026-01-01T10:00:00-08:00
```

**Example 6**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    subtitle: null
```

**Example 7**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    displayDate: null
```

**Example 8**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    displayTime: null
```

**Example 9**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    location: null
```

**Example 10**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    description: null
```

**Example 11**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    calendarLabel: null
```

**Example 12**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    eventLink: https://nearfuturelaboratory.com
```

**Example 13**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    eventLabel: null
```

**Example 14**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    durationMinutes: Field Notes
```

**Example 15**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    duration: Field Notes
```

**Example 16**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    url: https://nearfuturelaboratory.com
```

**Example 17**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    link: https://nearfuturelaboratory.com
```

**Example 18**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    eventUrl: https://nearfuturelaboratory.com
```

### `callout`

Add a small standalone callout between editorial groups. Give the reader the relevant text and destination.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"callout"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].image` | Optional | see alternatives / string or null / object | A hosted source image, optionally with caption, accessibility text, and a destination. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].imageLink` | Optional | see alternatives / string or null / object | — |
| `items[].imageLink.href` | Required | string | — |
| `items[].imageLink.label` | Optional | string | — |
| `items[].imageLink.category` | Optional | string | — |
| `items[].imageLink.intent` | Optional | string | — |
| `items[].imageLink.role` | Optional | string | — |
| `items[].imageLink.interest` | Optional | string | — |
| `items[].imageLink.interests` | Optional | array | — |
| `items[].imageLink.interests[]` | Array item | string | — |
| `items[].readMoreLink` | Optional | see alternatives / string or null / object | — |
| `items[].readMoreLink.href` | Required | string | — |
| `items[].readMoreLink.label` | Optional | string | — |
| `items[].readMoreLink.category` | Optional | string | — |
| `items[].readMoreLink.intent` | Optional | string | — |
| `items[].readMoreLink.role` | Optional | string | — |
| `items[].readMoreLink.interest` | Optional | string | — |
| `items[].readMoreLink.interests` | Optional | array | — |
| `items[].readMoreLink.interests[]` | Array item | string | — |
| `items[].imageAlt` | Optional | string or null | — |
| `items[].calloutText` | Optional | string or null | — |
| `items[].readMoreText` | Optional | string or null | — |
| `contentStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `headingStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: callout
    title: null
    items:
      - image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        calloutText: Important callout text that draws attention
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        imageAlt: Image description for accessibility
        readMoreText: Read more →
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    linkStyles: {}
    headingStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: callout
    title: Field Notes
    items:
      - image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        calloutText: Important callout text that draws attention
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        imageAlt: Image description for accessibility
        readMoreText: Read more →
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    linkStyles: {}
    headingStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: callout
    containerStyles:
      backgroundColor: "#ffffff"
    title: Field Notes
    items:
      - image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        calloutText: Important callout text that draws attention
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        imageAlt: Image description for accessibility
        readMoreText: Read more →
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        imageAlt: Image description for accessibility
        calloutText: Important callout text that draws attention
        readMoreText: Read more →
      - image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        calloutText: Important callout text that draws attention
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        imageAlt: Image description for accessibility
        readMoreText: Read more →
      - image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        calloutText: Important callout text that draws attention
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        imageAlt: Image description for accessibility
        readMoreText: Read more →
      - image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        calloutText: Important callout text that draws attention
        imageLink: https://nearfuturelaboratory.com
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        imageAlt: Image description for accessibility
        readMoreText: Read more →
      - image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        calloutText: Important callout text that draws attention
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreLink: https://nearfuturelaboratory.com
        imageAlt: Image description for accessibility
        readMoreText: Read more →
      - image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        calloutText: Important callout text that draws attention
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        imageAlt: null
        readMoreText: Read more →
      - image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        calloutText: null
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        imageAlt: Image description for accessibility
        readMoreText: Read more →
      - image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        calloutText: Important callout text that draws attention
        imageLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        imageAlt: Image description for accessibility
        readMoreText: null
    contentStyles: {}
    linkStyles: {}
    headingStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: callout
    containerStyles:
      backgroundColor: null
```

### `classifieds`

Group classified listings under a heading, with a booking action where supported. Give every listing its own link.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"classifieds"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `sectionHeaderHeadingStylesInline` | Build-supplied | string or null | Build-generated heading CSS; font-family values, including fallback fonts, are normalized before serialization to avoid escaped quotes in CSS inlining. |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `description` | Optional | string or null | — |
| `contentStyles` | Optional | object or null | — |
| `bookingLink` | Optional | see alternatives / string or null / object | — |
| `bookingLink.href` | Required | string | — |
| `bookingLink.label` | Optional | string | — |
| `bookingLink.category` | Optional | string | — |
| `bookingLink.intent` | Optional | string | — |
| `bookingLink.role` | Optional | string | — |
| `bookingLink.interest` | Optional | string | — |
| `bookingLink.interests` | Optional | array | — |
| `bookingLink.interests[]` | Array item | string | — |
| `bookingText` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | Do not combine `image`, `images`. `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].title` | Optional | string or null | — |
| `items[].companyName` | Optional | string | Company name shown beside the company logo in a classifieds item. |
| `items[].companyLede` | Optional | string | Optional lede shown above the company name when companyLogo is supplied. Default `"A SPECULATIVE ROLE AT"`. |
| `items[].companyLogo` | Optional | object | — |
| `items[].companyLogo.src` | Required | string | — |
| `items[].companyLogo.alt` | Optional | string | — |
| `items[].companyLogo.link` | Optional | see alternatives / string or null / object | — |
| `items[].companyLogo.link.href` | Required | string | — |
| `items[].companyLogo.link.label` | Optional | string | — |
| `items[].companyLogo.link.category` | Optional | string | — |
| `items[].companyLogo.link.intent` | Optional | string | — |
| `items[].companyLogo.link.role` | Optional | string | — |
| `items[].companyLogo.link.interest` | Optional | string | — |
| `items[].companyLogo.link.interests` | Optional | array | — |
| `items[].companyLogo.link.interests[]` | Array item | string | — |
| `items[].images` | Optional | array | — |
| `items[].images[]` | Array item | object | — |
| `items[].images[].src` | Required | string | — |
| `items[].images[].alt` | Optional | string | — |
| `items[].images[].link` | Optional | see alternatives / string or null / object | — |
| `items[].images[].link.href` | Required | string | — |
| `items[].images[].link.label` | Optional | string | — |
| `items[].images[].link.category` | Optional | string | — |
| `items[].images[].link.intent` | Optional | string | — |
| `items[].images[].link.role` | Optional | string | — |
| `items[].images[].link.interest` | Optional | string | — |
| `items[].images[].link.interests` | Optional | array | — |
| `items[].images[].link.interests[]` | Array item | string | — |
| `items[].images[].caption` | Optional | string | — |
| `items[].image` | Optional | see alternatives / string or null / object | A hosted source image, optionally with caption, accessibility text, and a destination. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].content` | Optional | string or null | — |
| `items[].contentMetadata` | Optional | object | — |
| `items[].contentMetadata.id` | Optional | string | Authored content IDs are retained in HTML. When no ID is authored, Dense Discovery may omit a URL-derived data-content-id that the sending platform can reconstruct exactly from href; the full ID remains in the tracking manifest. Length 1–unlimited. |
| `items[].contentMetadata.label` | Optional | string | Length 1–unlimited. |
| `items[].contentMetadata.category` | Optional | string | Length 1–unlimited. |
| `items[].contentMetadata.tags` | Optional | array | — |
| `items[].contentMetadata.tags[]` | Array item | string | Length 1–unlimited. |
| `items[].linkText` | Optional | string or null | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: classifieds
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        content: <p>Example Content content.</p>
        companyName: Company name shown beside the company logo in a classifieds item.
        companyLede: A SPECULATIVE ROLE AT
        companyLogo:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        linkText: Read more →
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    bookingLink: https://nearfuturelaboratory.com
    bookingText: Example Booking text
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: classifieds
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        content: <p>Example Content content.</p>
        companyName: Company name shown beside the company logo in a classifieds item.
        companyLede: A SPECULATIVE ROLE AT
        companyLogo:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        linkText: Read more →
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    bookingLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    bookingText: Example Booking text
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: classifieds
    containerStyles:
      backgroundColor: "#ffffff"
    title: Field Notes
    description: <p>Example Description content.</p>
    contentStyles: {}
    bookingLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    bookingText: Example Booking text
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        content: <p>Example Content content.</p>
        companyName: Company name shown beside the company logo in a classifieds item.
        companyLede: A SPECULATIVE ROLE AT
        companyLogo:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        linkText: Read more →
      - images:
          - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: Image description for accessibility
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            caption: The studio in the afternoon.
          - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: Image description for accessibility
            link: https://nearfuturelaboratory.com
          - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        title: Field Notes
        companyName: Company name shown beside the company logo in a classifieds item.
        companyLede: A SPECULATIVE ROLE AT
        companyLogo:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        content: <p>Example Content content.</p>
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        linkText: Read more →
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        content: <p>Example Content content.</p>
        companyName: Company name shown beside the company logo in a classifieds item.
        companyLede: A SPECULATIVE ROLE AT
        companyLogo:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        content: <p>Example Content content.</p>
        companyName: Company name shown beside the company logo in a classifieds item.
        companyLede: A SPECULATIVE ROLE AT
        companyLogo:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link: https://nearfuturelaboratory.com
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        content: <p>Example Content content.</p>
        companyName: Company name shown beside the company logo in a classifieds item.
        companyLede: A SPECULATIVE ROLE AT
        companyLogo:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        content: <p>Example Content content.</p>
        companyName: Company name shown beside the company logo in a classifieds item.
        companyLede: A SPECULATIVE ROLE AT
        companyLogo:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        linkText: Read more →
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        content: <p>Example Content content.</p>
        companyName: Company name shown beside the company logo in a classifieds item.
        companyLede: A SPECULATIVE ROLE AT
        companyLogo:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        content: null
        companyName: Company name shown beside the company logo in a classifieds item.
        companyLede: A SPECULATIVE ROLE AT
        companyLogo:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        content: <p>Example Content content.</p>
        companyName: Company name shown beside the company logo in a classifieds item.
        companyLede: A SPECULATIVE ROLE AT
        companyLogo:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        linkText: null
    headingStyles: {}
    linkStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: classifieds
    containerStyles:
      backgroundColor: null
```

**Example 5**

```yaml
sections:
  - type: classifieds
    title: null
```

**Example 6**

```yaml
sections:
  - type: classifieds
    description: null
```

**Example 7**

```yaml
sections:
  - type: classifieds
    bookingText: null
```

### `dispatch`

Present a dispatch with its own heading, source, and follow-up link where supported.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"dispatch"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `dispatchLink` | Optional | see alternatives / string or null / object | — |
| `dispatchLink.href` | Required | string | — |
| `dispatchLink.label` | Optional | string | — |
| `dispatchLink.category` | Optional | string | — |
| `dispatchLink.intent` | Optional | string | — |
| `dispatchLink.role` | Optional | string | — |
| `dispatchLink.interest` | Optional | string | — |
| `dispatchLink.interests` | Optional | array | — |
| `dispatchLink.interests[]` | Array item | string | — |
| `dispatchLabel` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].tags` | Optional | string or array or null | — |
| `items[].tags[]` | Array item | string | — |
| `items[].signalsLabel` | Optional | string or null | — |
| `items[].title` | Optional | string or null | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].contentMetadata` | Optional | object | — |
| `items[].contentMetadata.id` | Optional | string | Authored content IDs are retained in HTML. When no ID is authored, Dense Discovery may omit a URL-derived data-content-id that the sending platform can reconstruct exactly from href; the full ID remains in the tracking manifest. Length 1–unlimited. |
| `items[].contentMetadata.label` | Optional | string | Length 1–unlimited. |
| `items[].contentMetadata.category` | Optional | string | Length 1–unlimited. |
| `items[].contentMetadata.tags` | Optional | array | — |
| `items[].contentMetadata.tags[]` | Array item | string | Length 1–unlimited. |
| `items[].subtitle` | Optional | string or null | — |
| `items[].image` | Optional | see alternatives / string or null / object | A hosted source image, optionally with caption, accessibility text, and a destination. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].description` | Optional | string or null | — |
| `items[].readMoreText` | Optional | string or null | — |
| `items[].readMoreTxt` | Optional | string or null | — |
| `items[].readMoreLink` | Optional | see alternatives / string or null / object | — |
| `items[].readMoreLink.href` | Required | string | — |
| `items[].readMoreLink.label` | Optional | string | — |
| `items[].readMoreLink.category` | Optional | string | — |
| `items[].readMoreLink.intent` | Optional | string | — |
| `items[].readMoreLink.role` | Optional | string | — |
| `items[].readMoreLink.interest` | Optional | string | — |
| `items[].readMoreLink.interests` | Optional | array | — |
| `items[].readMoreLink.interests[]` | Array item | string | — |
| `signalsLabel` | Optional | string or null | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `contentStyles` | Optional | object or null | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: dispatch
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
    containerStyles:
      backgroundColor: "#ffffff"
    dispatchLink: https://nearfuturelaboratory.com
    dispatchLabel: Example Dispatch label
    signalsLabel: Example Signals label
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: dispatch
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
    containerStyles:
      backgroundColor: "#ffffff"
    dispatchLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    dispatchLabel: Example Dispatch label
    signalsLabel: Example Signals label
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: dispatch
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        tags:
          - design
        signalsLabel: Example Signals label
        title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        description: <p>Example Description content.</p>
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags: Field Notes
        signalsLabel: Example Signals label
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: null
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: null
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: null
        tags:
          - design
        signalsLabel: Example Signals label
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: null
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: null
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink: https://nearfuturelaboratory.com
    containerStyles:
      backgroundColor: "#ffffff"
    dispatchLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    dispatchLabel: Example Dispatch label
    signalsLabel: null
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: dispatch
    containerStyles:
      backgroundColor: null
```

**Example 5**

```yaml
sections:
  - type: dispatch
    title: null
```

**Example 6**

```yaml
sections:
  - type: dispatch
    dispatchLabel: null
```

### `feature`

Use this layout for a featured editorial or sponsored card. Keep the image and its alt text together.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"feature"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `featureLink` | Optional | see alternatives / string or null / object | — |
| `featureLink.href` | Required | string | — |
| `featureLink.label` | Optional | string | — |
| `featureLink.category` | Optional | string | — |
| `featureLink.intent` | Optional | string | — |
| `featureLink.role` | Optional | string | — |
| `featureLink.interest` | Optional | string | — |
| `featureLink.interests` | Optional | array | — |
| `featureLink.interests[]` | Array item | string | — |
| `sponsorLink` | Optional | see alternatives / string or null / object | — |
| `sponsorLink.href` | Required | string | — |
| `sponsorLink.label` | Optional | string | — |
| `sponsorLink.category` | Optional | string | — |
| `sponsorLink.intent` | Optional | string | — |
| `sponsorLink.role` | Optional | string | — |
| `sponsorLink.interest` | Optional | string | — |
| `sponsorLink.interests` | Optional | array | — |
| `sponsorLink.interests[]` | Array item | string | — |
| `featureLabel` | Optional | string or null | — |
| `sponsorLabel` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | Do not combine `image`, `images`. `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].title` | Optional | string or null | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].subtitle` | Optional | string or null | — |
| `items[].images` | Optional | array | — |
| `items[].images[]` | Array item | object | — |
| `items[].images[].link` | Optional | see alternatives / string or null / object | — |
| `items[].images[].link.href` | Required | string | — |
| `items[].images[].link.label` | Optional | string | — |
| `items[].images[].link.category` | Optional | string | — |
| `items[].images[].link.intent` | Optional | string | — |
| `items[].images[].link.role` | Optional | string | — |
| `items[].images[].link.interest` | Optional | string | — |
| `items[].images[].link.interests` | Optional | array | — |
| `items[].images[].link.interests[]` | Array item | string | — |
| `items[].images[].src` | Optional | string or null | — |
| `items[].images[].alt` | Optional | string or null | — |
| `items[].images[].caption` | Optional | string or null | — |
| `items[].image` | Optional | see alternatives / string or null / object | A hosted source image, optionally with caption, accessibility text, and a destination. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].description` | Optional | string or null | — |
| `items[].platformLinksHtml` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `items[].content` | Optional | object | — |
| `items[].content.id` | Optional | string | Authored content IDs are retained in HTML. When no ID is authored, Dense Discovery may omit a URL-derived data-content-id that the sending platform can reconstruct exactly from href; the full ID remains in the tracking manifest. Length 1–unlimited. |
| `items[].content.label` | Optional | string | Length 1–unlimited. |
| `items[].content.category` | Optional | string | Length 1–unlimited. |
| `items[].content.tags` | Optional | array | — |
| `items[].content.tags[]` | Array item | string | Length 1–unlimited. |
| `items[].readMoreText` | Optional | string or null | — |
| `items[].readMoreTxt` | Optional | string or null | — |
| `items[].readMoreLink` | Optional | see alternatives / string or null / object | — |
| `items[].readMoreLink.href` | Required | string | — |
| `items[].readMoreLink.label` | Optional | string | — |
| `items[].readMoreLink.category` | Optional | string | — |
| `items[].readMoreLink.intent` | Optional | string | — |
| `items[].readMoreLink.role` | Optional | string | — |
| `items[].readMoreLink.interest` | Optional | string | — |
| `items[].readMoreLink.interests` | Optional | array | — |
| `items[].readMoreLink.interests[]` | Array item | string | — |
| `items[].platformLinks` | Optional | array | Podcast platform destinations rendered below the item copy. |
| `items[].platformLinks[]` | Array item | object | — |
| `items[].platformLinks[].platform` | Optional | string | — |
| `items[].platformLinks[].label` | Required | string | — |
| `items[].platformLinks[].url` | Required | string | — |
| `items[].platformLinks[].category` | Optional | string | — |
| `items[].platformLinks[].intent` | Optional | string | — |
| `items[].platformLinks[].interests` | Optional | array | — |
| `items[].platformLinks[].interests[]` | Array item | string | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `contentStyles` | Optional | object or null | — |
| `_contentStyleOverrides` | Build-supplied | object | Generated during rendering; omit from authored source. |
| `_contentStyleOverrides.color` | Compatibility | string or null | — |
| `itemSpacing` | Optional | number or string | Pattern `^\d+(?:\.\d+)?(?:px)?$`. Range 0–open. |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: feature
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
    containerStyles:
      backgroundColor: "#ffffff"
    featureLink: https://nearfuturelaboratory.com
    sponsorLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    featureLabel: Example Feature label
    sponsorLabel: Example Sponsor label
    contentStyles: {}
    itemSpacing: 1
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: feature
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
    containerStyles:
      backgroundColor: "#ffffff"
    featureLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    sponsorLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    featureLabel: Example Feature label
    sponsorLabel: Example Sponsor label
    contentStyles: {}
    itemSpacing: 1
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: feature
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - images:
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: Image description for accessibility
            caption: The studio in the afternoon.
          - link: https://nearfuturelaboratory.com
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: null
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: null
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: Image description for accessibility
            caption: null
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        subtitle: Field Notes
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: null
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: null
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: null
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: null
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink: https://nearfuturelaboratory.com
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
    containerStyles:
      backgroundColor: "#ffffff"
    featureLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    sponsorLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    featureLabel: Example Feature label
    sponsorLabel: Example Sponsor label
    contentStyles: {}
    itemSpacing: 16px
    headingStyles: {}
    linkStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: feature
    containerStyles:
      backgroundColor: null
```

**Example 5**

```yaml
sections:
  - type: feature
    title: null
```

**Example 6**

```yaml
sections:
  - type: feature
    sponsorLink: https://nearfuturelaboratory.com
```

**Example 7**

```yaml
sections:
  - type: feature
    featureLabel: null
```

**Example 8**

```yaml
sections:
  - type: feature
    sponsorLabel: null
```

### `food-for-thought`

Group reading or viewing recommendations. Give each item a short explanation and its source link.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"food-for-thought"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | Do not combine `image`, `images`. `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].containerStyles` | Optional | object or null | Optional item background and padding. Omitted or empty values inherit the section styles. |
| `items[].containerStyles.backgroundColor` | Optional | string or null | Item background color or CSS gradient; falls back to the section background. |
| `items[].containerStyles.padding` | Optional | string or null | Item CSS padding; falls back to section padding, then 20px. |
| `items[].channel` | Optional | string or null | — |
| `items[].category` | Optional | string or null | — |
| `items[].sharedBy` | Optional | string or null | — |
| `items[].images` | Optional | array | Every image renders at its natural aspect ratio with square corners, preserving the full source image. |
| `items[].images[]` | Array item | object | — |
| `items[].images[].link` | Optional | see alternatives / string or null / object | — |
| `items[].images[].link.href` | Required | string | — |
| `items[].images[].link.label` | Optional | string | — |
| `items[].images[].link.category` | Optional | string | — |
| `items[].images[].link.intent` | Optional | string | — |
| `items[].images[].link.role` | Optional | string | — |
| `items[].images[].link.interest` | Optional | string | — |
| `items[].images[].link.interests` | Optional | array | — |
| `items[].images[].link.interests[]` | Array item | string | — |
| `items[].images[].src` | Optional | string or null | — |
| `items[].images[].alt` | Optional | string or null | — |
| `items[].images[].caption` | Optional | string or null | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].contentMetadata` | Optional | object | — |
| `items[].contentMetadata.id` | Optional | string | Authored content IDs are retained in HTML. When no ID is authored, Dense Discovery may omit a URL-derived data-content-id that the sending platform can reconstruct exactly from href; the full ID remains in the tracking manifest. Length 1–unlimited. |
| `items[].contentMetadata.label` | Optional | string | Length 1–unlimited. |
| `items[].contentMetadata.category` | Optional | string | Length 1–unlimited. |
| `items[].contentMetadata.tags` | Optional | array | — |
| `items[].contentMetadata.tags[]` | Array item | string | Length 1–unlimited. |
| `items[].title` | Optional | string or null | — |
| `items[].image` | Optional | see alternatives / string or null / object | Food For Thought images render at their natural aspect ratio with square corners, preserving the full source image. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].description` | Optional | string or null | — |
| `items[].readMoreText` | Optional | string or null | — |
| `items[].readMoreTxt` | Optional | string or null | — |
| `items[].readMoreLink` | Optional | see alternatives / string or null / object | — |
| `items[].readMoreLink.href` | Required | string | — |
| `items[].readMoreLink.label` | Optional | string | — |
| `items[].readMoreLink.category` | Optional | string | — |
| `items[].readMoreLink.intent` | Optional | string | — |
| `items[].readMoreLink.role` | Optional | string | — |
| `items[].readMoreLink.interest` | Optional | string | — |
| `items[].readMoreLink.interests` | Optional | array | — |
| `items[].readMoreLink.interests[]` | Array item | string | — |
| `items[].paywall` | Optional | boolean | — |
| `items[].podcast` | Optional | string or null | — |
| `items[].readMoreLinks` | Optional | array | — |
| `items[].readMoreLinks[]` | Array item | object | — |
| `items[].readMoreLinks[].text` | Required | string or null | — |
| `items[].readMoreLinks[].link` | Required | see alternatives / string or null / object | — |
| `items[].readMoreLinks[].link.href` | Required | string | — |
| `items[].readMoreLinks[].link.label` | Optional | string | — |
| `items[].readMoreLinks[].link.category` | Optional | string | — |
| `items[].readMoreLinks[].link.intent` | Optional | string | — |
| `items[].readMoreLinks[].link.role` | Optional | string | — |
| `items[].readMoreLinks[].link.interest` | Optional | string | — |
| `items[].readMoreLinks[].link.interests` | Optional | array | — |
| `items[].readMoreLinks[].link.interests[]` | Array item | string | — |
| `items[].readMoreLinks[].paywall` | Optional | boolean | — |
| `items[].readMoreLinks[].podcast` | Optional | string or null | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `contentStyles` | Optional | object or null | — |
| `itemSpacing` | Optional | number or string | Pattern `^\d+(?:\.\d+)?(?:px)?$`. Range 0–open. |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: food-for-thought
    title: null
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    itemSpacing: 1
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: food-for-thought
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    itemSpacing: 1
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: food-for-thought
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
          - text: null
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
          - text: Example Text
            link: https://nearfuturelaboratory.com
            paywall: false
            podcast: Example Podcast
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: true
            podcast: Example Podcast
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: null
      - images:
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: Image description for accessibility
            caption: The studio in the afternoon.
          - link: https://nearfuturelaboratory.com
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: null
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: null
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: Image description for accessibility
            caption: null
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        title: Field Notes
        description: <p>Example Description content.</p>
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
          - text: null
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
          - text: Example Text
            link: https://nearfuturelaboratory.com
            paywall: false
            podcast: Example Podcast
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: true
            podcast: Example Podcast
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: null
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: null
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: null
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: null
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: null
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: null
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: null
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: null
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: null
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink: https://nearfuturelaboratory.com
        paywall: false
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: true
        podcast: Example Podcast
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
        channel: Example Channel
        category: Example Category
        sharedBy: Example Shared by
        contentMetadata:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        podcast: null
        readMoreLinks:
          - text: Example Text
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            paywall: false
            podcast: Example Podcast
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    itemSpacing: 16px
    headingStyles: {}
    linkStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: food-for-thought
    containerStyles:
      backgroundColor: null
```

### `image`

Place a standalone image or group of images. Add a caption for context and keep alt text in its separate field.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"image"` | — |
| `title` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].title` | Optional | string or null | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].image` | Optional | see alternatives / string or null / object | A hosted source image, optionally with caption, accessibility text, and a destination. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].description` | Optional | string | HTML fragment for the image item description; simple tags such as <p>, <a href>, <strong>, and <em> are supported. |
| `itemTitlePlacement` | Optional | `"above-image"`, `"below-image-centered"`, `"below-image-before-description"` | Controls where an image-section item title appears relative to its image and description. Default `"below-image-before-description"`. |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `contentStyles` | Optional | object or null | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: image
    title: null
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
    itemTitlePlacement: above-image
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: image
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
    itemTitlePlacement: above-image
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: image
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        description: <p>Example Description content.</p>
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        description: <p>Example Description content.</p>
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        description: <p>Example Description content.</p>
    itemTitlePlacement: below-image-centered
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 4**

```yaml
sections:
  - type: image
    itemTitlePlacement: below-image-before-description
```

**Example 5 with background color**

```yaml
sections:
  - type: image
    containerStyles:
      backgroundColor: null
```

### `indie-mag`

Group independent publication picks in the standard card layout. Include cover art and a source link for each pick.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"indie-mag"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].image` | Optional | see alternatives / string or null / object | A hosted source image, optionally with caption, accessibility text, and a destination. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].title` | Optional | string or null | — |
| `items[].description` | Optional | string or null | — |
| `items[].details` | Optional | string or null | — |
| `items[].note` | Optional | string or null | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `contentStyles` | Optional | object or null | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: indie-mag
    title: null
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        details: Example Details
        note: Example Note
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: indie-mag
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        details: Example Details
        note: Example Note
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: indie-mag
    containerStyles:
      backgroundColor: "#ffffff"
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        details: Example Details
        note: Example Note
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
        description: <p>Example Description content.</p>
        details: Example Details
        note: Example Note
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        description: <p>Example Description content.</p>
        details: Example Details
        note: Example Note
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        description: <p>Example Description content.</p>
        details: Example Details
        note: Example Note
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        details: Example Details
        note: Example Note
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        details: Example Details
        note: Example Note
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: null
        details: Example Details
        note: Example Note
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        details: null
        note: Example Note
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        details: Example Details
        note: null
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: indie-mag
    containerStyles:
      backgroundColor: null
```

### `indie-mag-single-column`

Use the legacy single-column name for stacked independent publication picks.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"indie-mag-single-column"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.borderRadius` | Optional | string or null | Corner radius for the section heading top corners and last-item bottom corners. Item top corners stay square. Defaults to 10px. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | Do not combine `image`, `images`. `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].images` | Optional | array | Images fill the text column and display the full source image at its natural aspect ratio with square corners. |
| `items[].images[]` | Array item | see alternatives / string / object | — |
| `items[].images[].src` | Required | string | — |
| `items[].images[].alt` | Optional | string | — |
| `items[].images[].link` | Optional | see alternatives / string or null / object | — |
| `items[].images[].link.href` | Required | string | — |
| `items[].images[].link.label` | Optional | string | — |
| `items[].images[].link.category` | Optional | string | — |
| `items[].images[].link.intent` | Optional | string | — |
| `items[].images[].link.role` | Optional | string | — |
| `items[].images[].link.interest` | Optional | string | — |
| `items[].images[].link.interests` | Optional | array | — |
| `items[].images[].link.interests[]` | Array item | string | — |
| `items[].images[].caption` | Optional | string | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].title` | Optional | string or null | — |
| `items[].content` | Optional | object | — |
| `items[].content.id` | Optional | string | Authored content IDs are retained in HTML. When no ID is authored, Dense Discovery may omit a URL-derived data-content-id that the sending platform can reconstruct exactly from href; the full ID remains in the tracking manifest. Length 1–unlimited. |
| `items[].content.label` | Optional | string | Length 1–unlimited. |
| `items[].content.category` | Optional | string | Length 1–unlimited. |
| `items[].content.tags` | Optional | array | — |
| `items[].content.tags[]` | Array item | string | Length 1–unlimited. |
| `items[].image` | Optional | see alternatives / string / object | Images fill the text column and display the full source image at its natural aspect ratio with square corners. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].subtitle` | Optional | string or null | — |
| `items[].description` | Optional | string or null | — |
| `items[].details` | Optional | string or null | — |
| `items[].note` | Optional | string or null | — |
| `items[].readMoreText` | Optional | string or null | — |
| `items[].readMoreTxt` | Optional | string or null | — |
| `items[].readMoreLink` | Optional | see alternatives / string or null / object | — |
| `items[].readMoreLink.href` | Required | string | — |
| `items[].readMoreLink.label` | Optional | string | — |
| `items[].readMoreLink.category` | Optional | string | — |
| `items[].readMoreLink.intent` | Optional | string | — |
| `items[].readMoreLink.role` | Optional | string | — |
| `items[].readMoreLink.interest` | Optional | string | — |
| `items[].readMoreLink.interests` | Optional | array | — |
| `items[].readMoreLink.interests[]` | Array item | string | — |
| `items[].paywall` | Optional | boolean | — |
| `items[].containerStyles` | Optional | object or null | Optional item background and padding. Omitted or empty values inherit the section styles. |
| `items[].containerStyles.backgroundColor` | Optional | string or null | Item background color or CSS gradient; falls back to the section background. |
| `items[].containerStyles.padding` | Optional | string or null | Item CSS padding; falls back to section padding, then 20px. |
| `_contentStyleOverrides` | Build-supplied | object | Generated during rendering; omit from authored source. |
| `_contentStyleOverrides.color` | Compatibility | string or null | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `contentStyles` | Optional | object or null | — |
| `contentStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: indie-mag-single-column
    title: null
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
    containerStyles:
      borderRadius: 10px
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: indie-mag-single-column
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
    containerStyles:
      borderRadius: 10px
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: indie-mag-single-column
    containerStyles:
      borderRadius: 10px
      backgroundColor: "#ffffff"
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - images:
          - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: Image description for accessibility
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            caption: The studio in the afternoon.
          - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: Image description for accessibility
            link: https://nearfuturelaboratory.com
          - https://fpoimg.com/800x600?text=Images&bg_color=e6e6e6&text_color=4FAAAA
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        description: <p>Example Description content.</p>
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link: https://nearfuturelaboratory.com
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: null
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: null
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: null
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: null
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: null
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: null
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink: https://nearfuturelaboratory.com
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: true
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: null
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: null
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 4**

```yaml
sections:
  - type: indie-mag-single-column
    containerStyles:
      borderRadius: null
```

**Example 5 with background color**

```yaml
sections:
  - type: indie-mag-single-column
    containerStyles:
      backgroundColor: null
```

### `inline_cta`

Place a callout with a primary action between sections. Add a secondary action, artwork, or button styling only where this template exposes it.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"inline_cta"` | — |
| `renderFor` | Optional | `"public"`, `"preview"`, `"full"`, `"both"` | Edition visibility. Omit or use both to render in both editions. |
| `space_top` | Optional | number or string | Extra space above the card in pixels; added to any preceding section spacing. Zero removes this spacer. Accepts a nonnegative number, a numeric string, or a px string such as 32px. Default `28`. Pattern `^(?:\d+(?:\.\d+)?\|\.\d+)(?:px)?$`. Range 0–open. |
| `background` | Optional | string or null | — |
| `border_width` | Optional | number or string | Border thickness in pixels. Zero removes the border. Accepts a nonnegative number, a numeric string, or a px string such as 32px. Default `1`. Pattern `^(?:\d+(?:\.\d+)?\|\.\d+)(?:px)?$`. Range 0–open. |
| `border_color` | Optional | string or null | — |
| `border_radius` | Optional | number or string | Corner radius in pixels. Zero gives square corners. Accepts a nonnegative number, a numeric string, or a px string such as 32px. Default `0`. Pattern `^(?:\d+(?:\.\d+)?\|\.\d+)(?:px)?$`. Range 0–open. |
| `eyebrow_color` | Optional | string or null | — |
| `font_family` | Optional | string | Use mono, sans, or a CSS font-family stack such as Arial, Helvetica, sans-serif. Default `"mono"`. Length 1–unlimited. |
| `eyebrow` | Optional | string or null | — |
| `statement` | Optional | string | CTA copy with optional HTML. Blank lines separate paragraphs when the value contains no block HTML; authored block HTML is preserved. |
| `text_color` | Optional | string or null | — |
| `artwork` | Optional | object | Artwork for the platform export's captioned CTA graphic. |
| `artwork.src` | Required | string | Publicly hosted artwork URL. Format `uri`. Pattern `^https?://`. |
| `artwork.alt` | Required | string | Accessible description of the artwork. Pattern `\S`. |
| `primaryAction` | Optional | object | — |
| `primaryAction.url` | Optional | see alternatives / string or null / object | — |
| `primaryAction.url.href` | Required | string | — |
| `primaryAction.url.label` | Optional | string | — |
| `primaryAction.url.category` | Optional | string | — |
| `primaryAction.url.intent` | Optional | string | — |
| `primaryAction.url.role` | Optional | string | — |
| `primaryAction.url.interest` | Optional | string | — |
| `primaryAction.url.interests` | Optional | array | — |
| `primaryAction.url.interests[]` | Array item | string | — |
| `primaryAction.label` | Optional | string or null | — |
| `button_background` | Optional | string or null | — |
| `button_border_color` | Optional | string or null | — |
| `button_text_color` | Optional | string or null | — |
| `secondaryAction` | Optional | object | — |
| `secondaryAction.url` | Optional | see alternatives / string or null / object | — |
| `secondaryAction.url.href` | Required | string | — |
| `secondaryAction.url.label` | Optional | string | — |
| `secondaryAction.url.category` | Optional | string | — |
| `secondaryAction.url.intent` | Optional | string | — |
| `secondaryAction.url.role` | Optional | string | — |
| `secondaryAction.url.interest` | Optional | string | — |
| `secondaryAction.url.interests` | Optional | array | — |
| `secondaryAction.url.interests[]` | Array item | string | — |
| `secondaryAction.label` | Optional | string or null | — |
| `secondary_button_background` | Optional | string or null | — |
| `secondary_button_border_color` | Optional | string or null | — |
| `secondary_button_text_color` | Optional | string or null | — |
| `space_bottom` | Optional | number or string | Extra space below the card in pixels; added to any following section spacing. Zero removes this spacer. Accepts a nonnegative number, a numeric string, or a px string such as 32px. Default `28`. Pattern `^(?:\d+(?:\.\d+)?\|\.\d+)(?:px)?$`. Range 0–open. |
| `headingStylesInline` | Build-supplied | string or null | Legacy build-only field; not an inline CTA authoring control. |
| `linkStylesInline` | Build-supplied | string or null | Legacy build-only field; not an inline CTA authoring control. |
| `items` | Legacy | array | Legacy empty collection; this section renders its own named content fields. |
| `items[]` | Compatibility | object | — |
| `containerStyles` | Legacy | object or null | Legacy generic section styles; inline_cta uses its named appearance fields instead. Do not combine `background`. |
| `containerStyles.backgroundColor` | Compatibility | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `contentStyles` | Legacy | object or null | Legacy generic section styles; inline_cta uses its named appearance fields instead. |
| `headingStyles` | Legacy | object or null | Legacy generic section styles; inline_cta uses its named appearance fields instead. |
| `linkStyles` | Legacy | object or null | Legacy generic section styles; inline_cta uses its named appearance fields instead. |

**Example 1 with second action**

```yaml
sections:
  - type: inline_cta
    statement: CTA copy with optional HTML. Blank lines separate paragraphs when the value contains no block HTML; authored block HTML is preserved.
    primaryAction:
      url: https://nearfuturelaboratory.com
      label: Read the field notes
    renderFor: public
    space_top: 28
    background: "#ffffff"
    border_width: 1
    border_color: "#d1d5db"
    border_radius: 0
    eyebrow_color: "#111111"
    font_family: mono
    eyebrow: Example Eyebrow
    text_color: "#111111"
    button_background: "#111111"
    button_border_color: "#d1d5db"
    button_text_color: "#111111"
    secondaryAction:
      url:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
    secondary_button_background: "#111111"
    secondary_button_border_color: "#d1d5db"
    secondary_button_text_color: "#111111"
    space_bottom: 28
    artwork:
      src: https://example.com/studio.jpg
      alt: A drafting table beside an open studio window.
```

**Example 2 with second action**

```yaml
sections:
  - type: inline_cta
    statement: CTA copy with optional HTML. Blank lines separate paragraphs when the value contains no block HTML; authored block HTML is preserved.
    primaryAction:
      url:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
    renderFor: public
    space_top: 28
    background: "#ffffff"
    border_width: 1
    border_color: "#d1d5db"
    border_radius: 0
    eyebrow_color: "#111111"
    font_family: mono
    eyebrow: Example Eyebrow
    text_color: "#111111"
    button_background: "#111111"
    button_border_color: "#d1d5db"
    button_text_color: "#111111"
    secondaryAction:
      url:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
    secondary_button_background: "#111111"
    secondary_button_border_color: "#d1d5db"
    secondary_button_text_color: "#111111"
    space_bottom: 28
```

**Example 3 with second action**

```yaml
sections:
  - type: inline_cta
    statement: CTA copy with optional HTML. Blank lines separate paragraphs when the value contains no block HTML; authored block HTML is preserved.
    primaryAction:
      url:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
    renderFor: preview
    space_top: 28
    background: "#ffffff"
    border_width: 1
    border_color: "#d1d5db"
    border_radius: 0
    eyebrow_color: "#111111"
    font_family: mono
    eyebrow: Example Eyebrow
    text_color: "#111111"
    button_background: "#111111"
    button_border_color: "#d1d5db"
    button_text_color: "#111111"
    secondaryAction:
      url:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
    secondary_button_background: "#111111"
    secondary_button_border_color: "#d1d5db"
    secondary_button_text_color: "#111111"
    space_bottom: 28
```

**Example 4**

```yaml
sections:
  - type: inline_cta
    renderFor: full
```

**Example 5**

```yaml
sections:
  - type: inline_cta
    renderFor: both
```

**Example 6**

```yaml
sections:
  - type: inline_cta
    space_top: 16px
```

**Example 7**

```yaml
sections:
  - type: inline_cta
    background: null
```

**Example 8**

```yaml
sections:
  - type: inline_cta
    border_width: 16px
```

**Example 9**

```yaml
sections:
  - type: inline_cta
    border_color: null
```

**Example 10**

```yaml
sections:
  - type: inline_cta
    border_radius: 16px
```

**Example 11**

```yaml
sections:
  - type: inline_cta
    eyebrow_color: null
```

**Example 12**

```yaml
sections:
  - type: inline_cta
    eyebrow: null
```

**Example 13**

```yaml
sections:
  - type: inline_cta
    text_color: null
```

**Example 14**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: null
```

**Example 15**

```yaml
sections:
  - type: inline_cta
    button_background: null
```

**Example 16**

```yaml
sections:
  - type: inline_cta
    button_border_color: null
```

**Example 17**

```yaml
sections:
  - type: inline_cta
    button_text_color: null
```

**Example 18**

```yaml
sections:
  - type: inline_cta
    secondaryAction:
      url: https://nearfuturelaboratory.com
```

**Example 19 with second action**

```yaml
sections:
  - type: inline_cta
    secondaryAction:
      label: null
```

**Example 20**

```yaml
sections:
  - type: inline_cta
    secondary_button_background: null
```

**Example 21**

```yaml
sections:
  - type: inline_cta
    secondary_button_border_color: null
```

**Example 22**

```yaml
sections:
  - type: inline_cta
    secondary_button_text_color: null
```

**Example 23**

```yaml
sections:
  - type: inline_cta
    space_bottom: 16px
```

### `microdrop-institution-service`

Present an institution or service with its hero, eligibility, process, intake, and service action.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"microdrop-institution-service"` | — |
| `theme` | Optional | object | — |
| `theme.backgroundColor` | Optional | string or null | — |
| `theme.textColor` | Optional | string or null | — |
| `theme.accentColor` | Optional | string or null | — |
| `theme.surfaceColor` | Optional | string or null | — |
| `brand` | Optional | string or null | — |
| `hero` | Optional | object | — |
| `hero.eyebrow` | Optional | string or null | — |
| `hero.headline` | Optional | string or null | — |
| `hero.dek` | Optional | string or null | — |
| `hero.image` | Optional | object | — |
| `hero.image.src` | Optional | string or null | — |
| `hero.image.alt` | Optional | string or null | — |
| `title` | Optional | string or null | — |
| `canonicalUrl` | Optional | see alternatives / string or null / object | — |
| `canonicalUrl.href` | Required | string | — |
| `canonicalUrl.label` | Optional | string | — |
| `canonicalUrl.category` | Optional | string | — |
| `canonicalUrl.intent` | Optional | string | — |
| `canonicalUrl.role` | Optional | string | — |
| `canonicalUrl.interest` | Optional | string | — |
| `canonicalUrl.interests` | Optional | array | — |
| `canonicalUrl.interests[]` | Array item | string | — |
| `serviceStrip` | Optional | object | — |
| `serviceStrip.heading` | Optional | string or null | — |
| `serviceStrip.eyebrow` | Optional | string or null | — |
| `serviceStrip.body` | Optional | string or null | — |
| `serviceStrip.items` | Optional | array | — |
| `serviceStrip.items[]` | Array item | object | — |
| `serviceStrip.items[].label` | Optional | string or null | — |
| `serviceStrip.items[].value` | Optional | string or null | — |
| `serviceStrip.items[].body` | Optional | string or null | — |
| `gallery` | Optional | array | — |
| `gallery[]` | Array item | object | — |
| `gallery[].src` | Optional | string or null | — |
| `gallery[].alt` | Optional | string or null | — |
| `gallery[].label` | Optional | string or null | — |
| `gallery[].caption` | Optional | string or null | — |
| `eligibility` | Optional | object | — |
| `eligibility.heading` | Optional | string or null | — |
| `eligibility.eyebrow` | Optional | string or null | — |
| `eligibility.body` | Optional | string or null | — |
| `eligibility.items` | Optional | array | — |
| `eligibility.items[]` | Array item | object | — |
| `eligibility.items[].label` | Optional | string or null | — |
| `eligibility.items[].value` | Optional | string or null | — |
| `eligibility.items[].body` | Optional | string or null | — |
| `process` | Optional | object | — |
| `process.heading` | Optional | string or null | — |
| `process.eyebrow` | Optional | string or null | — |
| `process.body` | Optional | string or null | — |
| `process.items` | Optional | array | — |
| `process.items[]` | Array item | object | — |
| `process.items[].label` | Optional | string or null | — |
| `process.items[].value` | Optional | string or null | — |
| `process.items[].body` | Optional | string or null | — |
| `offerings` | Optional | array | — |
| `offerings[]` | Array item | object | — |
| `offerings[].color` | Optional | string or null | — |
| `offerings[].badge` | Optional | string or null | — |
| `offerings[].catalog` | Optional | string or null | — |
| `offerings[].name` | Optional | string or null | — |
| `offerings[].slogan` | Optional | string or null | — |
| `offerings[].descriptionText` | Optional | string or null | — |
| `offerings[].ksp` | Optional | array or null | — |
| `offerings[].ksp[]` | Array item | string | — |
| `statusBoard` | Optional | object | — |
| `statusBoard.heading` | Optional | string or null | — |
| `statusBoard.eyebrow` | Optional | string or null | — |
| `statusBoard.body` | Optional | string or null | — |
| `statusBoard.items` | Optional | array | — |
| `statusBoard.items[]` | Array item | object | — |
| `statusBoard.items[].label` | Optional | string or null | — |
| `statusBoard.items[].value` | Optional | string or null | — |
| `statusBoard.items[].body` | Optional | string or null | — |
| `caseFile` | Optional | object | — |
| `caseFile.heading` | Optional | string or null | — |
| `caseFile.eyebrow` | Optional | string or null | — |
| `caseFile.body` | Optional | string or null | — |
| `caseFile.items` | Optional | array | — |
| `caseFile.items[]` | Array item | object | — |
| `caseFile.items[].label` | Optional | string or null | — |
| `caseFile.items[].value` | Optional | string or null | — |
| `caseFile.items[].body` | Optional | string or null | — |
| `intakePreview` | Optional | object | — |
| `intakePreview.heading` | Optional | string or null | — |
| `intakePreview.eyebrow` | Optional | string or null | — |
| `intakePreview.body` | Optional | string or null | — |
| `intakePreview.items` | Optional | array | — |
| `intakePreview.items[]` | Array item | object | — |
| `intakePreview.items[].label` | Optional | string or null | — |
| `intakePreview.items[].value` | Optional | string or null | — |
| `intakePreview.items[].body` | Optional | string or null | — |
| `finalCta` | Optional | object | — |
| `finalCta.heading` | Optional | string or null | — |
| `finalCta.eyebrow` | Optional | string or null | — |
| `finalCta.body` | Optional | string or null | — |
| `finalCta.href` | Optional | see alternatives / string or null / object | — |
| `finalCta.href.href` | Required | string | — |
| `finalCta.href.label` | Optional | string | — |
| `finalCta.href.category` | Optional | string | — |
| `finalCta.href.intent` | Optional | string | — |
| `finalCta.href.role` | Optional | string | — |
| `finalCta.href.interest` | Optional | string | — |
| `finalCta.href.interests` | Optional | array | — |
| `finalCta.href.interests[]` | Array item | string | — |
| `finalCta.label` | Optional | string or null | — |
| `editorialNote` | Optional | object | — |
| `editorialNote.heading` | Optional | string or null | — |
| `editorialNote.eyebrow` | Optional | string or null | — |
| `editorialNote.body` | Optional | string or null | — |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `items` | Legacy | array | Legacy empty collection; this section renders its own named content fields. |
| `items[]` | Compatibility | object | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `contentStyles` | Optional | object or null | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption**

```yaml
sections:
  - type: microdrop-institution-service
    title: Field Notes
    theme:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      accentColor: "#4faaaa"
      surfaceColor: "#ffffff"
    brand: Example Brand
    hero:
      eyebrow: Example Eyebrow
      headline: Field Notes
      dek: Example Dek
      image:
        src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
        alt: Image description for accessibility
    canonicalUrl: https://nearfuturelaboratory.com
    serviceStrip:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
    gallery:
      - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
        alt: Image description for accessibility
        label: Read the field notes
        caption: The studio in the afternoon.
    eligibility:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
    process:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
    offerings:
      - color: "#111111"
        badge: Example Badge
        catalog: Example Catalog
        name: Example Name
        slogan: Example Slogan
        descriptionText: Example Description text
        ksp:
          - Entry text
    statusBoard:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
    caseFile:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
    intakePreview:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
    finalCta:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      href:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
    editorialNote:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption**

```yaml
sections:
  - type: microdrop-institution-service
    title: Field Notes
    theme:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      accentColor: "#4faaaa"
      surfaceColor: "#ffffff"
    brand: Example Brand
    hero:
      eyebrow: Example Eyebrow
      headline: Field Notes
      dek: Example Dek
      image:
        src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
        alt: Image description for accessibility
    canonicalUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    serviceStrip:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
    gallery:
      - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
        alt: Image description for accessibility
        label: Read the field notes
        caption: The studio in the afternoon.
    eligibility:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
    process:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
    offerings:
      - color: "#111111"
        badge: Example Badge
        catalog: Example Catalog
        name: Example Name
        slogan: Example Slogan
        descriptionText: Example Description text
        ksp:
          - Entry text
    statusBoard:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
    caseFile:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
    intakePreview:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
    finalCta:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      href:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
    editorialNote:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption**

```yaml
sections:
  - type: microdrop-institution-service
    title: Field Notes
    theme:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      accentColor: "#4faaaa"
      surfaceColor: "#ffffff"
    brand: Example Brand
    hero:
      eyebrow: Example Eyebrow
      headline: Field Notes
      dek: Example Dek
      image:
        src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
        alt: Image description for accessibility
    canonicalUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    serviceStrip:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
        - label: null
          value: Example Value
          body: <p>Example Body content.</p>
        - label: Read the field notes
          value: null
          body: <p>Example Body content.</p>
        - label: Read the field notes
          value: Example Value
          body: null
    gallery:
      - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
        alt: Image description for accessibility
        label: Read the field notes
        caption: The studio in the afternoon.
      - src: null
        alt: Image description for accessibility
        label: Read the field notes
        caption: The studio in the afternoon.
      - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
        alt: null
        label: Read the field notes
        caption: The studio in the afternoon.
      - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
        alt: Image description for accessibility
        label: null
        caption: The studio in the afternoon.
      - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
        alt: Image description for accessibility
        label: Read the field notes
        caption: null
    eligibility:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
        - label: null
          value: Example Value
          body: <p>Example Body content.</p>
        - label: Read the field notes
          value: null
          body: <p>Example Body content.</p>
        - label: Read the field notes
          value: Example Value
          body: null
    process:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
        - label: null
          value: Example Value
          body: <p>Example Body content.</p>
        - label: Read the field notes
          value: null
          body: <p>Example Body content.</p>
        - label: Read the field notes
          value: Example Value
          body: null
    offerings:
      - color: "#111111"
        badge: Example Badge
        catalog: Example Catalog
        name: Example Name
        slogan: Example Slogan
        descriptionText: Example Description text
        ksp:
          - Entry text
      - color: null
        badge: Example Badge
        catalog: Example Catalog
        name: Example Name
        slogan: Example Slogan
        descriptionText: Example Description text
        ksp:
          - Entry text
      - color: "#111111"
        badge: null
        catalog: Example Catalog
        name: Example Name
        slogan: Example Slogan
        descriptionText: Example Description text
        ksp:
          - Entry text
      - color: "#111111"
        badge: Example Badge
        catalog: null
        name: Example Name
        slogan: Example Slogan
        descriptionText: Example Description text
        ksp:
          - Entry text
      - color: "#111111"
        badge: Example Badge
        catalog: Example Catalog
        name: null
        slogan: Example Slogan
        descriptionText: Example Description text
        ksp:
          - Entry text
      - color: "#111111"
        badge: Example Badge
        catalog: Example Catalog
        name: Example Name
        slogan: null
        descriptionText: Example Description text
        ksp:
          - Entry text
      - color: "#111111"
        badge: Example Badge
        catalog: Example Catalog
        name: Example Name
        slogan: Example Slogan
        descriptionText: null
        ksp:
          - Entry text
      - color: "#111111"
        badge: Example Badge
        catalog: Example Catalog
        name: Example Name
        slogan: Example Slogan
        descriptionText: Example Description text
        ksp: null
    statusBoard:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
        - label: null
          value: Example Value
          body: <p>Example Body content.</p>
        - label: Read the field notes
          value: null
          body: <p>Example Body content.</p>
        - label: Read the field notes
          value: Example Value
          body: null
    caseFile:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
        - label: null
          value: Example Value
          body: <p>Example Body content.</p>
        - label: Read the field notes
          value: null
          body: <p>Example Body content.</p>
        - label: Read the field notes
          value: Example Value
          body: null
    intakePreview:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
        - label: null
          value: Example Value
          body: <p>Example Body content.</p>
        - label: Read the field notes
          value: null
          body: <p>Example Body content.</p>
        - label: Read the field notes
          value: Example Value
          body: null
    finalCta:
      heading: null
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      href:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
    editorialNote:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: microdrop-institution-service
    theme:
      backgroundColor: null
```

**Example 5**

```yaml
sections:
  - type: microdrop-institution-service
    theme:
      textColor: null
```

**Example 6**

```yaml
sections:
  - type: microdrop-institution-service
    theme:
      accentColor: null
```

**Example 7**

```yaml
sections:
  - type: microdrop-institution-service
    theme:
      surfaceColor: null
```

**Example 8**

```yaml
sections:
  - type: microdrop-institution-service
    brand: null
```

**Example 9**

```yaml
sections:
  - type: microdrop-institution-service
    hero:
      eyebrow: null
```

**Example 10**

```yaml
sections:
  - type: microdrop-institution-service
    hero:
      headline: null
```

**Example 11**

```yaml
sections:
  - type: microdrop-institution-service
    hero:
      dek: null
```

**Example 12**

```yaml
sections:
  - type: microdrop-institution-service
    hero:
      image:
        src: null
```

**Example 13**

```yaml
sections:
  - type: microdrop-institution-service
    hero:
      image:
        alt: null
```

**Example 14**

```yaml
sections:
  - type: microdrop-institution-service
    title: null
```

**Example 15**

```yaml
sections:
  - type: microdrop-institution-service
    serviceStrip:
      heading: null
```

**Example 16**

```yaml
sections:
  - type: microdrop-institution-service
    serviceStrip:
      eyebrow: null
```

**Example 17**

```yaml
sections:
  - type: microdrop-institution-service
    serviceStrip:
      body: null
```

**Example 18**

```yaml
sections:
  - type: microdrop-institution-service
    eligibility:
      heading: null
```

**Example 19**

```yaml
sections:
  - type: microdrop-institution-service
    eligibility:
      eyebrow: null
```

**Example 20**

```yaml
sections:
  - type: microdrop-institution-service
    eligibility:
      body: null
```

**Example 21**

```yaml
sections:
  - type: microdrop-institution-service
    process:
      heading: null
```

**Example 22**

```yaml
sections:
  - type: microdrop-institution-service
    process:
      eyebrow: null
```

**Example 23**

```yaml
sections:
  - type: microdrop-institution-service
    process:
      body: null
```

**Example 24**

```yaml
sections:
  - type: microdrop-institution-service
    statusBoard:
      heading: null
```

**Example 25**

```yaml
sections:
  - type: microdrop-institution-service
    statusBoard:
      eyebrow: null
```

**Example 26**

```yaml
sections:
  - type: microdrop-institution-service
    statusBoard:
      body: null
```

**Example 27**

```yaml
sections:
  - type: microdrop-institution-service
    caseFile:
      heading: null
```

**Example 28**

```yaml
sections:
  - type: microdrop-institution-service
    caseFile:
      eyebrow: null
```

**Example 29**

```yaml
sections:
  - type: microdrop-institution-service
    caseFile:
      body: null
```

**Example 30**

```yaml
sections:
  - type: microdrop-institution-service
    intakePreview:
      heading: null
```

**Example 31**

```yaml
sections:
  - type: microdrop-institution-service
    intakePreview:
      eyebrow: null
```

**Example 32**

```yaml
sections:
  - type: microdrop-institution-service
    intakePreview:
      body: null
```

**Example 33**

```yaml
sections:
  - type: microdrop-institution-service
    finalCta:
      eyebrow: null
```

**Example 34**

```yaml
sections:
  - type: microdrop-institution-service
    finalCta:
      body: null
```

**Example 35**

```yaml
sections:
  - type: microdrop-institution-service
    finalCta:
      href: https://nearfuturelaboratory.com
```

**Example 36**

```yaml
sections:
  - type: microdrop-institution-service
    finalCta:
      label: null
```

**Example 37**

```yaml
sections:
  - type: microdrop-institution-service
    editorialNote:
      heading: null
```

**Example 38**

```yaml
sections:
  - type: microdrop-institution-service
    editorialNote:
      eyebrow: null
```

**Example 39**

```yaml
sections:
  - type: microdrop-institution-service
    editorialNote:
      body: null
```

**Example 40 with background color**

```yaml
sections:
  - type: microdrop-institution-service
    containerStyles:
      backgroundColor: null
```

### `microdrop-product-launch`

Present a product launch with its hero, product cards, protocol, and final action.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"microdrop-product-launch"` | — |
| `theme` | Optional | object | — |
| `theme.backgroundColor` | Optional | string or null | — |
| `theme.accentColor` | Optional | string or null | — |
| `theme.textColor` | Optional | string or null | — |
| `theme.surfaceColor` | Optional | string or null | — |
| `brand` | Optional | string or null | — |
| `hero` | Optional | object | — |
| `hero.headline` | Optional | string or null | — |
| `hero.dek` | Optional | string or null | — |
| `hero.image` | Optional | object | — |
| `hero.image.src` | Optional | string or null | — |
| `hero.image.alt` | Optional | string or null | — |
| `title` | Optional | string or null | — |
| `canonicalUrl` | Optional | see alternatives / string or null / object | — |
| `canonicalUrl.href` | Required | string | — |
| `canonicalUrl.label` | Optional | string | — |
| `canonicalUrl.category` | Optional | string | — |
| `canonicalUrl.intent` | Optional | string | — |
| `canonicalUrl.role` | Optional | string | — |
| `canonicalUrl.interest` | Optional | string | — |
| `canonicalUrl.interests` | Optional | array | — |
| `canonicalUrl.interests[]` | Array item | string | — |
| `products` | Optional | array | — |
| `products[]` | Array item | object | — |
| `products[].color` | Optional | string or null | — |
| `products[].image` | Optional | object | — |
| `products[].image.src` | Optional | string or null | — |
| `products[].image.alt` | Optional | string or null | — |
| `products[].name` | Optional | string or null | — |
| `products[].badge` | Optional | string or null | — |
| `products[].catalog` | Optional | string or null | — |
| `products[].price` | Optional | string or null | — |
| `products[].ritual` | Optional | string or null | — |
| `products[].descriptionText` | Optional | string or null | — |
| `protocol` | Optional | object | — |
| `protocol.heading` | Optional | string or null | — |
| `protocol.eyebrow` | Optional | string or null | — |
| `protocol.body` | Optional | string or null | — |
| `protocol.items` | Optional | array | — |
| `protocol.items[]` | Array item | object | — |
| `protocol.items[].label` | Optional | string or null | — |
| `protocol.items[].value` | Optional | string or null | — |
| `protocol.items[].body` | Optional | string or null | — |
| `finalCta` | Optional | object | — |
| `finalCta.heading` | Optional | string or null | — |
| `finalCta.eyebrow` | Optional | string or null | — |
| `finalCta.body` | Optional | string or null | — |
| `finalCta.href` | Optional | see alternatives / string or null / object | — |
| `finalCta.href.href` | Required | string | — |
| `finalCta.href.label` | Optional | string | — |
| `finalCta.href.category` | Optional | string | — |
| `finalCta.href.intent` | Optional | string | — |
| `finalCta.href.role` | Optional | string | — |
| `finalCta.href.interest` | Optional | string | — |
| `finalCta.href.interests` | Optional | array | — |
| `finalCta.href.interests[]` | Array item | string | — |
| `finalCta.label` | Optional | string or null | — |
| `editorialNote` | Optional | object | — |
| `editorialNote.heading` | Optional | string or null | — |
| `editorialNote.eyebrow` | Optional | string or null | — |
| `editorialNote.body` | Optional | string or null | — |
| `editorialNote.notes` | Optional | array | — |
| `editorialNote.notes[]` | Array item | object | — |
| `editorialNote.notes[].label` | Optional | string or null | — |
| `editorialNote.notes[].body` | Optional | string or null | — |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `items` | Legacy | array | Legacy empty collection; this section renders its own named content fields. |
| `items[]` | Compatibility | object | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `contentStyles` | Optional | object or null | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color**

```yaml
sections:
  - type: microdrop-product-launch
    title: Field Notes
    theme:
      backgroundColor: "#ffffff"
      accentColor: "#4faaaa"
      textColor: "#111111"
      surfaceColor: "#ffffff"
    brand: Example Brand
    hero:
      headline: Field Notes
      dek: Example Dek
      image:
        src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
        alt: Image description for accessibility
    canonicalUrl: https://nearfuturelaboratory.com
    products:
      - color: "#111111"
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
        name: Example Name
        badge: Example Badge
        catalog: Example Catalog
        price: Example Price
        ritual: Example Ritual
        descriptionText: Example Description text
    protocol:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
    finalCta:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      href:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
    editorialNote:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      notes:
        - label: Read the field notes
          body: <p>Example Body content.</p>
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color**

```yaml
sections:
  - type: microdrop-product-launch
    title: Field Notes
    theme:
      backgroundColor: "#ffffff"
      accentColor: "#4faaaa"
      textColor: "#111111"
      surfaceColor: "#ffffff"
    brand: Example Brand
    hero:
      headline: Field Notes
      dek: Example Dek
      image:
        src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
        alt: Image description for accessibility
    canonicalUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    products:
      - color: "#111111"
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
        name: Example Name
        badge: Example Badge
        catalog: Example Catalog
        price: Example Price
        ritual: Example Ritual
        descriptionText: Example Description text
    protocol:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
    finalCta:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      href:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
    editorialNote:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      notes:
        - label: Read the field notes
          body: <p>Example Body content.</p>
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color**

```yaml
sections:
  - type: microdrop-product-launch
    title: Field Notes
    theme:
      backgroundColor: "#ffffff"
      accentColor: "#4faaaa"
      textColor: "#111111"
      surfaceColor: "#ffffff"
    brand: Example Brand
    hero:
      headline: Field Notes
      dek: Example Dek
      image:
        src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
        alt: Image description for accessibility
    canonicalUrl:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    products:
      - color: "#111111"
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
        name: Example Name
        badge: Example Badge
        catalog: Example Catalog
        price: Example Price
        ritual: Example Ritual
        descriptionText: Example Description text
      - color: null
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
        name: Example Name
        badge: Example Badge
        catalog: Example Catalog
        price: Example Price
        ritual: Example Ritual
        descriptionText: Example Description text
      - color: "#111111"
        image:
          src: null
          alt: Image description for accessibility
        name: Example Name
        badge: Example Badge
        catalog: Example Catalog
        price: Example Price
        ritual: Example Ritual
        descriptionText: Example Description text
      - color: "#111111"
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: null
        name: Example Name
        badge: Example Badge
        catalog: Example Catalog
        price: Example Price
        ritual: Example Ritual
        descriptionText: Example Description text
      - color: "#111111"
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
        name: null
        badge: Example Badge
        catalog: Example Catalog
        price: Example Price
        ritual: Example Ritual
        descriptionText: Example Description text
      - color: "#111111"
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
        name: Example Name
        badge: null
        catalog: Example Catalog
        price: Example Price
        ritual: Example Ritual
        descriptionText: Example Description text
      - color: "#111111"
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
        name: Example Name
        badge: Example Badge
        catalog: null
        price: Example Price
        ritual: Example Ritual
        descriptionText: Example Description text
      - color: "#111111"
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
        name: Example Name
        badge: Example Badge
        catalog: Example Catalog
        price: null
        ritual: Example Ritual
        descriptionText: Example Description text
      - color: "#111111"
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
        name: Example Name
        badge: Example Badge
        catalog: Example Catalog
        price: Example Price
        ritual: null
        descriptionText: Example Description text
      - color: "#111111"
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
        name: Example Name
        badge: Example Badge
        catalog: Example Catalog
        price: Example Price
        ritual: Example Ritual
        descriptionText: null
    protocol:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      items:
        - label: Read the field notes
          value: Example Value
          body: <p>Example Body content.</p>
        - label: null
          value: Example Value
          body: <p>Example Body content.</p>
        - label: Read the field notes
          value: null
          body: <p>Example Body content.</p>
        - label: Read the field notes
          value: Example Value
          body: null
    finalCta:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      href:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
    editorialNote:
      heading: Example Heading
      eyebrow: Example Eyebrow
      body: <p>Example Body content.</p>
      notes:
        - label: Read the field notes
          body: <p>Example Body content.</p>
        - label: null
          body: <p>Example Body content.</p>
        - label: Read the field notes
          body: null
    containerStyles:
      backgroundColor: null
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: microdrop-product-launch
    theme:
      backgroundColor: null
```

**Example 5**

```yaml
sections:
  - type: microdrop-product-launch
    theme:
      accentColor: null
```

**Example 6**

```yaml
sections:
  - type: microdrop-product-launch
    theme:
      textColor: null
```

**Example 7**

```yaml
sections:
  - type: microdrop-product-launch
    theme:
      surfaceColor: null
```

**Example 8**

```yaml
sections:
  - type: microdrop-product-launch
    brand: null
```

**Example 9**

```yaml
sections:
  - type: microdrop-product-launch
    hero:
      headline: null
```

**Example 10**

```yaml
sections:
  - type: microdrop-product-launch
    hero:
      dek: null
```

**Example 11**

```yaml
sections:
  - type: microdrop-product-launch
    hero:
      image:
        src: null
```

**Example 12**

```yaml
sections:
  - type: microdrop-product-launch
    hero:
      image:
        alt: null
```

**Example 13**

```yaml
sections:
  - type: microdrop-product-launch
    title: null
```

**Example 14**

```yaml
sections:
  - type: microdrop-product-launch
    protocol:
      heading: null
```

**Example 15**

```yaml
sections:
  - type: microdrop-product-launch
    protocol:
      eyebrow: null
```

**Example 16**

```yaml
sections:
  - type: microdrop-product-launch
    protocol:
      body: null
```

**Example 17**

```yaml
sections:
  - type: microdrop-product-launch
    finalCta:
      heading: null
```

**Example 18**

```yaml
sections:
  - type: microdrop-product-launch
    finalCta:
      eyebrow: null
```

**Example 19**

```yaml
sections:
  - type: microdrop-product-launch
    finalCta:
      body: null
```

**Example 20**

```yaml
sections:
  - type: microdrop-product-launch
    finalCta:
      href: https://nearfuturelaboratory.com
```

**Example 21**

```yaml
sections:
  - type: microdrop-product-launch
    finalCta:
      label: null
```

**Example 22**

```yaml
sections:
  - type: microdrop-product-launch
    editorialNote:
      heading: null
```

**Example 23**

```yaml
sections:
  - type: microdrop-product-launch
    editorialNote:
      eyebrow: null
```

**Example 24**

```yaml
sections:
  - type: microdrop-product-launch
    editorialNote:
      body: null
```

### `quote`

Place a quotation and its attribution together. Use the source link for the original publication when available.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"quote"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | — |
| `items[].quote` | Optional | string or null | — |
| `items[].author` | Optional | string or null | — |
| `items[].authorLink` | Optional | see alternatives / string or null / object | — |
| `items[].authorLink.href` | Required | string | — |
| `items[].authorLink.label` | Optional | string | — |
| `items[].authorLink.category` | Optional | string | — |
| `items[].authorLink.intent` | Optional | string | — |
| `items[].authorLink.role` | Optional | string | — |
| `items[].authorLink.interest` | Optional | string | — |
| `items[].authorLink.interests` | Optional | array | — |
| `items[].authorLink.interests[]` | Array item | string | — |
| `contentStyles` | Optional | object or null | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color**

```yaml
sections:
  - type: quote
    title: null
    items:
      - quote: An inspiring quote or thought-provoking statement
        author: Author Name
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color**

```yaml
sections:
  - type: quote
    title: Field Notes
    items:
      - quote: An inspiring quote or thought-provoking statement
        author: Author Name
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
    containerStyles:
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color**

```yaml
sections:
  - type: quote
    containerStyles:
      backgroundColor: "#ffffff"
    title: Field Notes
    items:
      - quote: An inspiring quote or thought-provoking statement
        author: Author Name
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - quote: null
        author: Author Name
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - quote: An inspiring quote or thought-provoking statement
        author: null
        authorLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - quote: An inspiring quote or thought-provoking statement
        author: Author Name
        authorLink: https://nearfuturelaboratory.com
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: quote
    containerStyles:
      backgroundColor: null
```

### `short-take`

Render a Short Take from its inventory reference. Keep overrides next to the item that names the `shortTakeId`.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"short-take"` | — |
| `items` | Required | array | Renders the Short Takes brand bar, complete registry image, headline, caption, and optional destination link in a single column. Items 1–1. |
| `items[]` | Array item | object | — |
| `items[].shortTakeId` | Required | string | Pattern `\S`. Length 1–unlimited. |
| `items[].headlineFontSize` | Optional | string | Headline font size for this Short Take only. Omit to keep the template default. Pattern `^[1-9][0-9]*px$`. |
| `items[].headlineLineHeight` | Optional | string | Headline line height for this Short Take only. Omit to keep the template default. Pattern `^[1-9][0-9]*px$`. |
| `items[].bodyFontSize` | Optional | string | Body font size for this Short Take only. Omit to keep the template default. Default `"16px"`. Pattern `^[1-9][0-9]*px$`. |
| `items[].bodyLineHeight` | Optional | string | Body line height for this Short Take only. Omit to keep the template default. Default `"20px"`. Pattern `^[1-9][0-9]*px$`. |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
sections:
  - type: short-take
    items:
      - shortTakeId: handbook-of-homemade-compute
title: Field Notes
```

**Dispatch issue**

```yaml
sections:
  - type: short-take
    items:
      - shortTakeId: handbook-of-homemade-compute
        headlineFontSize: 26px
        headlineLineHeight: 32px
        bodyFontSize: 18px
        bodyLineHeight: 24px
title: Dispatch
```

**Weekly review issue**

```yaml
sections:
  - type: short-take
    items:
      - shortTakeId: handbook-of-homemade-compute
title: Weekly Review
```

### `signals-adjacent-now`

Group signal-oriented reading picks with links and a shared editorial description.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"signals-adjacent-now"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `dispatchLabel` | Optional | string or null | — |
| `signalsLabel` | Optional | string or null | — |
| `description` | Optional | string or null | — |
| `descriptionStyles` | Build-supplied | object | Generated during rendering; omit from authored source. |
| `descriptionStyles.fontFamily` | Compatibility | string or null | — |
| `descriptionStyles.fontSize` | Compatibility | string or null | — |
| `descriptionStyles.lineHeight` | Compatibility | string or null | — |
| `descriptionStyles.fontWeight` | Compatibility | string or null | — |
| `descriptionStyles.color` | Compatibility | string or null | — |
| `descriptionStyles.textAlign` | Compatibility | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].tags` | Optional | string or array or null | — |
| `items[].tags[]` | Array item | string | — |
| `items[].signalsLabel` | Optional | string or null | — |
| `items[].title` | Optional | string or null | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].subtitle` | Optional | string or null | — |
| `items[].image` | Optional | see alternatives / string or null / object | A hosted source image, optionally with caption, accessibility text, and a destination. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].description` | Optional | string or null | — |
| `items[].sourceDigestSummary` | Optional | string or null | — |
| `items[].additionalReferences` | Optional | array | — |
| `items[].additionalReferences[]` | Array item | object | — |
| `items[].additionalReferences[].title` | Optional | string or null | — |
| `items[].additionalReferences[].href` | Optional | see alternatives / string or null / object | — |
| `items[].additionalReferences[].href.href` | Required | string | — |
| `items[].additionalReferences[].href.label` | Optional | string | — |
| `items[].additionalReferences[].href.category` | Optional | string | — |
| `items[].additionalReferences[].href.intent` | Optional | string | — |
| `items[].additionalReferences[].href.role` | Optional | string | — |
| `items[].additionalReferences[].href.interest` | Optional | string | — |
| `items[].additionalReferences[].href.interests` | Optional | array | — |
| `items[].additionalReferences[].href.interests[]` | Array item | string | — |
| `items[].additionalReferences[].description` | Optional | string or null | — |
| `items[].storySeeds` | Optional | array or null | — |
| `items[].storySeeds[]` | Array item | string | — |
| `items[].strategyQuestions` | Optional | array or null | — |
| `items[].strategyQuestions[]` | Array item | string | — |
| `items[].readMoreText` | Optional | string or null | — |
| `items[].readMoreTxt` | Optional | string or null | — |
| `items[].readMoreLink` | Optional | see alternatives / string or null / object | — |
| `items[].readMoreLink.href` | Required | string | — |
| `items[].readMoreLink.label` | Optional | string | — |
| `items[].readMoreLink.category` | Optional | string | — |
| `items[].readMoreLink.intent` | Optional | string | — |
| `items[].readMoreLink.role` | Optional | string | — |
| `items[].readMoreLink.interest` | Optional | string | — |
| `items[].readMoreLink.interests` | Optional | array | — |
| `items[].readMoreLink.interests[]` | Array item | string | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `contentStyles` | Optional | object or null | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: signals-adjacent-now
    title: Field Notes
    description: null
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
    containerStyles:
      backgroundColor: "#ffffff"
    dispatchLabel: Example Dispatch label
    signalsLabel: Example Signals label
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: signals-adjacent-now
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
    containerStyles:
      backgroundColor: "#ffffff"
    dispatchLabel: Example Dispatch label
    signalsLabel: Example Signals label
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: signals-adjacent-now
    containerStyles:
      backgroundColor: "#ffffff"
    title: Field Notes
    dispatchLabel: Example Dispatch label
    signalsLabel: Example Signals label
    description: <p>Example Description content.</p>
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
          - title: null
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
          - title: Field Notes
            href: https://nearfuturelaboratory.com
            description: <p>Example Description content.</p>
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: null
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        tags:
          - design
        signalsLabel: Example Signals label
        title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        subtitle: Field Notes
        description: <p>Example Description content.</p>
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
          - title: null
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
          - title: Field Notes
            href: https://nearfuturelaboratory.com
            description: <p>Example Description content.</p>
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: null
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags: Field Notes
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: null
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: null
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: null
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: null
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
          - title: null
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
          - title: Field Notes
            href: https://nearfuturelaboratory.com
            description: <p>Example Description content.</p>
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: null
        storySeeds: null
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
          - title: null
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
          - title: Field Notes
            href: https://nearfuturelaboratory.com
            description: <p>Example Description content.</p>
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: null
        storySeeds:
          - Entry text
        strategyQuestions: null
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
          - title: null
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
          - title: Field Notes
            href: https://nearfuturelaboratory.com
            description: <p>Example Description content.</p>
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: null
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: null
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
          - title: null
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
          - title: Field Notes
            href: https://nearfuturelaboratory.com
            description: <p>Example Description content.</p>
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: null
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: null
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        tags:
          - design
        signalsLabel: Example Signals label
        subtitle: Field Notes
        sourceDigestSummary: Example Source digest summary
        additionalReferences:
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
          - title: null
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: <p>Example Description content.</p>
          - title: Field Notes
            href: https://nearfuturelaboratory.com
            description: <p>Example Description content.</p>
          - title: Field Notes
            href:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            description: null
        storySeeds:
          - Entry text
        strategyQuestions:
          - Entry text
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink: https://nearfuturelaboratory.com
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: signals-adjacent-now
    containerStyles:
      backgroundColor: null
```

**Example 5**

```yaml
sections:
  - type: signals-adjacent-now
    title: null
```

**Example 6**

```yaml
sections:
  - type: signals-adjacent-now
    dispatchLabel: null
```

**Example 7**

```yaml
sections:
  - type: signals-adjacent-now
    signalsLabel: null
```

### `single-column`

Stack items in one column. Place the heading, image, description, and destination on the relevant item where supported.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"single-column"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.borderRadius` | Optional | string or null | Corner radius for the section heading top corners and last-item bottom corners. Item top corners stay square. Defaults to 10px. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | Do not combine `image`, `images`. `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].images` | Optional | array | Images fill the text column and display the full source image at its natural aspect ratio with square corners. |
| `items[].images[]` | Array item | see alternatives / string / object | — |
| `items[].images[].src` | Required | string | — |
| `items[].images[].alt` | Optional | string | — |
| `items[].images[].link` | Optional | see alternatives / string or null / object | — |
| `items[].images[].link.href` | Required | string | — |
| `items[].images[].link.label` | Optional | string | — |
| `items[].images[].link.category` | Optional | string | — |
| `items[].images[].link.intent` | Optional | string | — |
| `items[].images[].link.role` | Optional | string | — |
| `items[].images[].link.interest` | Optional | string | — |
| `items[].images[].link.interests` | Optional | array | — |
| `items[].images[].link.interests[]` | Array item | string | — |
| `items[].images[].caption` | Optional | string | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].title` | Optional | string or null | — |
| `items[].content` | Optional | object | — |
| `items[].content.id` | Optional | string | Authored content IDs are retained in HTML. When no ID is authored, Dense Discovery may omit a URL-derived data-content-id that the sending platform can reconstruct exactly from href; the full ID remains in the tracking manifest. Length 1–unlimited. |
| `items[].content.label` | Optional | string | Length 1–unlimited. |
| `items[].content.category` | Optional | string | Length 1–unlimited. |
| `items[].content.tags` | Optional | array | — |
| `items[].content.tags[]` | Array item | string | Length 1–unlimited. |
| `items[].image` | Optional | see alternatives / string / object | Images fill the text column and display the full source image at its natural aspect ratio with square corners. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].subtitle` | Optional | string or null | — |
| `items[].description` | Optional | string or null | — |
| `items[].details` | Optional | string or null | — |
| `items[].note` | Optional | string or null | — |
| `items[].readMoreText` | Optional | string or null | — |
| `items[].readMoreTxt` | Optional | string or null | — |
| `items[].readMoreLink` | Optional | see alternatives / string or null / object | — |
| `items[].readMoreLink.href` | Required | string | — |
| `items[].readMoreLink.label` | Optional | string | — |
| `items[].readMoreLink.category` | Optional | string | — |
| `items[].readMoreLink.intent` | Optional | string | — |
| `items[].readMoreLink.role` | Optional | string | — |
| `items[].readMoreLink.interest` | Optional | string | — |
| `items[].readMoreLink.interests` | Optional | array | — |
| `items[].readMoreLink.interests[]` | Array item | string | — |
| `items[].paywall` | Optional | boolean | — |
| `items[].containerStyles` | Optional | object or null | Optional item background and padding. Omitted or empty values inherit the section styles. |
| `items[].containerStyles.backgroundColor` | Optional | string or null | Item background color or CSS gradient; falls back to the section background. |
| `items[].containerStyles.padding` | Optional | string or null | Item CSS padding; falls back to section padding, then 20px. |
| `_contentStyleOverrides` | Build-supplied | object | Generated during rendering; omit from authored source. |
| `_contentStyleOverrides.color` | Compatibility | string or null | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `contentStyles` | Optional | object or null | — |
| `contentStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: single-column
    title: null
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
    containerStyles:
      borderRadius: 10px
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: single-column
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
    containerStyles:
      borderRadius: 10px
      backgroundColor: "#ffffff"
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: single-column
    containerStyles:
      borderRadius: 10px
      backgroundColor: "#ffffff"
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - images:
          - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: Image description for accessibility
            link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            caption: The studio in the afternoon.
          - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: Image description for accessibility
            link: https://nearfuturelaboratory.com
          - https://fpoimg.com/800x600?text=Images&bg_color=e6e6e6&text_color=4FAAAA
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        description: <p>Example Description content.</p>
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link: https://nearfuturelaboratory.com
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: null
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: null
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: null
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: null
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: null
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: null
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink: https://nearfuturelaboratory.com
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: true
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: null
          padding: 20px
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
          caption: The studio in the afternoon.
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        details: Example Details
        note: Example Note
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        paywall: false
        containerStyles:
          backgroundColor: "#e8f4ff"
          padding: null
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 4**

```yaml
sections:
  - type: single-column
    containerStyles:
      borderRadius: null
```

**Example 5 with background color**

```yaml
sections:
  - type: single-column
    containerStyles:
      backgroundColor: null
```

### `speculative-job`

Add a job card by its `company/role` source reference. The build resolves the live URL and card content.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"speculative-job"` | — |
| `contentPaddingInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string | Length 1–unlimited. |
| `section_label` | Optional | string | Length 1–unlimited. |
| `backgroundStyleInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `items[].jobRef` | Required | string | Canonical Editorial job reference. Markdown and JSON builds resolve role copy and the active registered public destination before rendering. Missing, draft, unpublished, or incomplete jobs block output. Pattern `^[^/]+/[^/]+$`. |
| `items[].cardStyles` | Optional | object or null | Optional surface styles for a speculative job section or card. Section-level containerStyles applies the background to the separate heading and jobs area, with a visible gap between them. Its border and borderRadius enclose the jobs area only; item-level cardStyles controls an optional inner job surface. |
| `items[].cardStyles.backgroundColor` | Optional | string | Surface background color. On section-level containerStyles, the same value is applied to the section heading and jobs area. On item-level cardStyles, it applies to the inner job card. Length 1–unlimited. |
| `items[].cardStyles.backgroundGradient` | Optional | string | Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `items[].cardStyles.contentPadding` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `items[].cardStyles.padding` | Optional | string | Pattern `^[^;{}<>]+$`. |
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
| `items[].companyLogo.url` | Required | string | Format `uri`. |
| `items[].companyLogo.altText` | Required | string | Length 1–unlimited. |
| `items[].link` | Optional | see alternatives / string / object | — |
| `items[].link.*` | Map value | string or number or boolean or null | — |
| `items[].media` | Optional | object or null | — |
| `items[].media.src` | Required | string | Format `uri`. |
| `items[].media.altText` | Required | string | Length 1–unlimited. |
| `items[].media.width` | Optional | number | — |
| `items[].media.height` | Optional | number | — |
| `items[].media.aspectRatio` | Optional | string | Length 1–unlimited. |
| `items[].backgroundImage` | Optional | object or null | Optional image behind the logo and HTML job text in Dense Discovery. Hydrated from newsletterCard.backgroundImage on the canonical job; newsletter sources author jobRef. Scales proportionally to cover the entire card on desktop and mobile, cropping edges as needed with center-top positioning. Displays once by default and honors the repeat control without a text backing panel. |
| `items[].backgroundImage.src` | Required | string | Hosted HTTP(S) image URL, normally a Photarium delivery URL. Format `uri`. |
| `items[].backgroundImage.altText` | Required | string | Required image description in canonical metadata; CSS backgrounds do not expose an HTML image alt attribute. Length 1–unlimited. |
| `items[].backgroundImage.width` | Required | number | Positive original image width in pixels, used with height to preserve proportions. |
| `items[].backgroundImage.height` | Required | number | Positive original image height in pixels, used with width to preserve proportions. |
| `items[].backgroundImage.repeat` | Optional | `"no-repeat"`, `"repeat"`, `"repeat-x"`, `"repeat-y"` | CSS background-repeat. no-repeat displays once; repeat tiles both axes; repeat-x tiles horizontally; repeat-y tiles vertically. Default `"no-repeat"`. |
| `items[].speculativeJobBackgroundStyleInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `items[].speculativeJobBackgroundTextStyleInline` | Build-supplied | string or null | Generated transparent copy inset for text directly over the background image; omit from authored source. |
| `speculativeJobCardDefaultsStyleInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `speculativeJobCardDefaultsPaddingStyleInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `speculativeJobContentStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `speculativeJobCtaStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `containerStyles` | Optional | object or null | Optional surface styles for a speculative job section or card. Section-level containerStyles applies the background to the separate heading and jobs area, with a visible gap between them. Its border and borderRadius enclose the jobs area only; item-level cardStyles controls an optional inner job surface. |
| `containerStyles.backgroundColor` | Optional | string | Surface background color. On section-level containerStyles, the same value is applied to the section heading and jobs area. On item-level cardStyles, it applies to the inner job card. Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Pattern `^linear-gradient\([^;{}<>]+\)$`. |
| `containerStyles.contentPadding` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `containerStyles.padding` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `containerStyles.paddingTop` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `containerStyles.paddingRight` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `containerStyles.paddingBottom` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `containerStyles.paddingLeft` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `containerStyles.border` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `containerStyles.borderRadius` | Optional | string | Pattern `^[^;{}<>]+$`. |
| `contentStyles` | Optional | object or null | — |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with gradient, background color, content inset**

```yaml
sections:
  - type: speculative-job
    title: Field Notes
    items:
      - link: {}
        jobRef: fdaa/platform-counter-inference-analyst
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
        backgroundImage:
          src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/5e98c3c8-e2ce-4ebb-7b63-3d0e7a476b00/w=600?format=webp
          altText: Pale blue grain with a faint rainbow.
          width: 880
          height: 882
          repeat: no-repeat
    section_label: Example Section label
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
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with gradient, background color, content inset**

```yaml
sections:
  - type: speculative-job
    title: Field Notes
    section_label: Example Section label
    items:
      - jobRef: fdaa/platform-counter-inference-analyst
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
          example: Field Notes
        media:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          altText: Image description for accessibility
          width: 600
          height: 400
          aspectRatio: 4 / 3
        backgroundImage:
          src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/5e98c3c8-e2ce-4ebb-7b63-3d0e7a476b00/w=600?format=webp
          altText: Pale blue grain with a faint rainbow.
          width: 880
          height: 882
          repeat: no-repeat
      - jobRef: fdaa/platform-counter-inference-analyst
        link: https://nearfuturelaboratory.com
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
        backgroundImage:
          src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/5e98c3c8-e2ce-4ebb-7b63-3d0e7a476b00/w=600?format=webp
          altText: Pale blue grain with a faint rainbow.
          width: 880
          height: 882
          repeat: no-repeat
      - link: {}
        jobRef: fdaa/platform-counter-inference-analyst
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
        backgroundImage:
          src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/5e98c3c8-e2ce-4ebb-7b63-3d0e7a476b00/w=600?format=webp
          altText: Pale blue grain with a faint rainbow.
          width: 880
          height: 882
          repeat: no-repeat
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
    contentStyles: {}
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with gradient, background color, content inset**

```yaml
sections:
  - type: speculative-job
    items:
      - jobRef: fdaa/platform-counter-inference-analyst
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
          example: Field Notes
        media:
          src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
          altText: Image description for accessibility
          width: 600
          height: 400
          aspectRatio: 4 / 3
        backgroundImage:
          src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/5e98c3c8-e2ce-4ebb-7b63-3d0e7a476b00/w=600?format=webp
          altText: Pale blue grain with a faint rainbow.
          width: 880
          height: 882
          repeat: no-repeat
      - jobRef: fdaa/platform-counter-inference-analyst
        link: https://nearfuturelaboratory.com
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
        backgroundImage:
          src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/5e98c3c8-e2ce-4ebb-7b63-3d0e7a476b00/w=600?format=webp
          altText: Pale blue grain with a faint rainbow.
          width: 880
          height: 882
          repeat: no-repeat
      - link: {}
        jobRef: fdaa/platform-counter-inference-analyst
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
        backgroundImage:
          src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/5e98c3c8-e2ce-4ebb-7b63-3d0e7a476b00/w=600?format=webp
          altText: Pale blue grain with a faint rainbow.
          width: 880
          height: 882
          repeat: no-repeat
```

### `sponsor`

Show a sponsor feature with its card, link, and available label. Use the approved sponsor imagery.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"sponsor"` | — |
| `containerStyles` | Optional | object or null | Do not combine `background`. |
| `containerStyles.backgroundColor` | Optional | string or null | Use for solid colors and CSS gradients such as linear-gradient(...). |
| `headingStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `title` | Optional | string or null | — |
| `featureLink` | Optional | see alternatives / string or null / object | — |
| `featureLink.href` | Required | string | — |
| `featureLink.label` | Optional | string | — |
| `featureLink.category` | Optional | string | — |
| `featureLink.intent` | Optional | string | — |
| `featureLink.role` | Optional | string | — |
| `featureLink.interest` | Optional | string | — |
| `featureLink.interests` | Optional | array | — |
| `featureLink.interests[]` | Array item | string | — |
| `sponsorLink` | Optional | see alternatives / string or null / object | — |
| `sponsorLink.href` | Required | string | — |
| `sponsorLink.label` | Optional | string | — |
| `sponsorLink.category` | Optional | string | — |
| `sponsorLink.intent` | Optional | string | — |
| `sponsorLink.role` | Optional | string | — |
| `sponsorLink.interest` | Optional | string | — |
| `sponsorLink.interests` | Optional | array | — |
| `sponsorLink.interests[]` | Array item | string | — |
| `featureLabel` | Optional | string or null | — |
| `sponsorLabel` | Optional | string or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | Do not combine `image`, `images`. `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `items[].image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `items[].image_alt` | Optional | string | Accessibility text for image_src. |
| `items[].image_caption` | Optional | string | Optional visible caption for image_src. |
| `items[].title` | Optional | string or null | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].subtitle` | Optional | string or null | — |
| `items[].images` | Optional | array | — |
| `items[].images[]` | Array item | object | — |
| `items[].images[].link` | Optional | see alternatives / string or null / object | — |
| `items[].images[].link.href` | Required | string | — |
| `items[].images[].link.label` | Optional | string | — |
| `items[].images[].link.category` | Optional | string | — |
| `items[].images[].link.intent` | Optional | string | — |
| `items[].images[].link.role` | Optional | string | — |
| `items[].images[].link.interest` | Optional | string | — |
| `items[].images[].link.interests` | Optional | array | — |
| `items[].images[].link.interests[]` | Array item | string | — |
| `items[].images[].src` | Optional | string or null | — |
| `items[].images[].alt` | Optional | string or null | — |
| `items[].images[].caption` | Optional | string or null | — |
| `items[].image` | Optional | see alternatives / string or null / object | A hosted source image, optionally with caption, accessibility text, and a destination. |
| `items[].image.src` | Required | string | — |
| `items[].image.alt` | Optional | string | — |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string or null / object | — |
| `items[].image.link.href` | Required | string | — |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].image.link.intent` | Optional | string | — |
| `items[].image.link.role` | Optional | string | — |
| `items[].image.link.interest` | Optional | string | — |
| `items[].image.link.interests` | Optional | array | — |
| `items[].image.link.interests[]` | Array item | string | — |
| `items[].description` | Optional | string or null | — |
| `items[].platformLinksHtml` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `items[].content` | Optional | object | — |
| `items[].content.id` | Optional | string | Authored content IDs are retained in HTML. When no ID is authored, Dense Discovery may omit a URL-derived data-content-id that the sending platform can reconstruct exactly from href; the full ID remains in the tracking manifest. Length 1–unlimited. |
| `items[].content.label` | Optional | string | Length 1–unlimited. |
| `items[].content.category` | Optional | string | Length 1–unlimited. |
| `items[].content.tags` | Optional | array | — |
| `items[].content.tags[]` | Array item | string | Length 1–unlimited. |
| `items[].readMoreText` | Optional | string or null | — |
| `items[].readMoreTxt` | Optional | string or null | — |
| `items[].readMoreLink` | Optional | see alternatives / string or null / object | — |
| `items[].readMoreLink.href` | Required | string | — |
| `items[].readMoreLink.label` | Optional | string | — |
| `items[].readMoreLink.category` | Optional | string | — |
| `items[].readMoreLink.intent` | Optional | string | — |
| `items[].readMoreLink.role` | Optional | string | — |
| `items[].readMoreLink.interest` | Optional | string | — |
| `items[].readMoreLink.interests` | Optional | array | — |
| `items[].readMoreLink.interests[]` | Array item | string | — |
| `items[].platformLinks` | Optional | array | Podcast platform destinations rendered below the item copy. |
| `items[].platformLinks[]` | Array item | object | — |
| `items[].platformLinks[].platform` | Optional | string | — |
| `items[].platformLinks[].label` | Required | string | — |
| `items[].platformLinks[].url` | Required | string | — |
| `items[].platformLinks[].category` | Optional | string | — |
| `items[].platformLinks[].intent` | Optional | string | — |
| `items[].platformLinks[].interests` | Optional | array | — |
| `items[].platformLinks[].interests[]` | Array item | string | — |
| `linkStylesInline` | Build-supplied | string or null | Generated during rendering; omit from authored source. |
| `contentStyles` | Optional | object or null | — |
| `_contentStyleOverrides` | Build-supplied | object | Generated during rendering; omit from authored source. |
| `_contentStyleOverrides.color` | Compatibility | string or null | — |
| `itemSpacing` | Optional | number or string | Pattern `^\d+(?:\.\d+)?(?:px)?$`. Range 0–open. |
| `headingStyles` | Optional | object or null | — |
| `linkStyles` | Optional | object or null | — |

**Example 1 with background color, caption, tracked link**

```yaml
sections:
  - type: sponsor
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
    containerStyles:
      backgroundColor: "#ffffff"
    featureLink: https://nearfuturelaboratory.com
    sponsorLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    featureLabel: Example Feature label
    sponsorLabel: Example Sponsor label
    contentStyles: {}
    itemSpacing: 1
    headingStyles: {}
    linkStyles: {}
```

**Example 2 with background color, caption, tracked link**

```yaml
sections:
  - type: sponsor
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
    containerStyles:
      backgroundColor: "#ffffff"
    featureLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    sponsorLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    featureLabel: Example Feature label
    sponsorLabel: Example Sponsor label
    contentStyles: {}
    itemSpacing: 1
    headingStyles: {}
    linkStyles: {}
```

**Example 3 with background color, caption, tracked link**

```yaml
sections:
  - type: sponsor
    title: Field Notes
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - images:
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: Image description for accessibility
            caption: The studio in the afternoon.
          - link: https://nearfuturelaboratory.com
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: null
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: null
          - link:
              href: https://nearfuturelaboratory.com
              label: Read more
              category: editorial
              intent: read
              role: primary
              interest: design
              interests:
                - design
            src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
            alt: Image description for accessibility
            caption: null
      - image_src: https://example.com/studio.jpg
        image_alt: A drafting table beside an open studio window.
        image_caption: The studio in the afternoon.
        title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        subtitle: Field Notes
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: null
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link: https://nearfuturelaboratory.com
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: null
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: null
        readMoreTxt: Read more →
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: null
        readMoreLink:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        image:
          src: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
          alt: Image description for accessibility
          caption: Image caption
          link:
            href: https://nearfuturelaboratory.com
            label: Read more
            category: editorial
            intent: read
            role: primary
            interest: design
            interests:
              - design
        description: <p>Example Description content.</p>
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        readMoreText: Read more →
        readMoreTxt: Read more →
        readMoreLink: https://nearfuturelaboratory.com
        platformLinks:
          - platform: spotify
            label: Spotify
            url: https://example.com/podcast
            category: podcast
            intent: listen
            interests:
              - audio
    containerStyles:
      backgroundColor: "#ffffff"
    featureLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    sponsorLink:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    featureLabel: Example Feature label
    sponsorLabel: Example Sponsor label
    contentStyles: {}
    itemSpacing: 16px
    headingStyles: {}
    linkStyles: {}
```

**Example 4 with background color**

```yaml
sections:
  - type: sponsor
    containerStyles:
      backgroundColor: null
```

**Example 5**

```yaml
sections:
  - type: sponsor
    title: null
```

**Example 6**

```yaml
sections:
  - type: sponsor
    sponsorLink: https://nearfuturelaboratory.com
```

**Example 7**

```yaml
sections:
  - type: sponsor
    featureLabel: null
```

**Example 8**

```yaml
sections:
  - type: sponsor
    sponsorLabel: null
```

### `visual_dingbat`

Place a centered illustration between sections. Give the image descriptive alt text and add a caption where supported.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"visual_dingbat"` | — |
| `image` | Optional | object | — |
| `image.src` | Required | string | Format `uri`. Pattern `^https?://`. |
| `image.alt` | Required | string | Pattern `\S`. Length 1–unlimited. |
| `image.caption` | Optional | string | Default `""`. |
| `image_src` | Optional | string | Format `uri`. Pattern `^https?://`. |
| `image_alt` | Optional | string | Pattern `\S`. Length 1–unlimited. |
| `image_caption` | Optional | string | Optional caption below the illustration. Default `""`. |
| `containerStyles` | Optional | object or null | `backgroundGradient` requires `backgroundColor`. |
| `containerStyles.backgroundColor` | Optional | string | Length 1–unlimited. |
| `containerStyles.backgroundGradient` | Optional | string | Pattern `^linear-gradient\([^;{}<>]+\)$`. |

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

### footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footer` | Optional | object | — |
| `footer.containerStyles` | Optional | object | — |
| `footer.containerStyles.backgroundColor` | Optional | string or null | — |
| `footer.containerStyles.backgroundGradient` | Optional | string | Optional layered gradient for the footer. Set backgroundColor to a solid fallback for email clients without gradient support. Pattern `^(linear\|radial)-gradient\([^;{}<>"']+\)(,\s*(linear\|radial)-gradient\([^;{}<>"']+\))*$`. |
| `footer.colophon` | Optional | string or null | — |
| `footer.footerCta` | Optional | object | — |
| `footer.footerCta.enabled` | Optional | boolean | — |
| `footer.footerCta.eyebrow` | Optional | string or null | — |
| `footer.footerCta.text` | Optional | string or null | Optional call-to-action copy. Omitted text uses the selected preset from lib/newsletter-core/footer-cta.mjs; the default preset introduces Julian's work across engineering, design, brand, storytelling, strategy, and product. |
| `footer.footerCta.primaryAction` | Optional | object | — |
| `footer.footerCta.primaryAction.url` | Optional | see alternatives / string or null / object | — |
| `footer.footerCta.primaryAction.url.href` | Required | string | — |
| `footer.footerCta.primaryAction.url.label` | Optional | string | — |
| `footer.footerCta.primaryAction.url.category` | Optional | string | — |
| `footer.footerCta.primaryAction.url.intent` | Optional | string | — |
| `footer.footerCta.primaryAction.url.role` | Optional | string | — |
| `footer.footerCta.primaryAction.url.interest` | Optional | string | — |
| `footer.footerCta.primaryAction.url.interests` | Optional | array | — |
| `footer.footerCta.primaryAction.url.interests[]` | Array item | string | — |
| `footer.footerCta.primaryAction.label` | Optional | string or null | — |
| `footer.footerCta.primaryAction.enabled` | Optional | boolean | Whether this footer action is displayed. Default `true`. |
| `footer.footerCta.secondaryAction` | Optional | object | — |
| `footer.footerCta.secondaryAction.url` | Optional | see alternatives / string or null / object | — |
| `footer.footerCta.secondaryAction.url.href` | Required | string | — |
| `footer.footerCta.secondaryAction.url.label` | Optional | string | — |
| `footer.footerCta.secondaryAction.url.category` | Optional | string | — |
| `footer.footerCta.secondaryAction.url.intent` | Optional | string | — |
| `footer.footerCta.secondaryAction.url.role` | Optional | string | — |
| `footer.footerCta.secondaryAction.url.interest` | Optional | string | — |
| `footer.footerCta.secondaryAction.url.interests` | Optional | array | — |
| `footer.footerCta.secondaryAction.url.interests[]` | Array item | string | — |
| `footer.footerCta.secondaryAction.label` | Optional | string or null | — |
| `footer.footerCta.secondaryAction.enabled` | Optional | boolean | Whether this footer action is displayed. Default `true`. |
| `footer.footerCta.variant` | Optional | string or null | — |
| `footer.shareUrl` | Optional | see alternatives / string or null / object | — |
| `footer.shareUrl.href` | Required | string | — |
| `footer.shareUrl.label` | Optional | string | — |
| `footer.shareUrl.category` | Optional | string | — |
| `footer.shareUrl.intent` | Optional | string | — |
| `footer.shareUrl.role` | Optional | string | — |
| `footer.shareUrl.interest` | Optional | string | — |
| `footer.shareUrl.interests` | Optional | array | — |
| `footer.shareUrl.interests[]` | Array item | string | — |
| `footer.linkedInFollow` | Optional | see alternatives / string or null / object | — |
| `footer.linkedInFollow.href` | Required | string | — |
| `footer.linkedInFollow.label` | Optional | string | — |
| `footer.linkedInFollow.category` | Optional | string | — |
| `footer.linkedInFollow.intent` | Optional | string | — |
| `footer.linkedInFollow.role` | Optional | string | — |
| `footer.linkedInFollow.interest` | Optional | string | — |
| `footer.linkedInFollow.interests` | Optional | array | — |
| `footer.linkedInFollow.interests[]` | Array item | string | — |
| `footer.emailShare` | Optional | see alternatives / string or null / object | — |
| `footer.emailShare.href` | Required | string | — |
| `footer.emailShare.label` | Optional | string | — |
| `footer.emailShare.category` | Optional | string | — |
| `footer.emailShare.intent` | Optional | string | — |
| `footer.emailShare.role` | Optional | string | — |
| `footer.emailShare.interest` | Optional | string | — |
| `footer.emailShare.interests` | Optional | array | — |
| `footer.emailShare.interests[]` | Array item | string | — |
| `footer.newsletterSubscribeLink` | Optional | see alternatives / string or null / object | — |
| `footer.newsletterSubscribeLink.href` | Required | string | — |
| `footer.newsletterSubscribeLink.label` | Optional | string | — |
| `footer.newsletterSubscribeLink.category` | Optional | string | — |
| `footer.newsletterSubscribeLink.intent` | Optional | string | — |
| `footer.newsletterSubscribeLink.role` | Optional | string | — |
| `footer.newsletterSubscribeLink.interest` | Optional | string | — |
| `footer.newsletterSubscribeLink.interests` | Optional | array | — |
| `footer.newsletterSubscribeLink.interests[]` | Array item | string | — |
| `footer.aboutUrl` | Optional | see alternatives / string or null / object | — |
| `footer.aboutUrl.href` | Required | string | — |
| `footer.aboutUrl.label` | Optional | string | — |
| `footer.aboutUrl.category` | Optional | string | — |
| `footer.aboutUrl.intent` | Optional | string | — |
| `footer.aboutUrl.role` | Optional | string | — |
| `footer.aboutUrl.interest` | Optional | string | — |
| `footer.aboutUrl.interests` | Optional | array | — |
| `footer.aboutUrl.interests[]` | Array item | string | — |
| `footer.aboutLabel` | Optional | string or null | — |
| `footer.logo` | Optional | string or null | Footer brand artwork. Shared dark-mode flattening displays it in white; its source and light-mode appearance are preserved. |
| `footer.logoLink` | Optional | see alternatives / string or null / object | — |
| `footer.logoLink.href` | Required | string | — |
| `footer.logoLink.label` | Optional | string | — |
| `footer.logoLink.category` | Optional | string | — |
| `footer.logoLink.intent` | Optional | string | — |
| `footer.logoLink.role` | Optional | string | — |
| `footer.logoLink.interest` | Optional | string | — |
| `footer.logoLink.interests` | Optional | array | — |
| `footer.logoLink.interests[]` | Array item | string | — |
| `footer.socialLinks` | Optional | object | — |
| `footer.socialLinks.github` | Optional | array | — |
| `footer.socialLinks.github[]` | Array item | object | — |
| `footer.socialLinks.github[].url` | Optional | see alternatives / string or null / object | — |
| `footer.socialLinks.github[].url.href` | Required | string | — |
| `footer.socialLinks.github[].url.label` | Optional | string | — |
| `footer.socialLinks.github[].url.category` | Optional | string | — |
| `footer.socialLinks.github[].url.intent` | Optional | string | — |
| `footer.socialLinks.github[].url.role` | Optional | string | — |
| `footer.socialLinks.github[].url.interest` | Optional | string | — |
| `footer.socialLinks.github[].url.interests` | Optional | array | — |
| `footer.socialLinks.github[].url.interests[]` | Array item | string | — |
| `footer.socialLinks.github[].title` | Optional | string or null | — |
| `footer.socialLinks.applepodcasts` | Optional | array | — |
| `footer.socialLinks.applepodcasts[]` | Array item | object | — |
| `footer.socialLinks.applepodcasts[].url` | Optional | see alternatives / string or null / object | — |
| `footer.socialLinks.applepodcasts[].url.href` | Required | string | — |
| `footer.socialLinks.applepodcasts[].url.label` | Optional | string | — |
| `footer.socialLinks.applepodcasts[].url.category` | Optional | string | — |
| `footer.socialLinks.applepodcasts[].url.intent` | Optional | string | — |
| `footer.socialLinks.applepodcasts[].url.role` | Optional | string | — |
| `footer.socialLinks.applepodcasts[].url.interest` | Optional | string | — |
| `footer.socialLinks.applepodcasts[].url.interests` | Optional | array | — |
| `footer.socialLinks.applepodcasts[].url.interests[]` | Array item | string | — |
| `footer.socialLinks.applepodcasts[].title` | Optional | string or null | — |
| `footer.socialLinks.spotify` | Optional | array | — |
| `footer.socialLinks.spotify[]` | Array item | object | — |
| `footer.socialLinks.spotify[].url` | Optional | see alternatives / string or null / object | — |
| `footer.socialLinks.spotify[].url.href` | Required | string | — |
| `footer.socialLinks.spotify[].url.label` | Optional | string | — |
| `footer.socialLinks.spotify[].url.category` | Optional | string | — |
| `footer.socialLinks.spotify[].url.intent` | Optional | string | — |
| `footer.socialLinks.spotify[].url.role` | Optional | string | — |
| `footer.socialLinks.spotify[].url.interest` | Optional | string | — |
| `footer.socialLinks.spotify[].url.interests` | Optional | array | — |
| `footer.socialLinks.spotify[].url.interests[]` | Array item | string | — |
| `footer.socialLinks.spotify[].title` | Optional | string or null | — |
| `footer.socialLinks.instagram` | Optional | array | — |
| `footer.socialLinks.instagram[]` | Array item | object | — |
| `footer.socialLinks.instagram[].url` | Optional | see alternatives / string or null / object | — |
| `footer.socialLinks.instagram[].url.href` | Required | string | — |
| `footer.socialLinks.instagram[].url.label` | Optional | string | — |
| `footer.socialLinks.instagram[].url.category` | Optional | string | — |
| `footer.socialLinks.instagram[].url.intent` | Optional | string | — |
| `footer.socialLinks.instagram[].url.role` | Optional | string | — |
| `footer.socialLinks.instagram[].url.interest` | Optional | string | — |
| `footer.socialLinks.instagram[].url.interests` | Optional | array | — |
| `footer.socialLinks.instagram[].url.interests[]` | Array item | string | — |
| `footer.socialLinks.instagram[].title` | Optional | string or null | — |
| `footer.socialLinks.linkedin` | Optional | array | — |
| `footer.socialLinks.linkedin[]` | Array item | object | — |
| `footer.socialLinks.linkedin[].url` | Optional | see alternatives / string or null / object | — |
| `footer.socialLinks.linkedin[].url.href` | Required | string | — |
| `footer.socialLinks.linkedin[].url.label` | Optional | string | — |
| `footer.socialLinks.linkedin[].url.category` | Optional | string | — |
| `footer.socialLinks.linkedin[].url.intent` | Optional | string | — |
| `footer.socialLinks.linkedin[].url.role` | Optional | string | — |
| `footer.socialLinks.linkedin[].url.interest` | Optional | string | — |
| `footer.socialLinks.linkedin[].url.interests` | Optional | array | — |
| `footer.socialLinks.linkedin[].url.interests[]` | Array item | string | — |
| `footer.socialLinks.linkedin[].title` | Optional | string or null | — |
| `footer.socialLinks.youtube` | Optional | array | — |
| `footer.socialLinks.youtube[]` | Array item | object | — |
| `footer.socialLinks.youtube[].url` | Optional | see alternatives / string or null / object | — |
| `footer.socialLinks.youtube[].url.href` | Required | string | — |
| `footer.socialLinks.youtube[].url.label` | Optional | string | — |
| `footer.socialLinks.youtube[].url.category` | Optional | string | — |
| `footer.socialLinks.youtube[].url.intent` | Optional | string | — |
| `footer.socialLinks.youtube[].url.role` | Optional | string | — |
| `footer.socialLinks.youtube[].url.interest` | Optional | string | — |
| `footer.socialLinks.youtube[].url.interests` | Optional | array | — |
| `footer.socialLinks.youtube[].url.interests[]` | Array item | string | — |
| `footer.socialLinks.youtube[].title` | Optional | string or null | — |
| `footer.socialLinks.discord` | Optional | array | — |
| `footer.socialLinks.discord[]` | Array item | object | — |
| `footer.socialLinks.discord[].url` | Optional | see alternatives / string or null / object | — |
| `footer.socialLinks.discord[].url.href` | Required | string | — |
| `footer.socialLinks.discord[].url.label` | Optional | string | — |
| `footer.socialLinks.discord[].url.category` | Optional | string | — |
| `footer.socialLinks.discord[].url.intent` | Optional | string | — |
| `footer.socialLinks.discord[].url.role` | Optional | string | — |
| `footer.socialLinks.discord[].url.interest` | Optional | string | — |
| `footer.socialLinks.discord[].url.interests` | Optional | array | — |
| `footer.socialLinks.discord[].url.interests[]` | Array item | string | — |
| `footer.socialLinks.discord[].title` | Optional | string or null | — |
| `footer.socialLinks.patreon` | Optional | array | — |
| `footer.socialLinks.patreon[]` | Array item | object | — |
| `footer.socialLinks.patreon[].url` | Optional | see alternatives / string or null / object | — |
| `footer.socialLinks.patreon[].url.href` | Required | string | — |
| `footer.socialLinks.patreon[].url.label` | Optional | string | — |
| `footer.socialLinks.patreon[].url.category` | Optional | string | — |
| `footer.socialLinks.patreon[].url.intent` | Optional | string | — |
| `footer.socialLinks.patreon[].url.role` | Optional | string | — |
| `footer.socialLinks.patreon[].url.interest` | Optional | string | — |
| `footer.socialLinks.patreon[].url.interests` | Optional | array | — |
| `footer.socialLinks.patreon[].url.interests[]` | Array item | string | — |
| `footer.socialLinks.patreon[].title` | Optional | string or null | — |
| `footer.socialLinks.substack` | Optional | array | — |
| `footer.socialLinks.substack[]` | Array item | object | — |
| `footer.socialLinks.substack[].url` | Optional | see alternatives / string or null / object | — |
| `footer.socialLinks.substack[].url.href` | Required | string | — |
| `footer.socialLinks.substack[].url.label` | Optional | string | — |
| `footer.socialLinks.substack[].url.category` | Optional | string | — |
| `footer.socialLinks.substack[].url.intent` | Optional | string | — |
| `footer.socialLinks.substack[].url.role` | Optional | string | — |
| `footer.socialLinks.substack[].url.interest` | Optional | string | — |
| `footer.socialLinks.substack[].url.interests` | Optional | array | — |
| `footer.socialLinks.substack[].url.interests[]` | Array item | string | — |
| `footer.socialLinks.substack[].title` | Optional | string or null | — |
| `footer.gratitude` | Optional | string or null | — |
| `footer.gratitudeHtml` | Optional | string or null | — |
| `footer.unsubscribeLink` | Optional | see alternatives / string or null / object | Default `"[unsubscribe]"`. |
| `footer.unsubscribeLink.href` | Required | string | — |
| `footer.unsubscribeLink.label` | Optional | string | — |
| `footer.unsubscribeLink.category` | Optional | string | — |
| `footer.unsubscribeLink.intent` | Optional | string | — |
| `footer.unsubscribeLink.role` | Optional | string | — |
| `footer.unsubscribeLink.interest` | Optional | string | — |
| `footer.unsubscribeLink.interests` | Optional | array | — |
| `footer.unsubscribeLink.interests[]` | Array item | string | — |
| `footer.archiveUrl` | Optional | see alternatives / string or null / object | — |
| `footer.archiveUrl.href` | Required | string | — |
| `footer.archiveUrl.label` | Optional | string | — |
| `footer.archiveUrl.category` | Optional | string | — |
| `footer.archiveUrl.intent` | Optional | string | — |
| `footer.archiveUrl.role` | Optional | string | — |
| `footer.archiveUrl.interest` | Optional | string | — |
| `footer.archiveUrl.interests` | Optional | array | — |
| `footer.archiveUrl.interests[]` | Array item | string | — |
| `footer.archiveLabel` | Optional | string or null | — |
| `footer.address` | Optional | string or null | — |
| `footer.workCtaLabel` | Optional | string or null | — |
| `footer.workCtaUrl` | Optional | see alternatives / string or null / object | — |
| `footer.workCtaUrl.href` | Required | string | — |
| `footer.workCtaUrl.label` | Optional | string | — |
| `footer.workCtaUrl.category` | Optional | string | — |
| `footer.workCtaUrl.intent` | Optional | string | — |
| `footer.workCtaUrl.role` | Optional | string | — |
| `footer.workCtaUrl.interest` | Optional | string | — |
| `footer.workCtaUrl.interests` | Optional | array | — |
| `footer.workCtaUrl.interests[]` | Array item | string | — |

**Example 1 with gradient, background color, second action**

```yaml
footer:
  containerStyles:
    backgroundColor: "#ffffff"
    backgroundGradient: "linear-gradient(135deg, #edf6ff 0%, #fff3fb 100%)"
  colophon: Example Colophon
  footerCta:
    enabled: false
    eyebrow: Example Eyebrow
    text: Example Text
    primaryAction:
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      enabled: true
    secondaryAction:
      url:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
      enabled: true
    variant: Example Variant
  shareUrl:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  linkedInFollow:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  emailShare:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  newsletterSubscribeLink: https://nearfuturelaboratory.com/newsletter/
  aboutUrl: https://julianbleecker.com/
  aboutLabel: Example About label
  logo: https://fpoimg.com/200x50?text=Logo&bg_color=e6e6e6&text_color=4FAAAA
  logoLink: https://nearfuturelaboratory.com
  socialLinks:
    github:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    applepodcasts:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    spotify:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    instagram:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    linkedin:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    youtube:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    discord:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    patreon:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    substack:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
  gratitude: Example Gratitude
  gratitudeHtml: <p>Example Gratitude content.</p>
  unsubscribeLink: "[unsubscribe]"
  archiveUrl: https://nearfuturelaboratory.com/newsletters
  archiveLabel: Example Archive label
  address: © 2025 Your Company<br>City, State<br>Country
  workCtaLabel: Read more
  workCtaUrl:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
```

**Example 2 with gradient, background color, second action**

```yaml
footer:
  containerStyles:
    backgroundColor: "#ffffff"
    backgroundGradient: "linear-gradient(135deg, #edf6ff 0%, #fff3fb 100%)"
  colophon: Example Colophon
  footerCta:
    enabled: false
    eyebrow: Example Eyebrow
    text: Example Text
    primaryAction:
      url:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
      enabled: true
    secondaryAction:
      url:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
      enabled: true
    variant: Example Variant
  shareUrl:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  linkedInFollow:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  emailShare:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  newsletterSubscribeLink: https://nearfuturelaboratory.com/newsletter/
  aboutUrl: https://julianbleecker.com/
  aboutLabel: Example About label
  logo: https://fpoimg.com/200x50?text=Logo&bg_color=e6e6e6&text_color=4FAAAA
  logoLink: https://nearfuturelaboratory.com
  socialLinks:
    github:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    applepodcasts:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    spotify:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    instagram:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    linkedin:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    youtube:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    discord:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    patreon:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
    substack:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
  gratitude: Example Gratitude
  gratitudeHtml: <p>Example Gratitude content.</p>
  unsubscribeLink: "[unsubscribe]"
  archiveUrl: https://nearfuturelaboratory.com/newsletters
  archiveLabel: Example Archive label
  address: © 2025 Your Company<br>City, State<br>Country
  workCtaLabel: Read more
  workCtaUrl:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
```

**Example 3 with gradient, background color, second action**

```yaml
footer:
  containerStyles:
    backgroundColor: "#ffffff"
    backgroundGradient: "linear-gradient(135deg, #edf6ff 0%, #fff3fb 100%)"
  colophon: Example Colophon
  footerCta:
    enabled: false
    eyebrow: Example Eyebrow
    text: Example Text
    primaryAction:
      url:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
      enabled: true
    secondaryAction:
      url:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      label: Read the field notes
      enabled: true
    variant: Example Variant
  shareUrl:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  linkedInFollow:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  emailShare:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  newsletterSubscribeLink:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  aboutUrl:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  aboutLabel: Example About label
  logo: https://fpoimg.com/200x50?text=Logo&bg_color=e6e6e6&text_color=4FAAAA
  logoLink:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  socialLinks:
    github:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
      - url: https://nearfuturelaboratory.com
        title: Field Notes
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: null
    applepodcasts:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
      - url: https://nearfuturelaboratory.com
        title: Field Notes
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: null
    spotify:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
      - url: https://nearfuturelaboratory.com
        title: Field Notes
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: null
    instagram:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
      - url: https://nearfuturelaboratory.com
        title: Field Notes
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: null
    linkedin:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
      - url: https://nearfuturelaboratory.com
        title: Field Notes
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: null
    youtube:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
      - url: https://nearfuturelaboratory.com
        title: Field Notes
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: null
    discord:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
      - url: https://nearfuturelaboratory.com
        title: Field Notes
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: null
    patreon:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
      - url: https://nearfuturelaboratory.com
        title: Field Notes
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: null
    substack:
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: Field Notes
      - url: https://nearfuturelaboratory.com
        title: Field Notes
      - url:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        title: null
  gratitude: Example Gratitude
  gratitudeHtml: <p>Example Gratitude content.</p>
  unsubscribeLink:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  archiveUrl:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  archiveLabel: null
  address: © 2025 Your Company<br>City, State<br>Country
  workCtaLabel: Read more
  workCtaUrl:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
```

**Example 4 with background color**

```yaml
footer:
  containerStyles:
    backgroundColor: null
```

**Example 5**

```yaml
footer:
  colophon: null
```

**Example 6**

```yaml
footer:
  footerCta:
    enabled: true
```

**Example 7**

```yaml
footer:
  footerCta:
    eyebrow: null
```

**Example 8**

```yaml
footer:
  footerCta:
    text: null
```

**Example 9**

```yaml
footer:
  footerCta:
    primaryAction:
      label: null
```

**Example 10**

```yaml
footer:
  footerCta:
    primaryAction:
      enabled: false
```

**Example 11**

```yaml
footer:
  footerCta:
    secondaryAction:
      url: https://nearfuturelaboratory.com
```

**Example 12 with second action**

```yaml
footer:
  footerCta:
    secondaryAction:
      label: null
```

**Example 13**

```yaml
footer:
  footerCta:
    secondaryAction:
      enabled: false
```

**Example 14**

```yaml
footer:
  footerCta:
    variant: null
```

**Example 15**

```yaml
footer:
  shareUrl: https://nearfuturelaboratory.com
```

**Example 16**

```yaml
footer:
  linkedInFollow: https://nearfuturelaboratory.com
```

**Example 17**

```yaml
footer:
  emailShare: https://nearfuturelaboratory.com
```

**Example 18**

```yaml
footer:
  aboutLabel: null
```

**Example 19**

```yaml
footer:
  logo: null
```

**Example 20**

```yaml
footer:
  gratitude: null
```

**Example 21**

```yaml
footer:
  gratitudeHtml: null
```

**Example 22**

```yaml
footer:
  address: null
```

**Example 23**

```yaml
footer:
  workCtaLabel: null
```

**Example 24**

```yaml
footer:
  workCtaUrl: https://nearfuturelaboratory.com
```

### darkModePolicy

Configure darkmodepolicy in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `darkModePolicy` | Optional | object | Controls the shared dark palette. Omitted or true enables flattening; false preserves authored colors. The CLI --no-dark-mode-flatten flag always disables it. Enabled flattening switches painted HTML surfaces with their text, including intro panels, quotations, badges and authored wrappers. Authored gradients become solid dark surfaces; photographic background images remain unchanged. Inline text, WebKit text fill and background-color priorities are released. Canonical builds reject resolved dark text contrast below 4.5:1 and report image-backed text requiring visual review. Footer brand artwork and social icons display in white; editorial image assets and light-mode values remain intact. |
| `darkModePolicy.flatten` | Optional | boolean | Enable the renderer dark palette. False omits its dark CSS; email clients may still apply their own color conversion. Default `true`. |

**Example 1**

```yaml
darkModePolicy:
  flatten: true
```

**Example 2**

```yaml
darkModePolicy:
  flatten: false
```

**Example 3**

```yaml
{}
```

### header

Configure header in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `header` | Optional | object | — |
| `header.adId` | Optional | string or null | Editorial ad catalog ID for a full-width header advertisement. Overrides the ordinary featured image, quote, and artist layout. Default `null`. Length 1–unlimited. |
| `header.ad` | Build-supplied | object | Generated header ad data, pruned from source before validation and hydrated from adId. The optional inventory endorsement appears above the image. |
| `header.ad.adId` | Compatibility | string | — |
| `header.ad.image` | Compatibility | string | — |
| `header.ad.imageAlt` | Compatibility | string | — |
| `header.ad.endorsement` | Compatibility | object | Render-only endorsement from the Editorial inventory. |
| `header.ad.link` | Compatibility | see alternatives / string or null / object | — |
| `header.ad.link.href` | Compatibility | string | — |
| `header.ad.link.label` | Compatibility | string | — |
| `header.ad.link.category` | Compatibility | string | — |
| `header.ad.link.intent` | Compatibility | string | — |
| `header.ad.link.role` | Compatibility | string | — |
| `header.ad.link.interest` | Compatibility | string | — |
| `header.ad.link.interests` | Compatibility | array | — |
| `header.ad.link.interests[]` | Compatibility | string | — |
| `header.containerStyles` | Optional | object | — |
| `header.containerStyles.backgroundColor` | Optional | string or null | — |
| `header.featuredImage` | Optional | string or null | — |
| `header.quote` | Optional | string or null | — |
| `header.author` | Optional | string or null | — |
| `header.contentStyles` | Build-supplied | object | Generated header styles; source values are pruned before rendering. |
| `header.contentStyles.fontFamily` | Compatibility | string or null | — |
| `header.contentStyles.authorFontSize` | Compatibility | string or null | — |
| `header.contentStyles.lineHeight` | Compatibility | string or null | — |
| `header.contentStyles.fontWeight` | Compatibility | string or null | — |
| `header.contentStyles.color` | Compatibility | string or null | — |
| `header.contentStyles.authorFontWeight` | Compatibility | string or null | — |
| `header.contentStyles.artistFontSize` | Compatibility | string or null | — |
| `header.contentStyles.anchorColor` | Compatibility | string or null | — |
| `header.contentStyles.quoteImageGap` | Compatibility | string or null | — |
| `header.contentStyles.fontSize` | Compatibility | string or null | — |
| `header.featuredArtist` | Optional | object | — |
| `header.featuredArtist.link` | Optional | see alternatives / string or null / object | — |
| `header.featuredArtist.link.href` | Required | string | — |
| `header.featuredArtist.link.label` | Optional | string | — |
| `header.featuredArtist.link.category` | Optional | string | — |
| `header.featuredArtist.link.intent` | Optional | string | — |
| `header.featuredArtist.link.role` | Optional | string | — |
| `header.featuredArtist.link.interest` | Optional | string | — |
| `header.featuredArtist.link.interests` | Optional | array | — |
| `header.featuredArtist.link.interests[]` | Array item | string | — |
| `header.featuredArtist.label` | Optional | string or null | — |
| `header.featuredArtist.category` | Optional | string or null | — |
| `header.featuredArtist.interest` | Optional | string or null | — |
| `header.featuredArtist.intent` | Optional | string or null | — |
| `header.featuredArtist.name` | Optional | string or null | — |
| `header.caption` | Optional | string or null | — |
| `header.logoTop` | Optional | string or null | Default `"https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/80a173f3-1366-4052-5889-5dbcf8f25200/w=200?format=webp"`. |
| `header.logoLink` | Optional | see alternatives / string or null / object | Default `"https://nearfuturelaboratory.com"`. |
| `header.logoLink.href` | Required | string | — |
| `header.logoLink.label` | Optional | string | — |
| `header.logoLink.category` | Optional | string | — |
| `header.logoLink.intent` | Optional | string | — |
| `header.logoLink.role` | Optional | string | — |
| `header.logoLink.interest` | Optional | string | — |
| `header.logoLink.interests` | Optional | array | — |
| `header.logoLink.interests[]` | Array item | string | — |
| `header.logoBottom` | Optional | string or null | Default `"https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/5240f451-4c17-47c9-6c5a-50e50d22c500/w=200?format=webp"`. |

**Example 1 with background color, caption**

```yaml
header:
  adId: null
  containerStyles:
    backgroundColor: "#ffffff"
  featuredImage: https://fpoimg.com/800x600?text=Featured%20image&bg_color=e6e6e6&text_color=4FAAAA
  quote: An inspiring quote or thought-provoking statement
  author: Author Name
  featuredArtist:
    link: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    interest: Example Interest
    intent: Example Intent
    name: Example Name
  caption: The studio in the afternoon.
  logoTop: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/80a173f3-1366-4052-5889-5dbcf8f25200/w=200?format=webp
  logoLink: https://nearfuturelaboratory.com
  logoBottom: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/5240f451-4c17-47c9-6c5a-50e50d22c500/w=200?format=webp
```

**Example 2 with background color, caption, tracked link**

```yaml
header:
  adId: null
  containerStyles:
    backgroundColor: "#ffffff"
  featuredImage: https://fpoimg.com/800x600?text=Featured%20image&bg_color=e6e6e6&text_color=4FAAAA
  quote: An inspiring quote or thought-provoking statement
  author: Author Name
  featuredArtist:
    link:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    label: Read the field notes
    category: Example Category
    interest: Example Interest
    intent: Example Intent
    name: Example Name
  caption: The studio in the afternoon.
  logoTop: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/80a173f3-1366-4052-5889-5dbcf8f25200/w=200?format=webp
  logoLink: https://nearfuturelaboratory.com
  logoBottom: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/5240f451-4c17-47c9-6c5a-50e50d22c500/w=200?format=webp
```

**Example 3 with background color, caption, tracked link**

```yaml
header:
  adId: null
  containerStyles:
    backgroundColor: "#ffffff"
  featuredImage: https://fpoimg.com/800x600?text=Featured%20image&bg_color=e6e6e6&text_color=4FAAAA
  quote: An inspiring quote or thought-provoking statement
  author: Author Name
  featuredArtist:
    link:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    label: Read the field notes
    category: Example Category
    interest: Example Interest
    intent: Example Intent
    name: Example Name
  caption: The studio in the afternoon.
  logoTop: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/80a173f3-1366-4052-5889-5dbcf8f25200/w=200?format=webp
  logoLink:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  logoBottom: null
```

**Example 4**

```yaml
header:
  adId: the-manual-pb-interstitial-01
```

**Example 5 with background color**

```yaml
header:
  containerStyles:
    backgroundColor: null
```

**Example 6**

```yaml
header:
  featuredImage: null
```

**Example 7**

```yaml
header:
  quote: null
```

**Example 8**

```yaml
header:
  author: null
```

**Example 9**

```yaml
header:
  featuredArtist:
    label: null
```

**Example 10**

```yaml
header:
  featuredArtist:
    category: null
```

**Example 11**

```yaml
header:
  featuredArtist:
    interest: null
```

**Example 12**

```yaml
header:
  featuredArtist:
    intent: null
```

**Example 13**

```yaml
header:
  featuredArtist:
    name: null
```

**Example 14 with caption**

```yaml
header:
  caption: null
```

**Example 15**

```yaml
header:
  logoTop: null
```

### intro

Configure intro in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `intro` | Optional | object | `image_alt` requires `image_src`. `image_caption` requires `image_src`. |
| `intro.image_src` | Optional | string | Hosted image URL as an alternative to image.src. Length 1–unlimited. |
| `intro.image_alt` | Optional | string | Accessibility text for image_src. |
| `intro.image_caption` | Optional | string | Optional visible caption for image_src. |
| `intro.quote` | Optional | string or null | — |
| `intro.title` | Optional | string or null | — |
| `intro.viewOnlineLink` | Optional | see alternatives / string / object | Authored view-online URL or tracked link is preserved. For a managed Adjacency artifact, use its exact active publishedUrl from the publication registry and validate the complete destination live before building. Never infer an artifact destination from a content file path, source ref, slug, or route pattern. Public newsletter issue links retain their issue-id publication contract. |
| `intro.viewOnlineLink.href` | Optional | see alternatives / string or null / object | — |
| `intro.viewOnlineLink.href.href` | Required | string | — |
| `intro.viewOnlineLink.href.label` | Optional | string | — |
| `intro.viewOnlineLink.href.category` | Optional | string | — |
| `intro.viewOnlineLink.href.intent` | Optional | string | — |
| `intro.viewOnlineLink.href.role` | Optional | string | — |
| `intro.viewOnlineLink.href.interest` | Optional | string | — |
| `intro.viewOnlineLink.href.interests` | Optional | array | — |
| `intro.viewOnlineLink.href.interests[]` | Array item | string | — |
| `intro.viewOnlineLink.label` | Optional | string or null | — |
| `intro.viewOnlineLink.category` | Optional | string or null | — |
| `intro.viewOnlineLink.intent` | Optional | string or null | — |
| `intro.images` | Optional | array | — |
| `intro.images[]` | Array item | object | — |
| `intro.images[].src` | Optional | string or null | — |
| `intro.images[].link` | Optional | see alternatives / string or null / object | — |
| `intro.images[].link.href` | Required | string | — |
| `intro.images[].link.label` | Optional | string | — |
| `intro.images[].link.category` | Optional | string | — |
| `intro.images[].link.intent` | Optional | string | — |
| `intro.images[].link.role` | Optional | string | — |
| `intro.images[].link.interest` | Optional | string | — |
| `intro.images[].link.interests` | Optional | array | — |
| `intro.images[].link.interests[]` | Array item | string | — |
| `intro.images[].alt` | Optional | string or null | — |
| `intro.images[].caption` | Optional | string or null | — |
| `intro.imageLink` | Optional | see alternatives / string or null / object | — |
| `intro.imageLink.href` | Required | string | — |
| `intro.imageLink.label` | Optional | string | — |
| `intro.imageLink.category` | Optional | string | — |
| `intro.imageLink.intent` | Optional | string | — |
| `intro.imageLink.role` | Optional | string | — |
| `intro.imageLink.interest` | Optional | string | — |
| `intro.imageLink.interests` | Optional | array | — |
| `intro.imageLink.interests[]` | Array item | string | — |
| `intro.imageAlt` | Optional | string or null | — |
| `intro.image` | Optional | object | — |
| `intro.image.src` | Optional | string or null | — |
| `intro.image.link` | Optional | see alternatives / string or null / object | — |
| `intro.image.link.href` | Required | string | — |
| `intro.image.link.label` | Optional | string | — |
| `intro.image.link.category` | Optional | string | — |
| `intro.image.link.intent` | Optional | string | — |
| `intro.image.link.role` | Optional | string | — |
| `intro.image.link.interest` | Optional | string | — |
| `intro.image.link.interests` | Optional | array | — |
| `intro.image.link.interests[]` | Array item | string | — |
| `intro.image.alt` | Optional | string or null | — |
| `intro.image.caption` | Optional | string or null | — |
| `intro.aside` | Optional | object or string or null | Aside HTML, or an object with content, contentStyles, and containerStyles. |
| `intro.aside.contentStyles` | Optional | object | — |
| `intro.aside.contentStyles.fontFamily` | Optional | string or null | — |
| `intro.aside.contentStyles.fontSize` | Optional | string or null | — |
| `intro.aside.contentStyles.lineHeight` | Optional | string or null | — |
| `intro.aside.contentStyles.fontWeight` | Optional | string or null | — |
| `intro.aside.contentStyles.fontStyle` | Optional | string or null | — |
| `intro.aside.contentStyles.color` | Optional | string or null | — |
| `intro.aside.contentStyles.textAlign` | Optional | string or null | — |
| `intro.aside.containerStyles` | Optional | object | — |
| `intro.aside.containerStyles.backgroundColor` | Optional | string or null | — |
| `intro.aside.containerStyles.borderLeftWidth` | Optional | string or null | — |
| `intro.aside.containerStyles.borderLeftStyle` | Optional | string or null | — |
| `intro.aside.containerStyles.borderLeftColor` | Optional | string or null | — |
| `intro.aside.containerStyles.padding` | Optional | string or null | — |
| `intro.aside.containerStyles.borderRadius` | Optional | string or null | — |
| `intro.aside.content` | Optional | string or null | — |
| `intro.content` | Optional | string or null | — |
| `intro.contentStyles` | Optional | object | — |
| `intro.contentStyles.fontFamily` | Optional | string or null | — |
| `intro.contentStyles.fontSize` | Optional | string or null | — |
| `intro.contentStyles.lineHeight` | Optional | string or null | — |
| `intro.contentStyles.fontWeight` | Optional | string or null | — |
| `intro.contentStyles.color` | Optional | string or null | — |
| `intro.contentStyles.textAlign` | Optional | string or null | — |
| `intro.containerStyles` | Optional | object | — |
| `intro.containerStyles.backgroundColor` | Optional | string or null | — |
| `intro.containerStyles.padding` | Optional | string or null | — |
| `intro.containerStyles.borderRadius` | Optional | string or null | — |

**Example 1 with background color, caption, typography**

```yaml
intro:
  image_src: https://example.com/studio.jpg
  image_alt: A drafting table beside an open studio window.
  image_caption: The studio in the afternoon.
  quote: An inspiring quote or thought-provoking statement
  title: Field Notes
  viewOnlineLink:
    href:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    label: Read the field notes
    category: Example Category
    intent: Example Intent
  imageLink:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  imageAlt: Image description for accessibility
  aside:
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      fontWeight: "400"
      fontStyle: normal
      color: "#111111"
      textAlign: left
    containerStyles:
      backgroundColor: "#ffffff"
      borderLeftWidth: 1px
      borderLeftStyle: solid
      borderLeftColor: "#d1d5db"
      padding: 16px
      borderRadius: 8px
    content: <p>Example Content content.</p>
  content: <p>Example Content content.</p>
  contentStyles:
    fontFamily: Arial, Helvetica, sans-serif
    fontSize: 16px
    lineHeight: "1.5"
    fontWeight: "400"
    color: "#111111"
    textAlign: left
  containerStyles:
    backgroundColor: "#ffffff"
    padding: 16px
    borderRadius: 8px
```

**Example 2 with background color, caption, tracked link**

```yaml
intro:
  quote: An inspiring quote or thought-provoking statement
  title: Field Notes
  viewOnlineLink:
    href:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    label: Read the field notes
    category: Example Category
    intent: Example Intent
  images:
    - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      link:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      alt: Image description for accessibility
      caption: The studio in the afternoon.
  imageLink:
    href: https://nearfuturelaboratory.com
    label: Read more
    category: editorial
    intent: read
    role: primary
    interest: design
    interests:
      - design
  imageAlt: Image description for accessibility
  image:
    src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
    link:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    alt: Image description for accessibility
    caption: The studio in the afternoon.
  aside:
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      fontWeight: "400"
      fontStyle: normal
      color: "#111111"
      textAlign: left
    containerStyles:
      backgroundColor: "#ffffff"
      borderLeftWidth: 1px
      borderLeftStyle: solid
      borderLeftColor: "#d1d5db"
      padding: 16px
      borderRadius: 8px
    content: <p>Example Content content.</p>
  content: <p>Example Content content.</p>
  contentStyles:
    fontFamily: Arial, Helvetica, sans-serif
    fontSize: 16px
    lineHeight: "1.5"
    fontWeight: "400"
    color: "#111111"
    textAlign: left
  containerStyles:
    backgroundColor: "#ffffff"
    padding: 16px
    borderRadius: 8px
```

**Example 3 with background color, caption, tracked link**

```yaml
intro:
  quote: An inspiring quote or thought-provoking statement
  title: Field Notes
  viewOnlineLink:
    href:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    label: Read the field notes
    category: Example Category
    intent: Example Intent
  images:
    - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      link:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      alt: Image description for accessibility
      caption: The studio in the afternoon.
    - src: null
      link:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      alt: Image description for accessibility
      caption: The studio in the afternoon.
    - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      link: https://nearfuturelaboratory.com
      alt: Image description for accessibility
      caption: The studio in the afternoon.
    - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      link:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      alt: null
      caption: The studio in the afternoon.
    - src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
      link:
        href: https://nearfuturelaboratory.com
        label: Read more
        category: editorial
        intent: read
        role: primary
        interest: design
        interests:
          - design
      alt: Image description for accessibility
      caption: null
  imageLink: https://nearfuturelaboratory.com
  imageAlt: Image description for accessibility
  image:
    src: https://fpoimg.com/800x600?text=Src&bg_color=e6e6e6&text_color=4FAAAA
    link:
      href: https://nearfuturelaboratory.com
      label: Read more
      category: editorial
      intent: read
      role: primary
      interest: design
      interests:
        - design
    alt: Image description for accessibility
    caption: The studio in the afternoon.
  aside:
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      fontWeight: "400"
      fontStyle: normal
      color: "#111111"
      textAlign: left
    containerStyles:
      backgroundColor: "#ffffff"
      borderLeftWidth: 1px
      borderLeftStyle: solid
      borderLeftColor: "#d1d5db"
      padding: 16px
      borderRadius: 8px
    content: <p>Example Content content.</p>
  content: <p>Example Content content.</p>
  contentStyles:
    fontFamily: Arial, Helvetica, sans-serif
    fontSize: 16px
    lineHeight: "1.5"
    fontWeight: "400"
    color: "#111111"
    textAlign: left
  containerStyles:
    backgroundColor: "#ffffff"
    padding: 16px
    borderRadius: 8px
```

**Example 4**

```yaml
intro:
  quote: null
```

**Example 5**

```yaml
intro:
  title: null
```

**Example 6**

```yaml
intro:
  viewOnlineLink:
    href: https://nearfuturelaboratory.com
```

**Example 7**

```yaml
intro:
  viewOnlineLink:
    label: null
```

**Example 8**

```yaml
intro:
  viewOnlineLink:
    category: null
```

**Example 9**

```yaml
intro:
  viewOnlineLink:
    intent: null
```

**Example 10**

```yaml
intro:
  imageAlt: null
```

**Example 11**

```yaml
intro:
  image:
    src: null
```

**Example 12**

```yaml
intro:
  image:
    link: https://nearfuturelaboratory.com
```

**Example 13**

```yaml
intro:
  image:
    alt: null
```

**Example 14 with caption**

```yaml
intro:
  image:
    caption: null
```

**Example 15 with typography**

```yaml
intro:
  aside:
    contentStyles:
      fontFamily: null
```

**Example 16 with typography**

```yaml
intro:
  aside:
    contentStyles:
      fontSize: null
```

**Example 17**

```yaml
intro:
  aside:
    contentStyles:
      lineHeight: null
```

**Example 18**

```yaml
intro:
  aside:
    contentStyles:
      fontWeight: null
```

**Example 19**

```yaml
intro:
  aside:
    contentStyles:
      fontStyle: null
```

**Example 20**

```yaml
intro:
  aside:
    contentStyles:
      color: null
```

**Example 21**

```yaml
intro:
  aside:
    contentStyles:
      textAlign: null
```

**Example 22 with background color**

```yaml
intro:
  aside:
    containerStyles:
      backgroundColor: null
```

**Example 23**

```yaml
intro:
  aside:
    containerStyles:
      borderLeftWidth: null
```

**Example 24**

```yaml
intro:
  aside:
    containerStyles:
      borderLeftStyle: null
```

**Example 25**

```yaml
intro:
  aside:
    containerStyles:
      borderLeftColor: null
```

**Example 26**

```yaml
intro:
  aside:
    containerStyles:
      padding: null
```

**Example 27**

```yaml
intro:
  aside:
    containerStyles:
      borderRadius: null
```

**Example 28**

```yaml
intro:
  aside:
    content: null
```

**Example 29**

```yaml
intro:
  content: null
```

**Example 30 with typography**

```yaml
intro:
  contentStyles:
    fontFamily: null
```

**Example 31 with typography**

```yaml
intro:
  contentStyles:
    fontSize: null
```

**Example 32**

```yaml
intro:
  contentStyles:
    lineHeight: null
```

**Example 33**

```yaml
intro:
  contentStyles:
    fontWeight: null
```

**Example 34**

```yaml
intro:
  contentStyles:
    color: null
```

**Example 35**

```yaml
intro:
  contentStyles:
    textAlign: null
```

**Example 36 with background color**

```yaml
intro:
  containerStyles:
    backgroundColor: null
```

**Example 37**

```yaml
intro:
  containerStyles:
    padding: null
```

**Example 38**

```yaml
intro:
  containerStyles:
    borderRadius: null
```

### socialCard

Configure socialcard in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `socialCard` | Optional | object or null | — |
| `socialCard.topLine` | Optional | string or null | First line of the lower text block. Takes precedence over kicker. |
| `socialCard.middleLine` | Optional | string or null | Line below topLine in the lower text block. Takes precedence over subtitle. |
| `socialCard.bottomLine` | Optional | string or null | Headline below middleLine by default. With titlePosition set to top-right, the headline moves to the upper right. Takes precedence over title. |
| `socialCard.kicker` | Legacy | string or null | Compatibility name for topLine. |
| `socialCard.subtitle` | Legacy | string or null | Compatibility name for middleLine. |
| `socialCard.title` | Legacy | string or null | Compatibility name for bottomLine. |
| `socialCard.backgroundImage` | Optional | string or null | — |
| `socialCard.logoUrl` | Optional | string or null | — |
| `socialCard.logoPosition` | Optional | object | Logo anchor and proportional movement within the padded social-card area. Omitted controls keep the upper-left anchor. Default `{"side":"left","nudge":{"x":0,"y":0,"east":0,"west":0,"north":0,"south":0}}`. |
| `socialCard.logoPosition.side` | Optional | `"left"`, `"right"` | Upper-edge horizontal anchor before nudges are applied. Default `"left"`. |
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
| `socialCard.topLineFontScale` | Optional | number | Multiplier for the shared base font size of topLine. Takes precedence over kickerFontScale. Default `1`. |
| `socialCard.middleLineFont` | Optional | string | Font registry key for middleLine. Takes precedence over subtitleFont. Default `"nfl-subtitle"`. |
| `socialCard.middleLineFontScale` | Optional | number | Multiplier for the shared base font size of middleLine. Takes precedence over subtitleFontScale. Default `0.9`. |
| `socialCard.bottomLineFont` | Optional | string | Font registry key for bottomLine. Takes precedence over titleFont. Default `"nfl-title-untitled"`. |
| `socialCard.bottomLineFontScale` | Optional | number | Multiplier for the shared base font size of bottomLine. Takes precedence over titleFontScale. Default `0.7`. |
| `socialCard.kickerFont` | Legacy | string | Compatibility name for topLineFont. |
| `socialCard.kickerFontScale` | Legacy | number | Compatibility name for topLineFontScale. |
| `socialCard.subtitleFont` | Legacy | string | Compatibility name for middleLineFont. |
| `socialCard.subtitleFontScale` | Legacy | number | Compatibility name for middleLineFontScale. |
| `socialCard.titleFont` | Legacy | string | Compatibility name for bottomLineFont. |
| `socialCard.titleFontScale` | Legacy | number | Compatibility name for bottomLineFontScale. |
| `socialCard.footer` | Optional | string or null | Optional social-card footer text, separate from the email footer. HTML is converted to plain text. Omitted, empty, or null values hide the footer. An explicitly supplied footer takes precedence over footerCopy. Default `""`. |
| `socialCard.footerCopy` | Legacy | string or null | Compatibility name for socialCard.footer. Existing sources remain supported; an explicitly supplied footer takes precedence, including empty or null values. Default `""`. |
| `socialCard.footerFont` | Optional | string or null | Font registry key for social-card footer copy. Omitted, empty, or null values inherit the resolved subtitle font. Default `null`. |
| `socialCard.footerFontScale` | Optional | number | Multiplier for the shared base font size. Applies when footer text is present, authored through footer or footerCopy. Default `1`. |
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
| `socialCard.animation.animeModule` | Optional | string or null | — |
| `socialCard.animation.durationMs` | Optional | integer | — |
| `socialCard.animation.duration` | Optional | see alternatives / integer / `"source"` | Timeline duration in milliseconds, or source to preserve native timing for source/asset animation. Range 1–open. |
| `socialCard.animation.fps` | Optional | integer | — |
| `socialCard.animation.loop` | Optional | boolean | — |
| `socialCard.animation.posterFrame` | Optional | number | — |
| `socialCard.animation.formats` | Optional | array | Animated social-card export formats supported by the shared exporter. |
| `socialCard.animation.formats[]` | Array item | `"webp"`, `"gif"`, `"mp4"` | — |
| `socialCard.animation.disableForPresets` | Optional | array | — |
| `socialCard.animation.disableForPresets[]` | Array item | string | — |

**Example 1**

```yaml
socialCard:
  topLine: Example Kicker
  middleLine: Example Subtitle
  bottomLine: Newsletter Title
  backgroundImage: null
  logoUrl: https://fpoimg.com/200x50?text=Logo%20url&bg_color=e6e6e6&text_color=4FAAAA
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
    animeModule: Example Anime module
    durationMs: 1000
    duration: source
    fps: 30
    loop: false
    posterFrame: 0
    formats:
      - webp
      - mp4
    disableForPresets:
      - Example Disable for presets
```

**Example 2**

```yaml
socialCard:
  topLine: Example Kicker
  middleLine: Example Subtitle
  bottomLine: Newsletter Title
  backgroundImage: https://fpoimg.com/800x600?text=Background%20image&bg_color=e6e6e6&text_color=4FAAAA
  logoUrl: https://fpoimg.com/200x50?text=Logo%20url&bg_color=e6e6e6&text_color=4FAAAA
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
    animeModule: Example Anime module
    durationMs: 1000
    duration: source
    fps: 30
    loop: false
    posterFrame: 0
    formats:
      - webp
      - mp4
    disableForPresets:
      - Example Disable for presets
```

**Example 3**

```yaml
socialCard:
  topLine: Example Kicker
  middleLine: Example Subtitle
  bottomLine: Newsletter Title
  backgroundImage: https://fpoimg.com/800x600?text=Background%20image&bg_color=e6e6e6&text_color=4FAAAA
  logoUrl: https://fpoimg.com/200x50?text=Logo%20url&bg_color=e6e6e6&text_color=4FAAAA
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
    animeModule: Example Anime module
    durationMs: 1000
    duration: source
    fps: 30
    loop: false
    posterFrame: 0
    formats:
      - webp
      - mp4
    disableForPresets:
      - Example Disable for presets
```

**Example 4**

```yaml
socialCard:
  topLine: null
```

**Example 5**

```yaml
socialCard:
  middleLine: null
```

**Example 6**

```yaml
socialCard:
  bottomLine: null
```

**Example 7**

```yaml
socialCard:
  logoUrl: null
```

**Example 8**

```yaml
socialCard:
  textNudge:
    north: 16
```

**Example 9**

```yaml
socialCard:
  textNudge:
    south: 16
```

**Example 10**

```yaml
socialCard:
  textNudge:
    east: 16
```

**Example 11**

```yaml
socialCard:
  textNudge:
    west: 16
```

**Example 12**

```yaml
socialCard:
  baseFontSizePt: null
```

**Example 13**

```yaml
socialCard:
  topLineFontSizePt: 16
```

**Example 14**

```yaml
socialCard:
  middleLineFontSizePt: 16
```

**Example 15**

```yaml
socialCard:
  bottomLineFontSizePt: 16
```

**Example 16**

```yaml
socialCard:
  footerFontSizePt: 16
```

**Example 17**

```yaml
socialCard:
  footer: null
```

**Example 18**

```yaml
socialCard:
  footerFont: Field Notes
```

**Example 19**

```yaml
socialCard:
  textColor: null
```

**Example 20**

```yaml
socialCard:
  mutedTextColor: null
```

**Example 21**

```yaml
socialCard:
  kickerColor: null
```

**Example 22**

```yaml
socialCard:
  animation:
    mode: Field Notes
```

**Example 23**

```yaml
socialCard:
  animation:
    mode: Studio Notes
```

**Example 24**

```yaml
socialCard:
  animation:
    mode: 2026-06-12
```

**Example 25**

```yaml
socialCard:
  animation:
    mode: "#ffffff"
```

**Example 26**

```yaml
socialCard:
  animation:
    mode: 16px
```

**Example 27**

```yaml
socialCard:
  animation:
    mode: "16"
```

**Example 28**

```yaml
socialCard:
  animation:
    mode: "1"
```

**Example 29**

```yaml
socialCard:
  animation:
    mode: full
```

**Example 30**

```yaml
socialCard:
  animation:
    mode: public
```

**Example 31**

```yaml
socialCard:
  animation:
    animeModule: null
```

**Example 32**

```yaml
socialCard:
  animation:
    duration: 2400
```

**Example 33**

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
| `themeColors` | Optional | object | Authored color overrides merged over the selected colorTheme (current by default). linkAccent overrides link colors; other keys override section background colors. |
| `themeColors.*` | Map value | string | Length 1–unlimited. |
| `title` | Optional | string or null | — |
| `preheader` | Optional | string or null | — |
| `ogImage` | Optional | string or null | — |
| `colorTheme` | Optional | string or null | — |
| `sectionStylesFile` | Optional | string or null | — |
| `newsletterFormat` | Optional | string or null | — |
| `ogImageAltText` | Optional | string or null | — |
| `pubDate` | Optional | string or null | — |
| `publicationMode` | Optional | string | Default `"public-issue"`. |
| `webPublicationStatus` | Optional | `"draft"`, `"published"` | Controls whether the built issue may be exposed on the public newsletter site. Default `"draft"`. |
| `meta` | Legacy | object | Legacy freeform metadata with no Dense Discovery email rendering behavior. Accepted for existing sources; omitted from new starters. |
| `meta.*` | Compatibility | string or number or boolean or null | — |

**Example 1**

```yaml
themeColors:
  linkAccent: "#0a0a0a"
title: Field Notes
preheader: Short preview text that appears in email clients
ogImage: null
colorTheme: professional
sectionStylesFile: templates/dense-discovery/section-styles.json
newsletterFormat: discovery
ogImageAltText: Open graph preview image for this newsletter
pubDate: 2026-01-01
publicationMode: public-issue
webPublicationStatus: draft
```

**Example 2**

```yaml
themeColors: {}
title: Field Notes
preheader: Short preview text that appears in email clients
ogImage: https://fpoimg.com/800x600?text=Og%20image&bg_color=e6e6e6&text_color=4FAAAA
colorTheme: professional
sectionStylesFile: templates/dense-discovery/section-styles.json
newsletterFormat: discovery
ogImageAltText: Open graph preview image for this newsletter
pubDate: 2026-01-01
publicationMode: public-issue
webPublicationStatus: draft
```

**Example 3**

```yaml
themeColors:
  example: Field Notes
title: Field Notes
preheader: Short preview text that appears in email clients
ogImage: https://fpoimg.com/800x600?text=Og%20image&bg_color=e6e6e6&text_color=4FAAAA
colorTheme: professional
sectionStylesFile: templates/dense-discovery/section-styles.json
newsletterFormat: discovery
ogImageAltText: Open graph preview image for this newsletter
pubDate: 2026-01-01
publicationMode: public-issue
webPublicationStatus: draft
```

**Example 4**

```yaml
title: null
```

**Example 5**

```yaml
preheader: null
```

**Example 6**

```yaml
colorTheme: null
```

**Example 7**

```yaml
sectionStylesFile: null
```

**Example 8**

```yaml
newsletterFormat: null
```

**Example 9**

```yaml
ogImageAltText: null
```

**Example 10**

```yaml
pubDate: null
```

<!-- section-reference:end -->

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
