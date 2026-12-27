# Google DeepMind Special Projects email

This employer-specific template uses a white logo masthead, light sans-serif role heading, introductory letter, gray appointment summary, plain sections, and an understated referral link. Google colors appear in a thin accent rule. Large colored panels and the FDAA layout are excluded from this treatment.

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`recruiting-list`](#recruiting-list)
- [`ad-block`](#ad-block)
- [`recruiter`](#recruiter)
- [`introduction`](#introduction)
- [`job`](#job)
- [`operatorContext`](#operatorcontext)
- [`footer`](#footer)
- [`share`](#share)
- [`companyLogo`](#companylogo)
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

### recruiter

Configure recruiter in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `recruiter` | Required | object | — |
| `recruiter.name` | Required | string | Hiring organization identity in the signature; the hosted company logo leads the masthead. Length 1–unlimited. |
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
| `job.image.width` | Optional | integer | Range 1–open. |
| `job.image.height` | Optional | integer | Range 1–open. |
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
| `operatorContext` | Required | object | Required operator explainer, visually separate after the recruiting message. |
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

### companyLogo

Configure companylogo in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `companyLogo` | Required | object | Required complete company wordmark. Hosted PNG rendition preferred for email; preserve natural aspect ratio. |
| `companyLogo.src` | Required | string | Pattern `^https://imagedelivery\.net/`. |
| `companyLogo.alt` | Required | string | Length 1–unlimited. |
| `companyLogo.width` | Required | integer | Range 1–open. |
| `companyLogo.height` | Required | integer | Range 1–open. |

**Example 1**

```yaml
companyLogo:
  src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/1c9b8ab8-1efb-4c0b-9b91-8c92e122ea00/public?format=png
  alt: Field Notes
  width: 600
  height: 400
```

**Example 2**

```yaml
companyLogo:
  src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/1c9b8ab8-1efb-4c0b-9b91-8c92e122ea00/public?format=png
  alt: Image description for accessibility
  width: 600
  height: 400
```

**Example 3**

```yaml
companyLogo:
  src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/1c9b8ab8-1efb-4c0b-9b91-8c92e122ea00/public?format=png
  alt: A drafting table beside an open studio window.
  width: 600
  height: 400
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

## Editable source

Edit `/Users/julian/Code/nfl-editorial/emails/jobs/google-deepmind/gdm-expeditionary-engineering/gdm-expeditionary-engineering.email.md`. Keep `template: gdm-special-projects` and `publicationMode: campaign`. All copy remains in YAML frontmatter. The source job is `nfl-editorial/src/content/jobs/google-deepmind/research-engineer-special-projects-expeditionary-engineering.mdx`.

`companyLogo` is required: `src`, `alt`, original `width`, and original `height`. Use the complete hosted mark. The GDM source SVG is Photarium `fe30ce2f-0964-4781-b037-42e404cffa00`; its linked raster is `1c9b8ab8-1efb-4c0b-9b91-8c92e122ea00`, 512 × 119. The email requests the raster’s PNG rendition. The wordmark displays at 280px desktop and 240px mobile, preserving its natural ratio and clear space. This is intentional logo sizing, separate from content-image presentation.

Typography and neutral colors follow `nfl-editorial/src/styles/jobs.googledeepmindish.css`. The source Google Sans font has Arial/Helvetica fallbacks for email clients. The hiring institution leads the masthead and signature; The Adjacency appears in the editorial note and subscription footer. Preserve the gently unusual cover letter without changing source job facts.

Use the shared [field and editing guide](../adjacency-recruiting/AUTHORING.md) for job fields, explainer, share text, and ads. This template has its own schema. Sponsors use the same placement names; here `after-role` follows the opening role brief, `after-introduction` follows the signed letter, and `after-assignment` follows the appointment summary. Inline ads follow list order. Sponsors are optional; company branding is required.

## Build and preview

Build from `/Users/julian/Code/nfl-editorial`:

```sh
npm run mail:build:job-email -- google-deepmind/gdm-expeditionary-engineering
```

The canonical HTML is `nfl-editorial/emails/jobs/google-deepmind/gdm-expeditionary-engineering/gdm-expeditionary-engineering.html`, beside its Markdown. From nfl-maizzle-mail, run `npm run gallery:build -- --template=gdm-special-projects` to refresh the gallery cache. With the existing gallery running on port 4319, open `http://127.0.0.1:4319/previews/gdm-special-projects/preview.html`. The gallery reads this same editable draft. Build output is disposable; edit the source and rebuild. Nothing in these commands sends email.

Check desktop and mobile logo visibility, complete role text, company-specific hierarchy, public job destination, share composer content, and tracking conflicts. Browser verification does not establish inbox compatibility. The source lists both Venice Beach and Mountain View; this draft preserves both pending author clarification.

## Optional atmosphere banner

Add `image` inside `job` using only a hosted image URL and alt text:

```yaml
  image:
    src: https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/YOUR-IMAGE-ID/full
    alt: Describe the visible scene.
```

`width`, `height`, and `caption` are optional. The banner displays at full email width with automatic height, preserving the complete image. Omit `caption` for atmosphere imagery; the renderer omits the caption row and its spacing. A supplied caption appears below the image. The banner follows the role brief and precedes the recruiting letter. The required company-logo dimensions are unchanged.

## Sponsor ads and editing walkthrough

The complete [editorial authoring guide](../../../nfl-editorial/emails/README.md#gdm-atmosphere-banner) documents banner insertion, every GDM sponsor position, inline and multiple sponsors, and canonical versus gallery rebuilds. From this template directory, the sibling editorial guide is also available at `/Users/julian/Code/nfl-editorial/emails/README.md`.

Add an entry to the existing `sections` array:

```yaml
  - type: ad-block
    placement: after-introduction
    label: SPONSOR
    items:
      - adId: fluke-turing-clamp-4x5-01
```

Use one inventory ID per block and separate blocks for multiple ads. `after-introduction` follows the signed letter. `after-role` follows the optional banner. `inline` inserts an ad among recruiting lists in array order; all named placements use template boundaries. Omit a block to remove its ad. Inventory hydration supplies the copy, image, and destination at build time. An ad's image keeps its full natural composition, including portrait formats. Banner fields do not configure sponsor ads.

Rebuild the canonical email after edits, then rebuild the gallery sample and reload the preview. Neither operation sends mail. Changes to the shared inventory affect subsequent builds of every email using that ad ID.

Recruiting sponsor placements reuse `templates/dense-discovery/components/AdBlock.html`, the same component included by dense-discovery. Its existing card markup controls the border, image padding, copy, sponsor/CTA footer, and snapshot handling. The recruiting wrapper adds an optional explicitly authored `label` heading and 40px desktop / 24px mobile side gutters. Do not create a separate recruiting ad-card structure. Banner images remain independent.

The editorial wrapper names HTML and manifests after the email-folder identifier supplied to the command. Successful builds open the resulting HTML through the operating system by default; use `--no-open` to suppress the preview. `--open` remains a compatibility alias. Build-only `--dry-run` prints the plan without building or opening. Generic `email.html` files from earlier builds are legacy output. Gallery previews keep their separate `preview.html` name.

The editorial job-email command accepts `send-test` or `--send-test` to reuse the same Maizzle SES helper as nfl-backoffice newsletter tests. Sending follows a successful build and uses the configured Maizzle `.env` sender and test recipients. `send-test --dry-run` builds and validates without opening or sending. The subject uses source `subject`, then `title`, then the job ID. See the editorial email guide for command examples and configuration ownership. Do not invoke a live test merely to validate implementation.
