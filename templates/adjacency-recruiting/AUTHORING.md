# Adjacency recruiting email

Turn a corpus job into a recruiter-led email, followed by an editorial explainer and a share action. The recruiting message and any advertisement maintain their institutional voices. The explainer explicitly steps outside that world to help the reader understand the premise and examine its implications.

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

## Company branding requirement

New employer emails require the hiring company’s hosted logo and a design aligned with its own style, voice, and character. This FDAA-era layout is a reference content contract, not a universal design. A logo-and-color swap is insufficient for a different employer. Use or create a company-specific canonical template and verify its logo, typography, section structure, and palette against the source employer. Google DeepMind uses [gdm-special-projects](../gdm-special-projects/AUTHORING.md). Optional illustrations may be omitted; the company logo may not be silently omitted. Older drafts without a company logo need a branding pass before reuse.

## Edit this email yourself

The source for the FDAA gallery example is [platform-counter-inference-analyst.email.md](/Users/julian/Code/nfl-editorial/emails/jobs/fdaa/platform-counter-inference-analyst/platform-counter-inference-analyst.email.md). Open that file in a text editor and type your changes. You do not need to edit HTML or run the skill to change the wording. The gallery preview is read-only; it has no text-editing form and does not save browser edits.

This is a Markdown file whose email content lives in YAML frontmatter, between the opening and closing `---` lines. The template reads those named fields; free-form Markdown below the closing `---` is not used by this template. Keep indentation and field names intact. Use spaces instead of tabs. Text under `>-` can run across multiple indented lines and renders as one paragraph.

| What you want to change | Field to edit |
| --- | --- |
| Inbox preview | `preheader` |
| Greeting and opening copy | `greeting`, `introduction` |
| Role details and requisition button | `job`, including `job.ctaLabel` |
| Hiring-company logo | `companyLogo` |
| Duties and qualifications | `sections` entries with `type: recruiting-list` |
| Inline field imagery | `sections` entries with `type: recruiting-image` |
| Explainer | `operatorContext.heading`, `operatorContext.paragraphs` |
| Share panel wording | `share.heading`, `share.text`, `share.buttonLabel` |
| Message opened in the reader’s mail app | `share.subject`, `share.message` |
| Sponsor selection and position | Ad block `items[0].adId` and `placement` |

For example, replace the existing share fields with your own text:

```yaml
share:
  enabled: true
  heading: Share this
  text: Know someone who would be interested in this role?
  buttonLabel: Share by email
  subject: 'From The Adjacency: Platform Counter-Inference Analyst'
  message: 'I thought you might find this requisition interesting:'
```

Save, then run these commands from `/Users/julian/Code/nfl-editorial` to rebuild the FDAA email:

```sh
npm run mail:build:job-email -- fdaa/platform-counter-inference-analyst
```

From nfl-maizzle-mail, run `npm run gallery:build -- --template=adjacency-recruiting`, then reload the browser preview. If the gallery is not running, start `npm run gallery -- --port=4319`, then open `http://127.0.0.1:4319/previews/adjacency-recruiting/preview.html`. The compiled email is `nfl-editorial/emails/jobs/fdaa/platform-counter-inference-analyst/platform-counter-inference-analyst.html`, beside its Markdown. These commands build and preview; they do not send email. A failed validation should be corrected in the source before using the output.

For a new job or separate dispatch, create `nfl-editorial/emails/jobs/<company>/<job-id>/<job-id>.email.md`, select its employer-specific template, and build with `npm run mail:build:job-email -- <company>/<job-id>` from editorial. Subsequent edits belong in that same file. Generated HTML and manifests stay beside it and are ignored by Git. Maizzle stores rendering infrastructure and disposable gallery previews. Gallery sample entries use `editorial:jobs/<company>/<job-id>/<job-id>.email.md` to read the authoritative source. See [the workflow](/Users/julian/Code/nfl-editorial/emails/README.md).

You can also request edits conversationally: `$adjacency-job-email Revise the FDAA email: change the share heading to “Pass this along”, shorten the introduction, and rebuild the preview.` Codex edits the source and runs the build. For a separate dispatch, include its content file path. Review and edit the source as often as needed before dispatch is requested.

