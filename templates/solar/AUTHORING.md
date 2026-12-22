# Solar

Choose `solar` in Backoffice with `campaign_email_start`. Edit the generated Markdown in `email-campaigns/<slug>.md`. The title appears in the yellow header. The preheader supplies the inbox preview. To show “View online”, add `online_url` beside `preheader` and supply the full URL of an existing web version. Omit it or leave it blank to hide the row.

## Example layouts

Each link opens a complete Markdown source. The section order below runs from the yellow header to the standard footer. These are starting points. You can move, repeat or remove any block, keeping at least one.

| Start with | Sections in reading order | What changes on the page |
| --- | --- | --- |
| [Short note](examples/short-note.md) | `single-column` → `inline_cta` | One line of text and a button share the yellow background. No image or section heading is required. |
| [Image first](examples/image-first.md) | `image` → `inline_cta` | A full-width linked screenshot and caption come first. The button’s `statement` puts a sentence directly above the action. |
| [Two views](examples/two-views.md) | `feature` → `ad-block` → `feature` → `inline_cta` | Two image-and-text rows flank an interstitial ad. On phones the text follows its image. For uninterrupted rows, put both items in one `feature`. |
| [Event and reading](examples/event-and-reading.md) | `calendar_event` → `short-take` → `aesthetically-pleasing` | The event leads with a date, calendar button and separate event link. A Short Take follows. A linked photograph closes the email. |
| [All eight sections](examples/all-sections.md) | Text → image → button → ad → feature → event → Short Take → closing image | See every section together, or copy individual blocks from this file. |

The examples use existing FIT Preview screenshots, Editorial entries and an archived Office Hours event. Replace the event’s archive label, ID, title, subtitle, time, duration, time zone, location and links before reusing it. Check the ad and Short Take IDs against the current Editorial catalogs.

### Use a layout

1. Start a Solar campaign in Backoffice. In the generated `email-campaigns/<slug>.md`, replace the `sections:` list with one from an example. Keep the campaign’s own title, preheader, optional web URL and footer. To borrow one section, copy from its `- type:` line through the end of its indented fields.
2. Edit the YAML between the two `---` lines. Put the copy in each section’s fields. Quote values that contain a colon followed by a space. To add another text block, repeat the `single-column` section.
3. Check button labels, destination URLs, tracking labels, image descriptions and the unsubscribe placeholder. [Build and check](#build-and-check) the result before importing it into Soup-to-Nuts.

For a complete example you can edit directly, here is the [short note](examples/short-note.md).

```yaml
---
template: solar
publicationMode: campaign
title: What’s in that FIT file?
preheader: Select a ride in Finder. Press the spacebar. There it is.
sections:
  - type: single-column
    items:
      - description: 'Select a ride in Finder. Press the spacebar. There it is.'
  - type: inline_cta
    primaryAction:
      label: 'Try FIT Preview'
      url: https://nearfuturelaboratory.com/software/fit-preview/
footer:
  address: 'Near Future Laboratory, Venice Beach, California'
  unsubscribeLink: '[unsubscribe]'
---
```

### Choose an image treatment

| Type | Layout | Link field |
| --- | --- | --- |
| `image` | Full width, dark frame and shadow on yellow. The caption sits below the frame. | `items[].image.link` |
| `feature` | Framed image on the left, text on the right. The image takes 62% of the row and stacks above the text at 540 px and below. | `items[].image.link` |
| `aesthetically-pleasing` | Full width on white, without a frame. An optional section heading goes above the image. Item titles and text go below. | `items[].link` also supplies the destination for `readMoreText`. |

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

Short Takes use the saved image, copy and destination from Editorial. Solar defaults to a 24 px headline with 30 px line height and 16 px body text with 20 px line height. To change the type for one item, set any of `headlineFontSize`, `headlineLineHeight`, `bodyFontSize` and `bodyLineHeight` in pixels, for example `18px`.

A standalone calendar section opens a prefilled Google Calendar event. The build also writes an iCalendar file alongside the campaign under `calendar/`. To link to a hosted .ics file or another calendar service, supply `calendarLink` and an optional `calendarLabel`. Use a unique `id` for each event when repeating an event title. Building the email sends no invitations.

For a button, use a URL or a tracked link with an explicit label and category. Use `primaryAction.label` for the visible button text and `primaryAction.url.label` for the name in the tracking report.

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

In Backoffice run `npm run build:campaign -- <slug> --template=solar --no-open` using the filename without `.md`. To build an example in place, use the Maizzle `build_campaign_email` tool with the absolute example path as `content_md_path`, `template` set to `solar` and a separate `output_dir`. Building leaves the audience and delivery settings unchanged.

Review the email at desktop and phone widths. Check the header, optional View online row, section order, complete images, links, event time and footer. The build also produces a link tracking manifest and a content slot manifest. Edit the Markdown and rebuild whenever you change the content.

In the Maizzle checkout run `node --test tests/newsletter-core/solar.test.mjs` to check starter generation, rendering and alignment. Use `node scripts/generate-skeleton-from-schema.mjs --template solar --items-per-section 1 --sections single-column feature image inline_cta ad-block short-take aesthetically-pleasing calendar_event` to inspect all section fields. Replace example content, registry IDs and image URLs before use.
