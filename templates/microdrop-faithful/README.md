# Faithful Microdrop Email

`microdrop-faithful` is the email-side rendering contract for a microdrop that should preserve the authored page as an in-world artifact.

The agent writes the Markdown source. The template owns table-safe HTML, typography, spacing, image presentation, and responsive behavior.

Supported section types:

- `infra-product`
- `infra-image-heading`
- `infra-copy`
- `infra-subscribe`
- `infra-exposure`
- `infra-definition`
- `infra-pairing`
- `infra-compatibility`
- `infra-legal`
- `infra-about`
- `culture-hero`
- `culture-menu`
- `culture-methods`
- `culture-copy`
- `culture-feature`
- `culture-gallery`
- `culture-shop`
- `culture-find`

The authoring Markdown should contain source-backed text, hosted image URLs, and ordered `sections`. Do not author HTML, CSS, JavaScript, editorial notes, grounding, or provenance in the email source. The Tensor Dosimeter adapter uses the existing `infra-product`, `infra-exposure`, `infra-definition`, `infra-copy`, `infra-compatibility`, `infra-legal`, and `infra-about` sections; it does not add a template type for the connected display.

For `culture-menu`, product descriptions use the plain-text `copy` field so the canonical mail pipeline does not interpret them as rich text.

Build with:

