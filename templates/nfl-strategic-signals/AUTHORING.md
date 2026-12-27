# Strategic Signals

Strategic Signals opens with a Near Future Laboratory masthead and the first signal. Edit one Markdown file to change both the HTML and plain-text versions. The [sample issue](signals-w47-y25.md) has three signals and one Editorial ad.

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

## Start an issue

From `/Users/julian/Code/nfl-maizzle-mail`, choose the new issue ID and generate its starter from the current schema.

```sh
signals_issue_id=signals-w49-y26
signals_drafts=output/strategic-signals/drafts
mkdir -p "$signals_drafts"
node scripts/generate-skeleton-from-schema.mjs --template nfl-strategic-signals --minimal --output "$signals_drafts/$signals_issue_id.md"
```

Update the starter's `issueId`, `issueNumber`, `title`, `preheader`, `pubDate`, `coverageStart`, and `coverageEnd`. Match `issueId` to the filename and enter the dates as quoted Pacific calendar dates in `YYYY-MM-DD` form. The title is the issue subject. Leave `webPublicationStatus: draft` through review.

Add a `signal` section for each selected item. Write the reported change in `whatChanged` and the interpretation in `whyItMatters`. Use a YAML block and blank lines for multiple paragraphs. Use `details` for bullets and `caveat` for an optional short watch point. Add the optional `category` and `signalDate` when they help the reader. Each signal needs an absolute HTTPS `link.href`, a tracking `link.label` and `link.category`, and a reader-facing `linkText`.

The first section is a signal. Keep one `share_this` and one `community` above the final `email_footer`. Place an optional ad where it should appear in the sequence.

```yaml
- type: ad-block
  items:
    - adId: sony-anthropic-oraculating-printer-alarm-clock-01
```

Choose an Editorial inventory ad with a title or descriptive alt text, useful copy, and a destination.

## Preview the pair

```sh
signals_source="$PWD/$signals_drafts/$signals_issue_id.md"
signals_preview=output/strategic-signals/previews/"$signals_issue_id"
npm run lint:content -- "$signals_source"
npm run build:newsletter -- "$signals_source" --preview --no-open --output-dir="$signals_preview"
```

The preview directory contains the HTML and text side by side, plus the link-tracking and content-slot manifests. Review existing templates and the Signals sample in the private gallery with `npm run gallery:build -- --template=nfl-strategic-signals`.

For an in-app browser preview of the new issue, serve just its paired files on the local network through Server Control. Reuse a suitable running instance and keep its existing deadline.

```sh
signals_review=output/strategic-signals/review/next
mkdir -p "$signals_review"
cp "$signals_preview/$signals_issue_id.html" "$signals_preview/$signals_issue_id.txt" "$signals_review/"
serverctl list --repo "$PWD"
serverctl start --name signals-issue-preview --repo "$PWD" --purpose "Review a private Strategic Signals draft" --owner codex-strategic-signals --origin agent --lifetime temporary-preview --url "http://127.0.0.1:4388/$signals_issue_id.html" -- /usr/bin/python3 -m http.server 4388 --bind 0.0.0.0 --directory "$PWD/$signals_review"
```

Open the HTML and text at `http://127.0.0.1:4388/<issue-id>.html` and `.txt`. Verify both routes and their hosted assets on the active LAN address before handing off the preview.

## Build and approve an inbox test

The clean test build uses the canonical builder in campaign mode. The Markdown stays a draft. The builder keeps the share callout and omits issue-link actions until the public issue has a verified destination.

```sh
signals_test=output/strategic-signals/inbox/"$signals_issue_id"
npm run build:newsletter -- "$signals_source" --publication-mode=campaign --no-open --output-dir="$signals_test"
```

Use the repository's approved `.env` configuration for `SES_FROM`, the single `SES_TO` test address, and AWS credentials or profile. Enter the same approved test address in the commands below. Use the issue title with the `[TEST]` prefix.

```sh
signals_test_to=reviewer@example.com
signals_test_subject='[TEST] Strategic Signals No. 2'
npm run send:test -- "$signals_test/$signals_issue_id.html" --text="$signals_test/$signals_issue_id.txt" --subject="$signals_test_subject" --to="$signals_test_to" --dry-run
```

The dry run checks the rendered destinations and images. It prepares two UTF-8 alternatives in one SES request and substitutes the same test unsubscribe target in both. That link opens a prefilled message to the configured sender. The reported SHA-256 covers both delivered bodies, the subject, and the addresses. With explicit approval for that revision and address, use the SHA-256 from the log.

```sh
signals_revision='paste the approved dry-run SHA-256 here'
npm run send:test -- "$signals_test/$signals_issue_id.html" --text="$signals_test/$signals_issue_id.txt" --subject="$signals_test_subject" --to="$signals_test_to" --revision="$signals_revision"
```

Retain the SES message ID and confirm receipt separately. Open the received message on a phone over cellular and on a second computer off the LAN. Check light and dark appearance, the full ad artwork and its alt text, source and community links, clipping, and sideways scroll. In the message source, look for `multipart/alternative`, `text/plain`, and `text/html`. Confirm that the test unsubscribe link opens a draft to the sender.

## Public issue and delivery handoff

The public email build requires `webPublicationStatus: published`, an active issue in Backoffice's generated publication manifest, and an exact reader URL from its sitemap. The builder verifies that reader page live and uses the exact URL for Open online and the encoded email-share action. The build owns those links, the Patreon route, and the footer. The canonical alternatives carry `[unsubscribe]` for the sending platform to replace.

Before a production send, obtain the current Backoffice build receipt and verify the production mailing address with the sender. In Peak, import the paired HTML and text into the intended message variant. Verify production link rewriting and the recipient-specific unsubscribe substitution in both alternatives. The direct SES test verifies the Maizzle output and the controlled inbox path.
