# Solar

Choose `solar` in Backoffice with `campaign_email_start`. Edit the generated Markdown in `email-campaigns/<slug>.md`. The title appears in the yellow header. The preheader supplies the inbox preview. To show “View online”, add `online_url` beside `preheader` and supply the full URL of an existing web version. Omit it or leave it blank to hide the row.

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`short-take`](#short-take)
- [`aesthetically-pleasing`](#aesthetically-pleasing)
- [`calendar_event`](#calendar_event)
- [`single-column`](#single-column)
- [`feature`](#feature)
- [`image`](#image)
- [`inline_cta`](#inline_cta)
- [`ad-block`](#ad-block)
- [`footer`](#footer)
- [`Issue settings`](#issue-settings)

### `short-take`

Render a Short Take from its inventory reference. Keep overrides next to the item that names the `shortTakeId`.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"short-take"` | — |
| `items` | Required | array | Items 1–1. |
| `items[]` | Array item | object | — |
| `items[].shortTakeId` | Required | string | Pattern `\S`. Length 1–unlimited. |
| `items[].headlineFontSize` | Optional | string | Headline font size for this Short Take only. Omit to keep the template default. Pattern `^[1-9][0-9]*px$`. |
| `items[].headlineLineHeight` | Optional | string | Headline line height for this Short Take only. Omit to keep the template default. Pattern `^[1-9][0-9]*px$`. |
| `items[].bodyFontSize` | Optional | string | Body font size for this Short Take only. Omit to keep the template default. Default `"16px"`. Pattern `^[1-9][0-9]*px$`. |
| `items[].bodyLineHeight` | Optional | string | Body line height for this Short Take only. Omit to keep the template default. Default `"20px"`. Pattern `^[1-9][0-9]*px$`. |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
sections:
  - type: short-take
    items:
      - shortTakeId: handbook-of-homemade-compute
title: Field Notes
```

**Dispatch issue**

```yaml
sections:
  - type: short-take
    items:
      - shortTakeId: handbook-of-homemade-compute
        headlineFontSize: 26px
        headlineLineHeight: 32px
        bodyFontSize: 18px
        bodyLineHeight: 24px
title: Dispatch
```

**Weekly review issue**

```yaml
sections:
  - type: short-take
    items:
      - shortTakeId: handbook-of-homemade-compute
title: Weekly Review
```

### `aesthetically-pleasing`

Place an image-led interstitial or closing image. Use a caption for visible context and alt text for the image description.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"aesthetically-pleasing"` | — |
| `title` | Optional | string | Pattern `\S`. |
| `section_label` | Optional | string | — |
| `description` | Optional | string | Pattern `\S`. |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | `readMoreText` requires `link`. |
| `items[].image` | Required | object | — |
| `items[].image.src` | Required | string | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `items[].image.alt` | Required | string | Pattern `\S`. |
| `items[].image.caption` | Optional | string | — |
| `items[].title` | Optional | string | Pattern `\S`. |
| `items[].description` | Optional | string | Pattern `\S`. |
| `items[].link` | Optional | see alternatives / string / object | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `items[].link.href` | Required | string | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].readMoreText` | Optional | string | — |

**Example 1 with caption, tracked link**

```yaml
sections:
  - type: aesthetically-pleasing
    items:
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
        title: Section heading
        description: The first field trial begins in June.
        link:
          href: https://example.com/
          label: Link label
          category: software
        readMoreText: Read more
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
        title: Section heading
        description: The first field trial begins in June.
        link: https://example.com/
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
```

**Example 2 with caption, tracked link**

```yaml
sections:
  - type: aesthetically-pleasing
    title: Section heading
    section_label: Read the field notes
    description: The first field trial begins in June.
    items:
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
        title: Section heading
        description: The first field trial begins in June.
        link:
          href: https://example.com/
          label: Link label
          category: software
        readMoreText: Read more
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
        title: Section heading
        description: The first field trial begins in June.
        link: https://example.com/
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
```

**Example 3 with caption, tracked link**

```yaml
sections:
  - type: aesthetically-pleasing
    items:
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
        title: Section heading
        description: The first field trial begins in June.
        link:
          href: https://example.com/
          label: Link label
          category: software
        readMoreText: Read more
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
        title: Section heading
        description: The first field trial begins in June.
        link: https://example.com/
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
    title: Section heading
```

### `calendar_event`

Show an event card with its time, location, and calendar or RSVP action. Use a UTC offset and the actual event time zone where supported.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"calendar_event"` | — |
| `title` | Required | string | Pattern `\S`. |
| `id` | Optional | string | Pattern `^[a-z0-9-]+$`. |
| `eyebrow` | Optional | string | — |
| `subtitle` | Optional | string | — |
| `startsAt` | Required | string | Format `date-time`. Pattern `(Z\|[+-][0-9]{2}:[0-9]{2})$`. |
| `durationMinutes` | Required | integer | Range 1–open. |
| `timezone` | Required | string | Pattern `\S`. |
| `location` | Optional | string | — |
| `description` | Optional | string | Pattern `\S`. |
| `url` | Optional | see alternatives / string / object | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `url.href` | Required | string | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `url.label` | Optional | string | — |
| `url.category` | Optional | string | — |
| `eventLabel` | Optional | string | — |
| `calendarLink` | Optional | see alternatives / string / object | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `calendarLink.href` | Required | string | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `calendarLink.label` | Optional | string | — |
| `calendarLink.category` | Optional | string | — |
| `calendarLabel` | Optional | string | — |

**Example 1**

```yaml
sections:
  - type: calendar_event
    title: Section heading
    startsAt: 2027-01-15T10:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    id: calendar-event
    eyebrow: Event
    subtitle: Event subtitle
    location: Online
    description: The first field trial begins in June.
    url: https://example.com/
```

**Example 2**

```yaml
sections:
  - type: calendar_event
    title: Section heading
    id: calendar-event
    eyebrow: Event
    subtitle: Event subtitle
    startsAt: 2027-01-15T10:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    location: Online
    description: The first field trial begins in June.
    url:
      href: https://example.com/
      label: Link label
      category: software
    eventLabel: Read the field notes
    calendarLink:
      href: https://example.com/
      label: Link label
      category: software
    calendarLabel: Read the field notes
```

**Example 3**

```yaml
sections:
  - type: calendar_event
    title: Section heading
    startsAt: 2027-01-15T10:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    id: calendar-event
    eyebrow: Event
    subtitle: Event subtitle
    location: Online
    description: The first field trial begins in June.
    url:
      href: https://example.com/
      label: Link label
      category: software
    eventLabel: Read the field notes
    calendarLink: https://example.com/
```

### `single-column`

Stack items in one column. Place the heading, image, description, and destination on the relevant item where supported.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"single-column"` | — |
| `title` | Optional | string | Pattern `\S`. |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].description` | Required | string | Pattern `\S`. |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
sections:
  - type: single-column
    items:
      - description: The first field trial begins in June.
title: Field Notes
```

**Dispatch issue**

```yaml
sections:
  - type: single-column
    title: Section heading
    items:
      - description: The first field trial begins in June.
title: Dispatch
```

**Weekly review issue**

```yaml
sections:
  - type: single-column
    items:
      - description: The first field trial begins in June.
title: Weekly Review
```

### `feature`

Use this layout for a featured editorial or sponsored card. Keep the image and its alt text together.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"feature"` | — |
| `title` | Optional | string | Pattern `\S`. |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].image` | Required | object | — |
| `items[].image.src` | Required | string | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `items[].image.alt` | Required | string | Pattern `\S`. |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string / object | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `items[].image.link.href` | Required | string | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |
| `items[].title` | Optional | string | Pattern `\S`. |
| `items[].description` | Required | string | Pattern `\S`. |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
sections:
  - type: feature
    items:
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
          link:
            href: https://example.com/
            label: Image link
            category: software
        title: Section heading
        description: The first field trial begins in June.
      - image:
          src: https://example.com/
          alt: A drafting table beside an open studio window.
          caption: The studio in the afternoon.
          link: https://example.com/
        description: The first field trial begins in June.
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
          link:
            href: https://example.com/
            label: Image link
            category: software
        description: The first field trial begins in June.
title: Field Notes
```

**Dispatch issue**

```yaml
sections:
  - type: feature
    title: Section heading
    items:
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
          link:
            href: https://example.com/
            label: Image link
            category: software
        title: Section heading
        description: The first field trial begins in June.
      - image:
          src: https://example.com/
          alt: A drafting table beside an open studio window.
          caption: The studio in the afternoon.
          link: https://example.com/
        description: The first field trial begins in June.
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
          link:
            href: https://example.com/
            label: Image link
            category: software
        description: The first field trial begins in June.
title: Dispatch
```

**Weekly review issue**

```yaml
sections:
  - type: feature
    items:
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
          link:
            href: https://example.com/
            label: Image link
            category: software
        title: Section heading
        description: The first field trial begins in June.
      - image:
          src: https://example.com/
          alt: A drafting table beside an open studio window.
          caption: The studio in the afternoon.
          link: https://example.com/
        description: The first field trial begins in June.
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
          link:
            href: https://example.com/
            label: Image link
            category: software
        description: The first field trial begins in June.
title: Weekly Review
```

### `image`

Place a standalone image or group of images. Add a caption for context and keep alt text in its separate field.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"image"` | — |
| `title` | Optional | string | Pattern `\S`. |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].image` | Required | object | — |
| `items[].image.src` | Required | string | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `items[].image.alt` | Required | string | Pattern `\S`. |
| `items[].image.caption` | Optional | string | — |
| `items[].image.link` | Optional | see alternatives / string / object | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `items[].image.link.href` | Required | string | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `items[].image.link.label` | Optional | string | — |
| `items[].image.link.category` | Optional | string | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
sections:
  - type: image
    items:
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
          link:
            href: https://example.com/
            label: Image link
            category: software
      - image:
          src: https://example.com/
          alt: A drafting table beside an open studio window.
          caption: The studio in the afternoon.
          link: https://example.com/
      - image:
          src: https://example.com/
          alt: A drafting table beside an open studio window.
title: Field Notes
```

**Dispatch issue**

```yaml
sections:
  - type: image
    title: Section heading
    items:
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
          link:
            href: https://example.com/
            label: Image link
            category: software
      - image:
          src: https://example.com/
          alt: A drafting table beside an open studio window.
          caption: The studio in the afternoon.
          link: https://example.com/
      - image:
          src: https://example.com/
          alt: A drafting table beside an open studio window.
title: Dispatch
```

**Weekly review issue**

```yaml
sections:
  - type: image
    items:
      - image:
          src: https://fpoimg.com/1200x800?text=Image
          alt: Replace with an image description
          caption: Image caption
          link:
            href: https://example.com/
            label: Image link
            category: software
      - image:
          src: https://example.com/
          alt: A drafting table beside an open studio window.
          caption: The studio in the afternoon.
          link: https://example.com/
      - image:
          src: https://example.com/
          alt: A drafting table beside an open studio window.
title: Weekly Review
```

### `inline_cta`

Place a callout with a primary action between sections. Add a secondary action, artwork, or button styling only where this template exposes it.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"inline_cta"` | — |
| `statement` | Optional | string | Pattern `\S`. |
| `primaryAction` | Required | object | — |
| `primaryAction.label` | Required | string | Pattern `\S`. |
| `primaryAction.url` | Required | see alternatives / string / object | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `primaryAction.url.href` | Required | string | Format `uri`. Pattern `^https?://[^\s]+$`. |
| `primaryAction.url.label` | Optional | string | — |
| `primaryAction.url.category` | Optional | string | — |

**Example 1**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read more
      url: https://example.com/
    statement: Write your text here.
```

**Example 2**

```yaml
sections:
  - type: inline_cta
    statement: Write your text here.
    primaryAction:
      label: Read more
      url:
        href: https://example.com/
        label: Link label
        category: software
```

**Example 3**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read more
      url:
        href: https://example.com/
        label: Link label
        category: software
```

### `ad-block`

Insert a standalone ad from Editorial inventory. Supply an existing `adId`; the build supplies the artwork, destination, and available copy.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"ad-block"` | — |
| `title` | Optional | string | Pattern `\S`. |
| `show_bottom_rule` | Optional | boolean | Default `false`. |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].adId` | Required | string | Pattern `\S`. |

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
    title: Section heading
    show_bottom_rule: false
    items:
      - adId: four-design-fiction-interstitial-01
```

**Example 5 with divider settings**

```yaml
sections:
  - type: ad-block
    items:
      - adId: four-design-fiction-interstitial-01
    show_bottom_rule: true
```

### footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footer` | Required | object | — |
| `footer.address` | Optional | string | Default `"Near Future Laboratory, Venice Beach, California"`. Pattern `\S`. |
| `footer.unsubscribeLink` | Required | `"[unsubscribe]"` | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
footer:
  unsubscribeLink: "[unsubscribe]"
title: Field Notes
```

**Dispatch issue**

```yaml
footer:
  address: Near Future Laboratory, Venice Beach, California
  unsubscribeLink: "[unsubscribe]"
title: Dispatch
```

**Weekly review issue**

```yaml
footer:
  unsubscribeLink: "[unsubscribe]"
title: Weekly Review
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `publicationMode` | Required | `"campaign"` | — |
| `title` | Required | string | Pattern `\S`. |
| `preheader` | Required | string | Pattern `\S`. |
| `online_url` | Optional | see alternatives / `""` / null / string | Optional web version. Leave empty to omit the entire View online row. Format `uri`. Pattern `^https?://[^\s]+$`. |

**Example 1**

```yaml
publicationMode: campaign
title: Email title
preheader: Inbox preview text
```

**Example 2**

```yaml
publicationMode: campaign
title: Email title
preheader: Inbox preview text
online_url: ""
```

**Example 3**

```yaml
publicationMode: campaign
title: Email title
preheader: Inbox preview text
online_url: null
```

<!-- section-reference:end -->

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
