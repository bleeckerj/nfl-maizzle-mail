# Solar

Choose `solar` in Backoffice with `campaign_email_start`. Edit the generated Markdown in `email-campaigns/<slug>.md`. The title appears in the yellow header. The preheader supplies the inbox preview. To show “View online”, add `online_url` beside `preheader` and supply the full URL of an existing web version. Omit it or leave it blank to hide the row.

## Sections

Use any combination of these sections in any order. Repeat a section to use it again. Only calendar events require a section title. The default starter includes one text section.

| Type | What to edit |
| --- | --- |
| `single-column` | Give each item a `description`. Omit the section title for a short quip. |
| `feature` | Give each item an `image`, a `description` and an optional `title`. The text moves below the image on phones. |
| `image` | Give each item an `image` with a hosted `src`, descriptive `alt` and optional `caption` and `link`. Features use the same image fields. |
| `inline_cta` | Edit `primaryAction.label` and `primaryAction.url`. An optional `statement` appears above the button. |
| `ad-block` | Add one or more items with just an `adId` from Editorial. Set `show_bottom_rule` to true for a divider. |
| `short-take` | Supply one item with a `shortTakeId` from Editorial. Repeat the section for another Short Take. |
| `aesthetically-pleasing` | Give each item an `image` with `src`, `alt` and optional `caption`. Add `title`, `description`, `link` and `readMoreText` to the item as needed. The section heading uses `title`, then `section_label`. Omit both to show the image without a heading. |
| `calendar_event` | Set `title`, a quoted `startsAt` with a UTC offset, `timezone` such as `America/Los_Angeles`, and `durationMinutes`. Optional fields include `location`, `description`, `url` and `eventLabel` for an RSVP link. |

Short Takes use the saved image, typography, copy and destination from Editorial. To change the type for one item, set any of `headlineFontSize`, `headlineLineHeight`, `bodyFontSize` and `bodyLineHeight` in pixels, for example `18px`.

A standalone calendar section opens a prefilled Google Calendar event. The build also writes an iCalendar file alongside the campaign under `calendar/`. To link to a hosted .ics file or another calendar service, supply `calendarLink` and an optional `calendarLabel`. Use a unique `id` for each event when repeating an event title. Building the email sends no invitations.

For a button, use a URL or a tracked link with an explicit label and category.

```yaml
- type: inline_cta
  primaryAction:
    label: Browse software
    url:
      href: https://nearfuturelaboratory.com/software/
      label: Software catalog
      category: software
```

Keep the address and `footer.unsubscribeLink: "[unsubscribe]"` in the starter. Maizzle supplies the ad artwork and copy, styles, link metadata and output manifests. The sending platform replaces the unsubscribe placeholder.

## Build and check

In Backoffice run `npm run build:campaign -- <slug> --template=solar --no-open`. Check the rendered HTML, links and images. The build leaves the audience and delivery settings alone.

In the Maizzle checkout run `node --test tests/newsletter-core/solar.test.mjs` to check starter generation, rendering and alignment. Use `node scripts/generate-skeleton-from-schema.mjs --template solar --items-per-section 1 --sections single-column feature image inline_cta ad-block short-take aesthetically-pleasing calendar_event` to inspect all section fields. Replace example content, registry IDs and image URLs before use.
