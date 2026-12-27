# adjacency-recruiting template

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`recruiting-list`](#recruiting-list)
- [`recruiting-image`](#recruiting-image)
- [`ad-block`](#ad-block)
- [`companyLogo`](#companylogo)
- [`recruiter`](#recruiter)
- [`introduction`](#introduction)
- [`job`](#job)
- [`operatorContext`](#operatorcontext)
- [`footer`](#footer)
- [`share`](#share)
- [`Issue settings`](#issue-settings)

### `recruiting-list`

Group responsibilities, requirements, or benefits under a single heading. Use separate list items for each point.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"recruiting-list"` | — |
| `title` | Required | string | Length 1–unlimited. |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].text` | Required | string | Length 1–unlimited. |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
sections:
  - type: recruiting-list
    title: Field Notes
    items:
      - text: Example Text
title: Field Notes
```

**Dispatch issue**

```yaml
sections:
  - type: recruiting-list
    title: Studio Notes
    items:
      - text: Example Text
title: Dispatch
```

**Weekly review issue**

```yaml
sections:
  - type: recruiting-list
    title: Field Notes
    items:
      - text: Example Text
title: Weekly Review
```

### `recruiting-image`

Place an image alongside the recruitment copy. Keep the URL, alt text, dimensions, and optional visible caption together.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"recruiting-image"` | — |
| `src` | Required | string | Pattern `^https://imagedelivery\.net/`. |
| `alt` | Required | string | Length 1–unlimited. |
| `width` | Required | integer | Range 1–open. |
| `height` | Required | integer | Range 1–open. |
| `caption` | Optional | string | Length 1–unlimited. |

**Example 1**

```yaml
sections:
  - type: recruiting-image
    src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/98bee7f7-8294-4d2e-c538-089dbba14800/full?format=webp
    alt: Image description for accessibility
    width: 600
    height: 400
```

**Example 2 with caption**

```yaml
sections:
  - type: recruiting-image
    src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/98bee7f7-8294-4d2e-c538-089dbba14800/full?format=webp
    alt: Image description for accessibility
    width: 600
    height: 400
    caption: The studio in the afternoon.
```

**Example 3 with caption**

```yaml
sections:
  - type: recruiting-image
    src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/98bee7f7-8294-4d2e-c538-089dbba14800/full?format=webp
    alt: A drafting table beside an open studio window.
    width: 600
    height: 400
    caption: The studio in the afternoon.
```

### `ad-block`

Insert a standalone ad from Editorial inventory. Supply an existing `adId`; the build supplies the artwork, destination, and available copy.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"ad-block"` | — |
| `items` | Required | array | Items 1–1. |
| `items[]` | Array item | object | — |
| `items[].adId` | Required | string | Editorial inventory ID. Commerce ads use the shared Compact Band with full image, live commerce fields, and sponsor. Length 1–unlimited. |
| `placement` | Compatibility | `"top"`, `"after-introduction"`, `"after-role"`, `"after-assignment"`, `"inline"`, `"after-lists"`, `"after-compensation"`, `"after-recruiting"`, `"after-explainer"`, `"after-share"` | Sponsor position. Inline follows sections array order among recruiting lists. Omission preserves the legacy position after the recruiter follow-up. Default `"after-recruiting"`. |
| `sponsorLabel` | Compatibility | string | Deprecated; retained for source compatibility but does not render a heading. Use label. Length 1–unlimited. |
| `label` | Compatibility | string | Optional ad-block heading. Rendered only when explicitly supplied and non-empty; no default. |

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

### companyLogo

Configure companylogo in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `companyLogo` | Optional | object | Hosted hiring-company logo shown above the recruiting identity. Preserve the complete logo and its source dimensions. |
| `companyLogo.src` | Required | string | Pattern `^https://imagedelivery\.net/`. |
| `companyLogo.alt` | Required | string | Length 1–unlimited. |
| `companyLogo.width` | Required | integer | Range 1–open. |
| `companyLogo.height` | Required | integer | Range 1–open. |

**Example 1**

```yaml
companyLogo:
  src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/86f0d4f9-f63b-4b53-5787-e353497f8000/public?format=png
  alt: Image description for accessibility
  width: 600
  height: 400
```

**Example 2**

```yaml
companyLogo:
  src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/86f0d4f9-f63b-4b53-5787-e353497f8000/public?format=png
  alt: A drafting table beside an open studio window.
  width: 600
  height: 400
```

**Example 3**

```yaml
{}
```

### recruiter

Configure recruiter in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `recruiter` | Required | object | — |
| `recruiter.name` | Required | string | Visible recruiter identity. The Adjacency masthead and signature link to https://theadjacency.com/subscribe; other names render as plain text. Length 1–unlimited. |
| `recruiter.desk` | Required | string | Length 1–unlimited. |
| `recruiter.signature` | Required | string | Length 1–unlimited. |

**Example 1**

```yaml
recruiter:
  name: Field Notes
  desk: Example Desk
  signature: Example Signature
```

**Example 2**

```yaml
recruiter:
  name: Example Name
  desk: Example Desk
  signature: Example Signature
```

**Example 3**

```yaml
recruiter:
  name: Studio Notes
  desk: Example Desk
  signature: Example Signature
```

### introduction

Configure introduction in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `introduction` | Required | array | Items 1–unlimited. |
| `introduction[]` | Array item | string | Length 1–unlimited. |

**Example 1**

```yaml
introduction:
  - Field Notes
```

**Example 2**

```yaml
introduction:
  - Example Introduction
```

**Example 3**

```yaml
introduction:
  - Studio Notes
```

### job

Configure job in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `job` | Required | object | — |
| `job.title` | Required | string | Length 1–unlimited. |
| `job.company` | Required | string | Length 1–unlimited. |
| `job.reference` | Required | string | Length 1–unlimited. |
| `job.department` | Required | string | Length 1–unlimited. |
| `job.team` | Required | string | Length 1–unlimited. |
| `job.facts` | Required | array | Items 1–unlimited. |
| `job.facts[]` | Array item | object | — |
| `job.facts[].label` | Required | string | Length 1–unlimited. |
| `job.facts[].value` | Required | string | Length 1–unlimited. |
| `job.mission` | Required | string | Length 1–unlimited. |
| `job.assignment` | Required | string | Length 1–unlimited. |
| `job.compensation` | Required | string | Length 1–unlimited. |
| `job.image` | Optional | object | — |
| `job.image.alt` | Required | string | Length 1–unlimited. |
| `job.image.width` | Required | integer | Range 1–open. |
| `job.image.height` | Required | integer | Range 1–open. |
| `job.image.caption` | Optional | string | Length 1–unlimited. |
| `job.image.src` | Required | string | Pattern `^https://imagedelivery\.net/`. |
| `job.link` | Required | object | — |
| `job.link.href` | Required | string | Pattern `^https://theadjacency\.com(?:/\|$)`. |
| `job.link.label` | Required | string | Length 1–unlimited. |
| `job.link.category` | Required | `"jobs"` | — |
| `job.ctaLabel` | Required | string | Length 1–unlimited. |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
job:
  title: Field Notes
  company: Example Company
  reference: Example Reference
  department: Example Department
  team: Example Team
  facts:
    - label: Read the field notes
      value: Example Value
  mission: Example Mission
  assignment: Example Assignment
  compensation: Example Compensation
  link:
    href: https://theadjacency.com/subscribe
    label: Read the field notes
    category: jobs
  ctaLabel: Read more
title: Field Notes
```

**Dispatch issue**

```yaml
job:
  title: Field Notes
  company: Example Company
  reference: Example Reference
  department: Example Department
  team: Example Team
  facts:
    - label: Read the field notes
      value: Example Value
  mission: Example Mission
  assignment: Example Assignment
  compensation: Example Compensation
  image:
    alt: Image description for accessibility
    width: 600
    height: 400
    caption: The studio in the afternoon.
    src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/fd5a4313-345b-40d9-d9c6-b1a9227b7900/full
  link:
    href: https://theadjacency.com/subscribe
    label: Read the field notes
    category: jobs
  ctaLabel: Read more
title: Dispatch
```

**Weekly review issue**

```yaml
job:
  title: Field Notes
  company: Example Company
  reference: Example Reference
  department: Example Department
  team: Example Team
  facts:
    - label: Read the field notes
      value: Example Value
  mission: Example Mission
  assignment: Example Assignment
  compensation: Example Compensation
  link:
    href: https://theadjacency.com/subscribe
    label: Read the field notes
    category: jobs
  ctaLabel: Read more
title: Weekly Review
```

### operatorContext

Configure operatorcontext in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `operatorContext` | Required | object | Required editorial explainer. Placement follows the template, independently of sponsor placement. |
| `operatorContext.heading` | Required | string | Length 1–unlimited. |
| `operatorContext.paragraphs` | Required | array | Items 1–unlimited. |
| `operatorContext.paragraphs[]` | Array item | string | Length 1–unlimited. |
| `operatorContext.references` | Optional | array | — |
| `operatorContext.references[]` | Array item | object | — |
| `operatorContext.references[].text` | Required | string | Length 1–unlimited. |
| `operatorContext.references[].link` | Required | object | — |
| `operatorContext.references[].link.href` | Required | string | Pattern `^https://`. |
| `operatorContext.references[].link.label` | Required | string | Length 1–unlimited. |
| `operatorContext.references[].link.category` | Required | `"grounding"` | — |

**Example 1**

```yaml
operatorContext:
  heading: Example Heading
  paragraphs:
    - Example Paragraphs
```

**Example 2 with tracked link**

```yaml
operatorContext:
  heading: Example Heading
  paragraphs:
    - Example Paragraphs
  references:
    - text: Example Text
      link:
        href: https://nearfuturelaboratory.com/artifacts/food-drug-and-algorithm-administration/
        label: Read the field notes
        category: grounding
```

**Example 3 with tracked link**

```yaml
operatorContext:
  heading: Field Notes
  paragraphs:
    - Example Paragraphs
  references:
    - text: Example Text
      link:
        href: https://nearfuturelaboratory.com/artifacts/food-drug-and-algorithm-administration/
        label: Read the field notes
        category: grounding
```

### footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footer` | Required | object | — |
| `footer.identity` | Required | string | Publication footer identity linked to https://theadjacency.com/subscribe. Length 1–unlimited. |
| `footer.address` | Optional | string | Length 1–unlimited. |
| `footer.unsubscribeLink` | Optional | string | Default `"[unsubscribe]"`. Pattern `^(\[unsubscribe\]\|https://)`. |
| `footer.footerCta` | Required | object | — |
| `footer.footerCta.enabled` | Required | `false` | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
footer:
  identity: Publication footer identity linked to https://theadjacency.com/subscribe.
  footerCta:
    enabled: false
title: Field Notes
```

**Dispatch issue**

```yaml
footer:
  identity: Publication footer identity linked to https://theadjacency.com/subscribe.
  address: © 2025 Your Company<br>City, State<br>Country
  unsubscribeLink: "[unsubscribe]"
  footerCta:
    enabled: false
title: Dispatch
```

**Weekly review issue**

```yaml
footer:
  identity: Publication footer identity linked to https://theadjacency.com/subscribe.
  footerCta:
    enabled: false
title: Weekly Review
```

### share

Configure share in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `share` | Required | object | — |
| `share.enabled` | Required | boolean | Default `true`. |
| `share.heading` | Required | string | Default `"Share this"`. Length 1–unlimited. |
| `share.text` | Required | string | Length 1–unlimited. |
| `share.buttonLabel` | Required | string | Default `"Share by email"`. Length 1–unlimited. |
| `share.subject` | Required | string | Length 1–unlimited. |
| `share.message` | Required | string | Length 1–unlimited. |
| `share.emailHref` | Build-supplied | string | Build-generated mailto URI from subject, message, and job.link. Pruned before schema validation and authoring export. |

**Example 1**

```yaml
share:
  enabled: true
  heading: Share this
  text: Example Text
  buttonLabel: Share by email
  subject: Example Subject
  message: Example Message
```

**Example 2**

```yaml
share:
  enabled: false
  heading: Share this
  text: Example Text
  buttonLabel: Share by email
  subject: Example Subject
  message: Example Message
```

**Example 3**

```yaml
share:
  enabled: true
  heading: Field Notes
  text: Example Text
  buttonLabel: Share by email
  subject: Example Subject
  message: Example Message
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `publicationMode` | Required | `"campaign"` | — |
| `title` | Required | string | Length 1–unlimited. |
| `preheader` | Required | string | Length 1–unlimited. |
| `greeting` | Required | string | Length 1–unlimited. |
| `followUp` | Required | string | Length 1–unlimited. |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
publicationMode: campaign
title: Field Notes
preheader: Short preview text that appears in email clients
greeting: Example Greeting
followUp: Example Follow up
```

**Dispatch issue**

```yaml
publicationMode: campaign
title: Dispatch
preheader: Short preview text that appears in email clients
greeting: Example Greeting
followUp: Example Follow up
```

**Weekly review issue**

```yaml
publicationMode: campaign
title: Weekly Review
preheader: Short preview text that appears in email clients
greeting: Example Greeting
followUp: Example Follow up
```

<!-- section-reference:end -->