```bash
npm run build:newsletter content/<issue>.md <output-name> --no-open
```

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`infra-product`](#infra-product)
- [`infra-image-heading`](#infra-image-heading)
- [`infra-copy`](#infra-copy)
- [`infra-subscribe`](#infra-subscribe)
- [`infra-exposure`](#infra-exposure)
- [`infra-definition`](#infra-definition)
- [`infra-pairing`](#infra-pairing)
- [`infra-compatibility`](#infra-compatibility)
- [`infra-legal`](#infra-legal)
- [`infra-about`](#infra-about)
- [`culture-hero`](#culture-hero)
- [`culture-menu`](#culture-menu)
- [`culture-methods`](#culture-methods)
- [`culture-copy`](#culture-copy)
- [`culture-feature`](#culture-feature)
- [`culture-gallery`](#culture-gallery)
- [`culture-shop`](#culture-shop)
- [`culture-find`](#culture-find)
- [`header`](#header)
- [`footer`](#footer)
- [`Issue settings`](#issue-settings)

### `infra-product`

Lead with a product headline, labeled views, price, and configuration details.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"infra-product"` | — |
| `headline` | Optional | string | — |
| `dek` | Optional | string | — |
| `eyebrow` | Optional | string | — |
| `breadcrumb` | Optional | string | — |
| `price` | Optional | string | — |
| `priceNote` | Optional | string | — |
| `regionalContainment` | Optional | string | — |
| `panelNote` | Optional | string | — |
| `views` | Optional | array | — |
| `views[]` | Array item | object | — |
| `views[].src` | Required | string | Format `uri`. |
| `views[].alt` | Required | string | — |
| `views[].width` | Optional | integer | — |
| `views[].height` | Optional | integer | — |
| `views[].label` | Optional | string | — |
| `views[].detail` | Optional | string | — |
| `configuration` | Optional | array | — |
| `configuration[]` | Array item | object | — |
| `configuration[].label` | Optional | string | — |
| `configuration[].value` | Optional | string | — |

**Example 1**

```yaml
sections:
  - type: infra-product
    headline: Field Notes
```

**Example 2**

```yaml
sections:
  - type: infra-product
```

**Example 3**

```yaml
sections:
  - type: infra-product
    headline: Field Notes
    dek: Read the notes from the first field trial.
    eyebrow: Field Notes
    breadcrumb: Field Notes
    price: Field Notes
    priceNote: Read the notes from the first field trial.
    regionalContainment: Field Notes
    panelNote: Read the notes from the first field trial.
    views:
      - src: https://example.com/studio.jpg
        alt: A drafting table beside an open studio window.
        width: 600
        height: 400
        label: Read the field notes
        detail: Read the notes from the first field trial.
    configuration:
      - label: Read the field notes
        value: Field Notes
```

### `infra-image-heading`

Introduce a detail with a large photograph, heading, and accompanying text.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"infra-image-heading"` | — |
| `eyebrow` | Optional | string | — |
| `heading` | Optional | string | — |
| `body` | Optional | string | — |
| `image` | Optional | object | — |
| `image.src` | Required | string | Format `uri`. |
| `image.alt` | Required | string | — |
| `image.width` | Optional | integer | — |
| `image.height` | Optional | integer | — |

**Example 1**

```yaml
sections:
  - type: infra-image-heading
    eyebrow: Field Notes
```

**Example 2**

```yaml
sections:
  - type: infra-image-heading
```

**Example 3**

```yaml
sections:
  - type: infra-image-heading
    eyebrow: Field Notes
    heading: Field Notes
    body: Read the notes from the first field trial.
    image:
      src: https://example.com/studio.jpg
      alt: A drafting table beside an open studio window.
      width: 600
      height: 400
```

### `infra-copy`

Place a text-led section with optional image and microcopy between product panels.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"infra-copy"` | — |
| `eyebrow` | Optional | string | — |
| `heading` | Optional | string | — |
| `body` | Optional | string | — |
| `microcopy` | Optional | string | — |
| `image` | Optional | object | — |
| `image.src` | Required | string | Format `uri`. |
| `image.alt` | Required | string | — |
| `image.width` | Optional | integer | — |
| `image.height` | Optional | integer | — |

**Example 1**

```yaml
sections:
  - type: infra-copy
    eyebrow: Field Notes
```

**Example 2**

```yaml
sections:
  - type: infra-copy
```

**Example 3**

```yaml
sections:
  - type: infra-copy
    eyebrow: Field Notes
    heading: Field Notes
    body: Read the notes from the first field trial.
    microcopy: Read the notes from the first field trial.
    image:
      src: https://example.com/studio.jpg
      alt: A drafting table beside an open studio window.
      width: 600
      height: 400
```

### `infra-subscribe`

Place a compact subscription message and fine print between panels.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"infra-subscribe"` | — |
| `eyebrow` | Optional | string | — |
| `title` | Optional | string | — |
| `text` | Optional | string | — |
| `finePrint` | Optional | string | — |

**Example 1**

```yaml
sections:
  - type: infra-subscribe
    eyebrow: Field Notes
```

**Example 2**

```yaml
sections:
  - type: infra-subscribe
```

**Example 3**

```yaml
sections:
  - type: infra-subscribe
    eyebrow: Field Notes
    title: Field Notes
    text: Read the notes from the first field trial.
    finePrint: Read the notes from the first field trial.
```

### `infra-exposure`

Show an exposure image and caption with measured values and an explanatory ledger.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"infra-exposure"` | — |
| `eyebrow` | Optional | string | — |
| `heading` | Optional | string | — |
| `body` | Optional | string | — |
| `caption` | Optional | string | — |
| `captionEyebrow` | Optional | string | — |
| `ledgerHeading` | Optional | string | — |
| `image` | Optional | object | — |
| `image.src` | Required | string | Format `uri`. |
| `image.alt` | Required | string | — |
| `image.width` | Optional | integer | — |
| `image.height` | Optional | integer | — |
| `metrics` | Optional | array | — |
| `metrics[]` | Array item | object | — |
| `metrics[].label` | Optional | string | — |
| `metrics[].value` | Optional | string | — |
| `metrics[].unit` | Optional | string | — |
| `metrics[].note` | Optional | string | — |
| `ledger` | Optional | array | — |
| `ledger[]` | Array item | object | — |
| `ledger[].label` | Optional | string | — |
| `ledger[].value` | Optional | string | — |

**Example 1**

```yaml
sections:
  - type: infra-exposure
    eyebrow: Field Notes
```

**Example 2**

```yaml
sections:
  - type: infra-exposure
```

**Example 3 with caption**

```yaml
sections:
  - type: infra-exposure
    eyebrow: Field Notes
    heading: Field Notes
    body: Read the notes from the first field trial.
    caption: The studio in the afternoon.
    captionEyebrow: The studio in the afternoon.
    ledgerHeading: Field Notes
    image:
      src: https://example.com/studio.jpg
      alt: A drafting table beside an open studio window.
      width: 600
      height: 400
    metrics:
      - label: Read the field notes
        value: Field Notes
        unit: Field Notes
        note: Field Notes
    ledger:
      - label: Read the field notes
        value: Field Notes
```

### `infra-definition`

Pair a photograph and introductory copy with a list of terms and their definitions.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"infra-definition"` | — |
| `eyebrow` | Optional | string | — |
| `heading` | Optional | string | — |
| `body` | Optional | string | — |
| `image` | Optional | object | — |
| `image.src` | Required | string | Format `uri`. |
| `image.alt` | Required | string | — |
| `image.width` | Optional | integer | — |
| `image.height` | Optional | integer | — |
| `definitions` | Optional | array | — |
| `definitions[]` | Array item | object | — |
| `definitions[].label` | Optional | string | — |
| `definitions[].body` | Optional | string | — |

**Example 1**

```yaml
sections:
  - type: infra-definition
    eyebrow: Field Notes
```

**Example 2**

```yaml
sections:
  - type: infra-definition
```

**Example 3**

```yaml
sections:
  - type: infra-definition
    eyebrow: Field Notes
    heading: Field Notes
    body: Read the notes from the first field trial.
    image:
      src: https://example.com/studio.jpg
      alt: A drafting table beside an open studio window.
      width: 600
      height: 400
    definitions:
      - label: Read the field notes
        body: Read the notes from the first field trial.
```

### `infra-pairing`

Show groups of related images in cards with their own headings and descriptions.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"infra-pairing"` | — |
| `eyebrow` | Optional | string | — |
| `heading` | Optional | string | — |
| `cards` | Optional | array | — |
| `cards[]` | Array item | object | — |
| `cards[].eyebrow` | Optional | string | — |
| `cards[].heading` | Optional | string | — |
| `cards[].body` | Optional | string | — |
| `cards[].images` | Optional | array | — |
| `cards[].images[]` | Array item | object | — |
| `cards[].images[].src` | Required | string | Format `uri`. |
| `cards[].images[].alt` | Required | string | — |
| `cards[].images[].width` | Optional | integer | — |
| `cards[].images[].height` | Optional | integer | — |

**Example 1**

```yaml
sections:
  - type: infra-pairing
    eyebrow: Field Notes
```

**Example 2**

```yaml
sections:
  - type: infra-pairing
```

**Example 3**

```yaml
sections:
  - type: infra-pairing
    eyebrow: Field Notes
    heading: Field Notes
    cards:
      - eyebrow: Field Notes
        heading: Field Notes
        body: Read the notes from the first field trial.
        images:
          - src: https://example.com/studio.jpg
            alt: A drafting table beside an open studio window.
            width: 600
            height: 400
```

### `infra-compatibility`

List compatible products or configurations and explain each relationship.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"infra-compatibility"` | — |
| `eyebrow` | Optional | string | — |
| `heading` | Optional | string | — |
| `body` | Optional | string | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | — |
| `items[].label` | Optional | string | — |
| `items[].value` | Optional | string | — |
| `items[].body` | Optional | string | — |

**Example 1**

```yaml
sections:
  - type: infra-compatibility
    eyebrow: Field Notes
```

**Example 2**

```yaml
sections:
  - type: infra-compatibility
```

**Example 3**

```yaml
sections:
  - type: infra-compatibility
    eyebrow: Field Notes
    heading: Field Notes
    body: Read the notes from the first field trial.
    items:
      - label: Read the field notes
        value: Field Notes
        body: Read the notes from the first field trial.
```

### `infra-legal`

Place product notices and fine print near the end of the issue.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"infra-legal"` | — |
| `eyebrow` | Optional | string | — |
| `heading` | Optional | string | — |
| `fineprint` | Optional | string | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | — |
| `items[].heading` | Optional | string | — |
| `items[].body` | Optional | string | — |

**Example 1**

```yaml
sections:
  - type: infra-legal
    eyebrow: Field Notes
```

**Example 2**

```yaml
sections:
  - type: infra-legal
```

**Example 3**

```yaml
sections:
  - type: infra-legal
    eyebrow: Field Notes
    heading: Field Notes
    fineprint: Field Notes
    items:
      - heading: Field Notes
        body: Read the notes from the first field trial.
```

### `infra-about`

Close with the product or organization background. Supply the paragraphs as `columns`.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"infra-about"` | — |
| `eyebrow` | Optional | string | — |
| `heading` | Optional | string | — |
| `columns` | Optional | array | — |
| `columns[]` | Array item | string | — |

**Example 1**

```yaml
sections:
  - type: infra-about
    eyebrow: Field Notes
```

**Example 2**

```yaml
sections:
  - type: infra-about
```

**Example 3**

```yaml
sections:
  - type: infra-about
    eyebrow: Field Notes
    heading: Field Notes
    columns:
      - Read the notes from the first field trial.
```

### `culture-hero`

Open with the collection artwork, headline, description, and main destination.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"culture-hero"` | — |
| `brand` | Optional | string | — |
| `headline` | Optional | string | — |
| `dek` | Optional | string | — |
| `ctaLabel` | Optional | string | — |
| `image` | Optional | object | — |
| `image.src` | Required | string | Format `uri`. |
| `image.alt` | Required | string | — |
| `image.width` | Optional | integer | — |
| `image.height` | Optional | integer | — |
| `canonicalUrl` | Optional | string | Format `uri`. |

**Example 1**

```yaml
sections:
  - type: culture-hero
    brand: Field Notes
```

**Example 2**

```yaml
sections:
  - type: culture-hero
```

**Example 3**

```yaml
sections:
  - type: culture-hero
    brand: Field Notes
    headline: Field Notes
    dek: Read the notes from the first field trial.
    ctaLabel: Read the field notes
    image:
      src: https://example.com/studio.jpg
      alt: A drafting table beside an open studio window.
      width: 600
      height: 400
    canonicalUrl: https://example.com/field-notes
```

### `culture-menu`

List products and prices together. Use the shared canonical destination for the menu.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"culture-menu"` | — |
| `heading` | Optional | string | — |
| `body` | Optional | string | — |
| `products` | Optional | array | — |
| `products[]` | Array item | object | — |
| `products[].name` | Optional | string | — |
| `products[].price` | Optional | string | — |
| `products[].copy` | Optional | string | — |
| `canonicalUrl` | Optional | string | Format `uri`. |

**Example 1**

```yaml
sections:
  - type: culture-menu
    heading: Field Notes
```

**Example 2**

```yaml
sections:
  - type: culture-menu
```

**Example 3**

```yaml
sections:
  - type: culture-menu
    heading: Field Notes
    body: Read the notes from the first field trial.
    products:
      - name: Field Notes
        price: Field Notes
        copy: Read the notes from the first field trial.
    canonicalUrl: https://example.com/field-notes
```

### `culture-methods`

Explain a set of methods with a label, value, and description per item.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"culture-methods"` | — |
| `heading` | Optional | string | — |
| `body` | Optional | string | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | — |
| `items[].value` | Optional | string | — |
| `items[].label` | Optional | string | — |
| `items[].body` | Optional | string | — |

**Example 1**

```yaml
sections:
  - type: culture-methods
    heading: Field Notes
```

**Example 2**

```yaml
sections:
  - type: culture-methods
```

**Example 3**

```yaml
sections:
  - type: culture-methods
    heading: Field Notes
    body: Read the notes from the first field trial.
    items:
      - value: Field Notes
        label: Read the field notes
        body: Read the notes from the first field trial.
```

### `culture-copy`

Place editorial text between cards. Use `paragraphs` to supply several paragraphs or `body` for a single passage.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"culture-copy"` | — |
| `eyebrow` | Optional | string | — |
| `heading` | Optional | string | — |
| `meta` | Optional | string | — |
| `body` | Optional | string | — |
| `paragraphs` | Optional | array | — |
| `paragraphs[]` | Array item | string | — |

**Example 1**

```yaml
sections:
  - type: culture-copy
    eyebrow: Field Notes
```

**Example 2**

```yaml
sections:
  - type: culture-copy
```

**Example 3**

```yaml
sections:
  - type: culture-copy
    eyebrow: Field Notes
    heading: Field Notes
    meta: Field Notes
    body: Read the notes from the first field trial.
    paragraphs:
      - Read the notes from the first field trial.
```

### `culture-feature`

Place an image and short feature in the middle of the issue.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"culture-feature"` | — |
| `eyebrow` | Optional | string | — |
| `heading` | Optional | string | — |
| `body` | Optional | string | — |
| `image` | Optional | object | — |
| `image.src` | Required | string | Format `uri`. |
| `image.alt` | Required | string | — |
| `image.width` | Optional | integer | — |
| `image.height` | Optional | integer | — |

**Example 1**

```yaml
sections:
  - type: culture-feature
    eyebrow: Field Notes
```

**Example 2**

```yaml
sections:
  - type: culture-feature
```

**Example 3**

```yaml
sections:
  - type: culture-feature
    eyebrow: Field Notes
    heading: Field Notes
    body: Read the notes from the first field trial.
    image:
      src: https://example.com/studio.jpg
      alt: A drafting table beside an open studio window.
      width: 600
      height: 400
```

### `culture-gallery`

Show a sequence of photographs. Keep the caption beside the alt text for its own photograph.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"culture-gallery"` | — |
| `eyebrow` | Optional | string | — |
| `heading` | Optional | string | — |
| `body` | Optional | string | — |
| `images` | Optional | array | — |
| `images[]` | Array item | object | — |
| `images[].src` | Required | string | Format `uri`. |
| `images[].alt` | Required | string | — |
| `images[].width` | Optional | integer | — |
| `images[].height` | Optional | integer | — |
| `images[].caption` | Optional | string | — |

**Example 1**

```yaml
sections:
  - type: culture-gallery
    eyebrow: Field Notes
```

**Example 2**

```yaml
sections:
  - type: culture-gallery
```

**Example 3 with caption**

```yaml
sections:
  - type: culture-gallery
    eyebrow: Field Notes
    heading: Field Notes
    body: Read the notes from the first field trial.
    images:
      - src: https://example.com/studio.jpg
        alt: A drafting table beside an open studio window.
        width: 600
        height: 400
        caption: The studio in the afternoon.
```

### `culture-shop`

Present a set of shop items with an image, label, and description for each.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"culture-shop"` | — |
| `heading` | Optional | string | — |
| `body` | Optional | string | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | — |
| `items[].label` | Optional | string | — |
| `items[].body` | Optional | string | — |
| `items[].image` | Optional | object | — |
| `items[].image.src` | Required | string | Format `uri`. |
| `items[].image.alt` | Required | string | — |
| `items[].image.width` | Optional | integer | — |
| `items[].image.height` | Optional | integer | — |

**Example 1**

```yaml
sections:
  - type: culture-shop
    heading: Field Notes
```

**Example 2**

```yaml
sections:
  - type: culture-shop
```

**Example 3**

```yaml
sections:
  - type: culture-shop
    heading: Field Notes
    body: Read the notes from the first field trial.
    items:
      - label: Read the field notes
        body: Read the notes from the first field trial.
        image:
          src: https://example.com/studio.jpg
          alt: A drafting table beside an open studio window.
          width: 600
          height: 400
```

### `culture-find`

Close with a photograph and text describing where to find the collection.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"culture-find"` | — |
| `heading` | Optional | string | — |
| `body` | Optional | string | — |
| `image` | Optional | object | — |
| `image.src` | Required | string | Format `uri`. |
| `image.alt` | Required | string | — |
| `image.width` | Optional | integer | — |
| `image.height` | Optional | integer | — |

**Example 1**

```yaml
sections:
  - type: culture-find
    heading: Field Notes
```

**Example 2**

```yaml
sections:
  - type: culture-find
```

**Example 3**

```yaml
sections:
  - type: culture-find
    heading: Field Notes
    body: Read the notes from the first field trial.
    image:
      src: https://example.com/studio.jpg
      alt: A drafting table beside an open studio window.
      width: 600
      height: 400
```

### header

Configure header in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `header` | Required | object | — |
| `header.brandName` | Required | string | — |
| `header.sectionName` | Required | string | — |
| `header.logoUrl` | Optional | string | Format `uri`. |
| `header.logoAlt` | Optional | string | — |
| `header.sourceBrand` | Optional | string | — |
| `header.sourceDescription` | Optional | string | — |
| `header.homepageLink` | Required | string | Format `uri`. |
| `header.navigation` | Optional | object | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
header:
  brandName: Example Brand name
  sectionName: Example Section name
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
  navigation: {}
title: Dispatch
```

**Weekly review issue**

```yaml
header:
  brandName: Example Brand name
  sectionName: Example Section name
  homepageLink: https://nearfuturelaboratory.com
title: Weekly Review
```

### footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footer` | Required | object | — |
| `footer.brandName` | Required | string | — |
| `footer.unsubscribeText` | Required | string | — |
| `footer.unsubscribeLink` | Required | string | Default `"[unsubscribe]"`. |
| `footer.companyAddress` | Required | string | — |
| `footer.legalLinks` | Required | array | — |
| `footer.legalLinks[]` | Array item | object | — |
| `footer.legalLinks[].text` | Required | string | — |
| `footer.legalLinks[].url` | Required | string | Format `uri`. |

**Example 1**

```yaml
footer:
  brandName: Field Notes
  unsubscribeText: Example Unsubscribe text
  unsubscribeLink: "[unsubscribe]"
  companyAddress: Example Company address
  legalLinks:
    - text: Example Text
      url: https://nearfuturelaboratory.com
```

**Example 2**

```yaml
footer:
  brandName: Example Brand name
  unsubscribeText: Example Unsubscribe text
  unsubscribeLink: "[unsubscribe]"
  companyAddress: Example Company address
  legalLinks:
    - text: Example Text
      url: https://nearfuturelaboratory.com
```

**Example 3**

```yaml
footer:
  brandName: Studio Notes
  unsubscribeText: Example Unsubscribe text
  unsubscribeLink: "[unsubscribe]"
  companyAddress: Example Company address
  legalLinks:
    - text: Example Text
      url: https://nearfuturelaboratory.com
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `title` | Required | string | Length 1–unlimited. |
| `preheader` | Required | string | — |
| `canonicalUrl` | Required | string | Format `uri`. |
| `theme` | Required | object | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
title: Field Notes
preheader: Short preview text that appears in email clients
canonicalUrl: https://nearfuturelaboratory.com
theme: {}
```

**Dispatch issue**

```yaml
title: Dispatch
preheader: Short preview text that appears in email clients
canonicalUrl: https://nearfuturelaboratory.com
theme: {}
```

**Weekly review issue**

```yaml
title: Weekly Review
preheader: Short preview text that appears in email clients
canonicalUrl: https://nearfuturelaboratory.com
theme: {}
```

<!-- section-reference:end -->