Visual styling lives in `components/Share.html` and the other template components. The Adjacency masthead, recruiter signature, and publication footer link to `https://theadjacency.com/subscribe`. The share button opens a mail composer containing the public job link. Do not edit generated HTML, `data/newsletter.json`, or `share.emailHref` to make lasting copy changes; rebuilding replaces generated values. Changes to the original corpus job do not automatically rewrite an existing email adaptation.

## Content order

1. Recruiter identity and introduction.
2. Role, full-width hero, facts, inline field imagery, duties, qualifications, compensation, and follow-up.
3. Required “What’s going on here?” editorial explainer and optional reference links.
4. Share this, followed by the delivery footer.

Sponsor messages are optional and independently positioned at the boundaries described below. They can appear before, within, or after the recruiting material, or beside the explainer and sharing sections. Keep each sponsor message separate from surrounding prose. Sponsor placement does not determine explainer placement; the current template places the explainer below the recruiting message.

## Author-owned fields

Copy the editorial FDAA email.md into a new editorial email folder, then replace its content. Keep template: adjacency-recruiting and publicationMode: campaign. Read newsletter.schema.json for the current contract.

- companyLogo: hosted hiring-company logo, descriptive alt text, and original width/height. The masthead preserves the complete mark on a white field.
- recruiter: name, desk, and signature; visible copy, separate from delivery headers.
- greeting and introduction: personal or list-appropriate outreach. Do not claim knowledge of a candidate that the operator has not supplied.
- job: source title, company, reference, team, department, labeled facts, mission, assignment, compensation, and CTA label. Preserve material appointment conditions. The FDAA example retains the 70-hour week and Tessier-Ashpool assignment.
- job.image: optional Photarium src, alt, original width/height, and optional caption. The renderer displays the full image at its natural ratio. Never store content images in this repository.
- job.link: tracked object with href, label, and category: jobs. Use the verified published requisition URL under https://theadjacency.com/. The build converts tracked objects into URL strings and enriches rendered anchors.
- sections: recruiting-list sections with title and items containing text, recruiting-image sections, plus optional ad-block sections described below.
- followUp: outreach appropriate to the sender's actual reply handling.
- operatorContext: required heading and paragraphs explaining what the artifact is, what premise it explores, and what the reader can examine through it. Adapt the source job's explainer where available. Keep factual references accurate; do not invent source claims. Optional references contain text and a tracked link with href, label, and category: grounding.
- share: enabled, heading, text, buttonLabel, subject, and message. The build appends job.link to the message and generates a properly encoded mailto link. Set enabled: false to hide the component when explicitly requested.
- footer: identity, optional address and unsubscribeLink; keep footerCta.enabled false. List delivery uses [unsubscribe], resolved by the sender. Individual correspondence may omit it where appropriate.

The explainer is now standard for this email format. Its presence does not authorize changing the job, recruiter introduction, ad, captions, or linked destination into explanatory copy. Keep those artifacts intact. Source grounding IDs, when cited, must be canonical digest IDs; do not substitute signal IDs.

## Inline field imagery

Use `recruiting-image` entries in `sections` when the source job contains hosted images that belong between duty, qualification, or condition blocks. The renderer displays each image once at full email width with automatic height; it does not crop, mask, or pad the image. Supply the Photarium URL, accurate visible-scene alt text, and original dimensions.

Alt text describes the visible image for accessibility. Captions are optional editorial copy. Use a caption for in-world atmosphere or useful context that cannot be inferred from the image, such as a location or time. Do not repeat the visible scene or explain the image. Omit the field when it adds nothing; the renderer removes the caption row and its spacing. A locator such as `FDAA field headquarters, Kansas City, Missouri` is appropriate because the location is not apparent from the photograph.

```yaml
sections:
  - type: recruiting-image
    src: https://imagedelivery.net/ACCOUNT/IMAGE/full?format=webp
    alt: A field agent seats a diagnostic instrument against a server rack.
    width: 1983
    height: 793
```

## Optional ads from ads.json

Add one section per sponsor message. Choose its placement independently for each email; no single ad location is mandatory. A heading appears only when the ad-block explicitly includes `label`; omit it for no heading. There is no default SPONSOR label.

