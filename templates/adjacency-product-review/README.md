# Adjacency Product Review

Wirecutter-like template for the adjacency / nfl-editorial's speculative product reviews.

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`Header`](#header)
- [`Featured review`](#featured-review)
- [`Review picks`](#review-picks)
- [`Editorial body`](#editorial-body)
- [`Footer action`](#footer-action)
- [`Footer`](#footer)
- [`Issue settings`](#issue-settings)

### Header

Configure header in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `header` | Required | object | — |
| `header.brandName` | Required | string | — |
| `header.sectionName` | Optional | string | — |
| `header.logoUrl` | Optional | string | Format `uri`. |
| `header.logoAlt` | Optional | string | — |
| `header.sourceBrand` | Optional | string | — |
| `header.sourceDescription` | Optional | string | — |
| `header.homepageLink` | Required | string | Format `uri`. |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
header:
  brandName: Example Brand name
  homepageLink: https://nearfuturelaboratory.com
title: Field Notes
```

**Dispatch issue**

```yaml
header:
  brandName: Example Brand name
  sectionName: Example Section name
  logoUrl: https://fpoimg.com/200x50?text=Logo%20url&bg_color=e6e6e6&text_color=4FAAAA
  logoAlt: Image description for accessibility
  sourceBrand: Example Source brand
  sourceDescription: Example Source description
  homepageLink: https://nearfuturelaboratory.com
title: Dispatch
```

**Weekly review issue**

```yaml
header:
  brandName: Example Brand name
  homepageLink: https://nearfuturelaboratory.com
title: Weekly Review
```

### Featured review

Configure featured review in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `featuredReview` | Required | object | — |
| `featuredReview.categoryLabel` | Optional | string | — |
| `featuredReview.headline` | Required | string | — |
| `featuredReview.dek` | Optional | string | — |
| `featuredReview.author` | Optional | string | — |
| `featuredReview.dateLabel` | Optional | string | — |
| `featuredReview.publishedLabel` | Optional | string | — |
| `featuredReview.updatedLabel` | Optional | string | — |
| `featuredReview.heroImage` | Optional | string | — |
| `featuredReview.heroImageAlt` | Optional | string | — |
| `featuredReview.photoCredit` | Optional | string | — |
| `featuredReview.heroCaption` | Optional | string | — |
| `featuredReview.ctaLink` | Required | string | Format `uri`. |
| `featuredReview.disclosure` | Optional | string | — |
| `featuredReview.testingSummary` | Optional | string | — |
| `featuredReview.verdict` | Optional | string | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
featuredReview:
  headline: Field Notes
  ctaLink: https://nearfuturelaboratory.com
title: Field Notes
```

**Dispatch issue**

```yaml
featuredReview:
  categoryLabel: Example Category label
  headline: Field Notes
  dek: Example Dek
  author: Author Name
  dateLabel: Example Date label
  publishedLabel: Example Published label
  updatedLabel: Example Updated label
  heroImage: https://fpoimg.com/800x600?text=Hero%20image&bg_color=e6e6e6&text_color=4FAAAA
  heroImageAlt: Image description for accessibility
  photoCredit: Example Photo credit
  heroCaption: Example Hero caption
  ctaLink: https://nearfuturelaboratory.com
  disclosure: Example Disclosure
  testingSummary: Example Testing summary
  verdict: Example Verdict
title: Dispatch
```

**Weekly review issue**

```yaml
featuredReview:
  headline: Field Notes
  ctaLink: https://nearfuturelaboratory.com
title: Weekly Review
```

### Review picks

Configure review picks in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `reviewPicks` | Required | array | — |
| `reviewPicks[]` | Array item | object | — |
| `reviewPicks[].id` | Required | string | — |
| `reviewPicks[].label` | Required | string | — |
| `reviewPicks[].badge` | Optional | string | — |
| `reviewPicks[].title` | Required | string | — |
| `reviewPicks[].subtitle` | Required | string | — |
| `reviewPicks[].priceText` | Required | string | — |
| `reviewPicks[].image` | Optional | string | — |
| `reviewPicks[].imageAlt` | Optional | string | — |
| `reviewPicks[].imageCredit` | Optional | string | — |
| `reviewPicks[].merchantLinks` | Required | array | — |
| `reviewPicks[].merchantLinks[]` | Array item | object | — |
| `reviewPicks[].merchantLinks[].label` | Required | string | — |
| `reviewPicks[].merchantLinks[].url` | Required | string | Format `uri`. |
| `reviewPicks[].merchantLinks[].priceText` | Optional | string | — |
| `reviewPicks[].pros` | Required | array | — |
| `reviewPicks[].pros[]` | Array item | string | — |
| `reviewPicks[].cons` | Required | array | — |
| `reviewPicks[].cons[]` | Array item | string | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
reviewPicks:
  - id: example-id
    label: Read the field notes
    title: Field Notes
    subtitle: Field Notes
    priceText: Example Price text
    merchantLinks:
      - label: Read the field notes
        url: https://nearfuturelaboratory.com
        priceText: Example Price text
    pros:
      - Example Pros
    cons:
      - Example Cons
title: Field Notes
```

**Dispatch issue**

```yaml
reviewPicks:
  - id: example-id
    label: Read the field notes
    badge: Example Badge
    title: Field Notes
    subtitle: Field Notes
    priceText: Example Price text
    image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
    imageAlt: Image description for accessibility
    imageCredit: Example Image credit
    merchantLinks:
      - label: Read the field notes
        url: https://nearfuturelaboratory.com
        priceText: Example Price text
    pros:
      - Example Pros
    cons:
      - Example Cons
title: Dispatch
```

**Weekly review issue**

```yaml
reviewPicks:
  - id: example-id
    label: Read the field notes
    title: Field Notes
    subtitle: Field Notes
    priceText: Example Price text
    merchantLinks:
      - label: Read the field notes
        url: https://nearfuturelaboratory.com
        priceText: Example Price text
    pros:
      - Example Pros
    cons:
      - Example Cons
title: Weekly Review
```

### Editorial body

Configure editorial body in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `bodyHtml` | Optional | string | — |

**Example 1**

```yaml
bodyHtml: <p>Example Body content.</p>
```

**Example 2**

```yaml
bodyHtml: <p>Read the notes from the first field trial.</p>
```

**Example 3**

```yaml
{}
```

### Footer action

Configure footer action in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footerCta` | Optional | object | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
title: Field Notes
```

**Dispatch issue**

```yaml
footerCta: {}
title: Dispatch
```

**Weekly review issue**

```yaml
title: Weekly Review
```

### Footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footer` | Required | object | — |
| `footer.companyLogo` | Optional | string | — |
| `footer.brandName` | Required | string | — |
| `footer.unsubscribeText` | Required | string | — |
| `footer.unsubscribeLink` | Optional | string | Default `"[unsubscribe]"`. |
| `footer.companyAddress` | Required | string | — |
| `footer.legalLinks` | Required | array | — |
| `footer.legalLinks[]` | Array item | object | — |
| `footer.legalLinks[].text` | Required | string | — |
| `footer.legalLinks[].url` | Required | string | Format `uri`. |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
footer:
  brandName: Example Brand name
  unsubscribeText: Example Unsubscribe text
  companyAddress: Example Company address
  legalLinks:
    - text: Example Text
      url: https://nearfuturelaboratory.com
title: Field Notes
```

**Dispatch issue**

```yaml
footer:
  companyLogo: https://fpoimg.com/200x50?text=Company%20logo&bg_color=e6e6e6&text_color=4FAAAA
  brandName: Example Brand name
  unsubscribeText: Example Unsubscribe text
  unsubscribeLink: "[unsubscribe]"
  companyAddress: Example Company address
  legalLinks:
    - text: Example Text
      url: https://nearfuturelaboratory.com
title: Dispatch
```

**Weekly review issue**

```yaml
footer:
  brandName: Example Brand name
  unsubscribeText: Example Unsubscribe text
  companyAddress: Example Company address
  legalLinks:
    - text: Example Text
      url: https://nearfuturelaboratory.com
title: Weekly Review
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `title` | Required | string | — |
| `preheader` | Optional | string | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
title: Field Notes
```

**Dispatch issue**

```yaml
title: Dispatch
preheader: Short preview text that appears in email clients
```

**Weekly review issue**

```yaml
title: Weekly Review
```

<!-- section-reference:end -->

## Purpose

This template renders product-review emails for speculative products, services, and infrastructure concepts. It is designed for Adjacency and nfl-editorial review formats that need a familiar review structure: a lead review, picks, pros and tradeoffs, editorial body copy, and footer actions.

## Data Shape

- `header`: brand, section name, logo, source label, and homepage link.
- `featuredReview`: category, headline, dek, author/date labels, hero image, disclosure, testing summary, verdict, and primary CTA link.
- `reviewPicks`: repeated picks with label, badge, title, subtitle, price text, image, merchant links, pros, and cons.
- `bodyHtml`: optional long-form review body HTML.
- `footerCta`: optional final callout with eyebrow, text HTML, and primary action.
- `footer`: logo, unsubscribe text, unsubscribe link, address, and legal links.

Use `sample-content.md` as the canonical example for authoring.

Footer navigation links are data-driven from `footer.legalLinks`; edit that array in the source Markdown/JSON to change the visible `The Adjacency`, `Subscribe`, `Contact`, or related footer links. The unsubscribe anchor is separate: set `footer.unsubscribeLink` to `[unsubscribe]` for the soup-to-nuts sender so it can replace the placeholder with the per-recipient `/u/:token` endpoint during campaign preparation.

## Build

```sh
node scripts/build-newsletter.mjs templates/adjacency-product-review/sample-content.md adjacency-product-review-sample --no-open
```

## Mobile Font Lock

This template intentionally uses a locked mobile typography scale that matches Dense Discovery:

- Review body copy: `22px`, line-height `1.3`
- Review titles: `26px`, line-height `1.3`
- Review subtitles and buttons: `23px`, line-height `1.3`
- Review captions: `18px`, line-height `1.2`
- Review metadata labels: `16px`, line-height `1.1`
- Ad copy embedded in product-review body content: `16px`, line-height `19px`
- Ad label, sponsor, metadata, and merchant buttons: `12px`, line-height `1` to `1.1`

Do not remove, lower, or narrow the mobile lock selectors unless the operator explicitly asks for that change and the mobile font lock test is updated in the same change.

The lock depends on mobile stylesheet rules being able to override desktop inline styles. Inline `font-size` and `line-height` declarations for locked review typography must not use `!important`.

Ads embedded in `bodyHtml` should use `review-mobile-ad-copy` for ad prose and `review-mobile-ad-label`, `review-mobile-ad-sponsor`, or `review-mobile-ad-meta` for small ad labels. These classes intentionally override the larger `.review-body p` mobile body copy lock.

The mobile outer gutter is intentionally narrow: `.review-pad` uses `6px` left and right padding at `max-width: 620px`.
