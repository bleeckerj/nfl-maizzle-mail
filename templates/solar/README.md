# solar template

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