```yaml
sections:
  - type: recruiting-list
    title: What you would work on
    items:
      - text: A selected duty from the source requisition.
  - type: ad-block
    placement: after-role
    label: SPONSOR
    items:
      - adId: fluke-turing-clamp-4x5-01
```

The shared hydrator loads image, alt text, copy, sponsor, label, and any links from nfl-editorial/src/content/ads.json. Each block accepts exactly one adId. Unknown IDs fail. Do not paste ad media URLs or rewrite inventory copy in the email source. Ads with no inventory destination remain unlinked; no destination is invented. Omit the block to omit the ad and its spacing. Images remain full-width with natural height.

### Sponsor placement

| placement | Position |
| --- | --- |
| top | Below the masthead, before the greeting |
| after-introduction | After the recruiter’s introduction |
| after-role | After the role image, facts, and first requisition button |
| after-assignment | After the assignment summary |
| inline | In sections array order, between individual recruiting lists |
| after-lists | After all duty and qualification lists |
| after-compensation | After salary and benefits |
| after-recruiting | After the recruiter’s follow-up and signature |
| after-explainer | After the editorial explainer |
| after-share | After sharing, before the footer |

Omitting placement preserves after-recruiting for older sources. New emails should specify it deliberately. Multiple ads at the same placement retain source order. Each ad renders once. To place a sponsor between duties and qualifications, set placement: inline and put that ad-block between the two recruiting-list entries in sections. Moving the ad in sections alone does not move a named-placement ad.

The FDAA sample demonstrates after-role. This is an editable example, not a default for future jobs. Omit the ad-block for no sponsor message. Ad images are complete artifacts; do not split them or place a sponsor inside a paragraph or image.

## Explainer and sharing example

```yaml
operatorContext:
  heading: What’s going on here?
  paragraphs:
    - This is a design-fiction job requisition from The Adjacency.
    - Explain the particular premise and the responsibilities it raises.
share:
  enabled: true
  heading: Share this
  text: Send this requisition to someone working on related questions.
  buttonLabel: Share by email
  subject: A job from The Adjacency
  message: "I thought you might find this requisition interesting:"
```

Quote YAML values containing colons when authoring by hand. Share-by-email opens the reader's mail client with the public requisition URL. It does not send a message, forward the delivered email, or include subscriber identifiers or unsubscribe links. share.emailHref is build-owned and is removed before schema validation and authoring export; do not author it.

## Source and delivery boundaries

The FDAA sample adapts nfl-editorial/src/content/jobs/fdaa/platform-counter-inference-analyst.mdx. Its editorial note adapts popupExplainerText; its reference link points to the source's earlier FDAA artifact. The note does not repeat the source's news/legal claim without verifying it. The ad is fluke-turing-clamp-4x5-01. Remove its section for a version without advertising.

Template fields are plain text except URLs and the HTML supplied by the trusted ad inventory. No public-issue archive URL is inferred. From, Reply-To, recipient selection, and tracking policy belong to the dispatch system. Building, previewing, and opening a mailto link do not authorize dispatch.

## Verification

Prefer the Maizzle MCP validate_newsletter_markdown and build_campaign_email tools with an explicit source path, template, and output directory. Shell fallback from nfl-maizzle-mail:

```sh
node --test tests/newsletter-core/adjacency-recruiting.test.mjs tests/newsletter-core/template-schema-contract.test.mjs
node scripts/build-newsletter.mjs /Users/julian/Code/nfl-editorial/emails/jobs/fdaa/platform-counter-inference-analyst/platform-counter-inference-analyst.email.md platform-counter-inference-analyst --output-dir=/Users/julian/Code/nfl-editorial/emails/jobs/fdaa/platform-counter-inference-analyst --no-open --strict-schema
npm run gallery:build -- --template=adjacency-recruiting
npm run gallery
```

Inspect final HTML, link/content-slot manifests, complete images, the explainer boundary, the decoded share URL, and desktop/mobile layouts. Canonical outputs live beside the editorial email.md. Maizzle build_production/ and build_template_gallery/ are disposable build locations. Browser review does not establish inbox-client compatibility. A test send is a separate dispatch action.
