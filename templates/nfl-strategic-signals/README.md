# nfl-strategic-signals template

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`signal`](#signal)
- [`share_this`](#share_this)
- [`community`](#community)
- [`email_footer`](#email_footer)
- [`ad-block`](#ad-block)
- [`Issue settings`](#issue-settings)

### `signal`

Describe a reported change, why it matters, and the source. Keep supporting details and any caveat with that signal.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"signal"` | — |
| `title` | Required | string | Pattern `\S`. |
| `category` | Optional | string | Pattern `\S`. |
| `signalDate` | Optional | string | Format `date`. |
| `whatChanged` | Required | string | Reported change. Use plain text and blank lines between paragraphs. Pattern `\S`. |
| `details` | Optional | array | Optional bullets that belong to the reported change. Items 1–unlimited. |
| `details[]` | Array item | string | Pattern `\S`. |
| `whyItMatters` | Required | string | The editor's interpretation, introduced by a visible label. Pattern `\S`. |
| `caveat` | Optional | string | Pattern `\S`. |
| `link` | Required | object | — |
| `link.href` | Required | string | Format `uri`. Pattern `^https://`. |
| `link.label` | Required | string | Pattern `\S`. |
| `link.category` | Required | string | Pattern `^[a-z0-9]+(?:-[a-z0-9]+)*$`. |
| `linkText` | Required | string | Pattern `\S`. |
| `signalPresentation` | Build-supplied | object | — |

**Example 1 with tracked link**

```yaml
sections:
  - type: signal
    title: Field Notes
    whatChanged: Cloudflare traced the November 18 outage to a configuration file that exceeded a size limit.
    whyItMatters: A routine change can affect unrelated sites when their providers share a dependency.
    link:
      href: https://blog.cloudflare.com/18-november-2025-outage/
      label: Cloudflare | incident report
      category: infrastructure
    linkText: Read Cloudflare's incident report
```

**Example 2 with tracked link**

```yaml
sections:
  - type: signal
    title: Cloudflare reports what caused its November outage
    whatChanged: Cloudflare traced the November 18 outage to a configuration file that exceeded a size limit.
    whyItMatters: A routine change can affect unrelated sites when their providers share a dependency.
    link:
      href: https://blog.cloudflare.com/18-november-2025-outage/
      label: Cloudflare | incident report
      category: infrastructure
    linkText: Read Cloudflare's incident report
```

**Example 3 with tracked link**

```yaml
sections:
  - type: signal
    title: Cloudflare reports what caused its November outage
    category: Infrastructure
    signalDate: 2025-11-18
    whatChanged: Cloudflare traced the November 18 outage to a configuration file that exceeded a size limit.
    details:
      - Field Notes
    whyItMatters: A routine change can affect unrelated sites when their providers share a dependency.
    caveat: Field Notes
    link:
      href: https://blog.cloudflare.com/18-november-2025-outage/
      label: Cloudflare | incident report
      category: infrastructure
    linkText: Read Cloudflare's incident report
```

### `share_this`

Place the sharing callout after editorial content. A managed public issue uses its registered View Online destination.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"share_this"` | — |
| `shareUrl` | Build-supplied | object | — |
| `shareUrl.href` | Compatibility | string | Format `uri`. Pattern `^https://`. |
| `shareUrl.label` | Compatibility | string | Pattern `\S`. |
| `shareUrl.category` | Compatibility | string | Pattern `^[a-z0-9]+(?:-[a-z0-9]+)*$`. |
| `emailHref` | Build-supplied | string | — |
| `sharePresentation` | Build-supplied | object | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
sections:
  - type: share_this
title: Field Notes
webPublicationStatus: draft
```

**Dispatch issue**

```yaml
sections:
  - type: share_this
title: Dispatch
webPublicationStatus: published
publicationMode: public-issue
```

**Weekly review issue**

```yaml
sections:
  - type: share_this
title: Weekly Review
webPublicationStatus: draft
publicationMode: campaign
```

### `community`

Place the build-supplied community callout after the editorial signals and before the legal footer.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"community"` | — |
| `link` | Build-supplied | object | — |
| `link.href` | Compatibility | string | Format `uri`. Pattern `^https://`. |
| `link.label` | Compatibility | string | Pattern `\S`. |
| `link.category` | Compatibility | string | Pattern `^[a-z0-9]+(?:-[a-z0-9]+)*$`. |
| `communityPresentation` | Build-supplied | object | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
sections:
  - type: community
title: Field Notes
webPublicationStatus: draft
```

**Dispatch issue**

```yaml
sections:
  - type: community
title: Dispatch
webPublicationStatus: published
publicationMode: public-issue
```

**Weekly review issue**

```yaml
sections:
  - type: community
title: Weekly Review
webPublicationStatus: draft
publicationMode: campaign
```

### `email_footer`

Place the legal and service footer at the end of the issue. In Strategic Signals, the build supplies the copy and links.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"email_footer"` | — |
| `footerPresentation` | Build-supplied | object | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
sections:
  - type: email_footer
title: Field Notes
webPublicationStatus: draft
```

**Dispatch issue**

```yaml
sections:
  - type: email_footer
title: Dispatch
webPublicationStatus: published
publicationMode: public-issue
```

**Weekly review issue**

```yaml
sections:
  - type: email_footer
title: Weekly Review
webPublicationStatus: draft
publicationMode: campaign
```

### `ad-block`

Insert a standalone ad from Editorial inventory. Supply an existing `adId`; the build supplies the artwork, destination, and available copy.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"ad-block"` | — |
| `show_bottom_rule` | Optional | boolean | Default `true`. |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].adId` | Required | string | Editorial inventory ID. An optional inventory endorsement appears above the original ad image and in the plain-text alternative. Pattern `^[a-z0-9][a-z0-9._-]*$`. |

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
    items:
      - adId: the-manual-pb-interstitial-01
```

**Example 5 with divider settings**

```yaml
sections:
  - type: ad-block
    items:
      - adId: the-manual-pb-interstitial-01
    show_bottom_rule: false
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `publicationMode` | Optional | `"public-issue"`, `"campaign"` | Public issue builds require a verified registry URL. Campaign mode produces a private controlled-test build without public issue navigation. |
| `issueId` | Required | string | Stable issue identifier. Match the Markdown filename to it. Pattern `^[a-z0-9]+(?:-[a-z0-9]+)*-y[0-9]{2}$`. |
| `issueNumber` | Required | integer | Range 1–open. |
| `title` | Required | string | Email subject and browser title. Pattern `\S`. Length 1–120. |
| `preheader` | Required | string | Pattern `\S`. Length 1–180. |
| `pubDate` | Required | string | Format `date`. |
| `coverageStart` | Required | string | Format `date`. |
| `coverageEnd` | Required | string | Format `date`. |
| `webPublicationStatus` | Required | `"draft"`, `"published"` | Default `"draft"`. |
| `newsletterFormat` | Optional | `"discovery"` | Optional Backoffice archive classification. |
| `sectionStylesFile` | Optional | `"templates/nfl-strategic-signals/section-styles.json"` | — |

**Example 1**

```yaml
issueId: signals-w47-y25
issueNumber: 1
title: Strategic Signals No. 1
preheader: A short account of a change worth following.
pubDate: 2025-11-21
coverageStart: 2025-11-17
coverageEnd: 2025-11-21
webPublicationStatus: draft
```

**Example 2**

```yaml
issueId: signals-w47-y25
issueNumber: 1
title: Strategic Signals No. 1
preheader: A short account of a change worth following.
pubDate: 2025-11-21
coverageStart: 2025-11-17
coverageEnd: 2025-11-21
webPublicationStatus: draft
newsletterFormat: discovery
sectionStylesFile: templates/nfl-strategic-signals/section-styles.json
```

**Example 3**

```yaml
publicationMode: public-issue
issueId: signals-w47-y25
issueNumber: 1
title: Strategic Signals No. 1
preheader: A short account of a change worth following.
pubDate: 2025-11-21
coverageStart: 2025-11-17
coverageEnd: 2025-11-21
webPublicationStatus: draft
newsletterFormat: discovery
sectionStylesFile: templates/nfl-strategic-signals/section-styles.json
```

<!-- section-reference:end -->
