# Strategic Signals

Strategic Signals opens with a Near Future Laboratory masthead and the first signal. Edit one Markdown file to change both the HTML and plain-text versions. The [sample issue](signals-w47-y25.md) has three signals and one Editorial ad.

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
