# Brain Dead Content Template

**Start with the [Brain Dead template author reference](../../docs/brain-dead-template-author-reference.md).** It covers every section type, all content-item fields, complete examples, images, links, styling limits, builds, and troubleshooting.

For the common image/link case, see [Add an image and link to a single-column item](../../docs/brain-dead-template-author-reference.md#add-an-image-and-link-to-a-single-column-item), or copy the complete [single-column image and link source](examples/single-column-image-and-link.md). A single-column item already supports `image`, `imageAlt`, and `link`; the image, title, and button share that link.

This template is prepared for a direct sales email with a Brain Dead-style black, white, mono, and acid-highlight layout. It builds from the canonical `templates/brain-dead-template` directory and validates with `newsletter.schema.json`.

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`dual-column`](#dual-column)
- [`single-column`](#single-column)
- [`calendar_event`](#calendar_event)
- [`inline_cta`](#inline_cta)
- [`ad-slot`](#ad-slot)
- [`short-take-slot`](#short-take-slot)
- [`ad-block`](#ad-block)
- [`short-take`](#short-take)
- [`brand`](#brand)
- [`hero`](#hero)
- [`books`](#books)
- [`offer`](#offer)
- [`bottomCta`](#bottomcta)
- [`footer`](#footer)
- [`productImages`](#productimages)
- [`socialLinks`](#sociallinks)
- [`Issue settings`](#issue-settings)

### `dual-column`

Place a pair of cards in the two-column area. Put each image, label, and destination on its card.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"dual-column"` | — |
| `renderFor` | Optional | `"public"`, `"preview"`, `"full"`, `"both"` | Edition visibility. Omit or use both to render in both editions; public and preview mean the public preview only. |
| `label` | Optional | string | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].kicker` | Optional | string | — |
| `items[].format` | Optional | string | — |
| `items[].title` | Required | string | — |
| `items[].content` | Optional | object | — |
| `items[].content.id` | Optional | string | Length 1–unlimited. |
| `items[].content.label` | Optional | string | Length 1–unlimited. |
| `items[].content.category` | Optional | string | Length 1–unlimited. |
| `items[].content.tags` | Optional | array | — |
| `items[].content.tags[]` | Array item | string | Length 1–unlimited. |
| `items[].subtitle` | Optional | string | — |
| `items[].body` | Optional | string | HTML copy. Embedded images are sized to fit their Brain Dead email column. |
| `items[].image` | Optional | string | Format `uri`. |
| `items[].imageAlt` | Optional | string | — |
| `items[].price` | Optional | string | — |
| `items[].link` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].link.href` | Required | string | Format `uri`. |
| `items[].link.url` | Optional | string | Format `uri`. |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | see alternatives / string / array | — |
| `items[].link.interest[]` | Array item | string | — |
| `items[].link.interests` | Optional | see alternatives / string / array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].ctaText` | Optional | string | — |
| `id` | Optional | string | — |
| `eyebrow` | Optional | string | — |
| `subtitle` | Optional | string | — |
| `startsAt` | Optional | string | — |
| `endsAt` | Optional | string | — |
| `durationMinutes` | Optional | integer or number or string | — |
| `timezone` | Optional | string | — |
| `description` | Optional | string | — |
| `location` | Optional | string | — |
| `url` | Optional | see alternatives / string / object | Format `uri`. |
| `url.href` | Required | string | Format `uri`. |
| `url.url` | Optional | string | Format `uri`. |
| `url.label` | Optional | string | — |
| `url.category` | Optional | string | — |
| `url.role` | Optional | string | — |
| `url.interest` | Optional | see alternatives / string / array | — |
| `url.interest[]` | Array item | string | — |
| `url.interests` | Optional | see alternatives / string / array | — |
| `url.interests[]` | Array item | string | — |
| `url.intent` | Optional | string | — |
| `calendarLabel` | Optional | string | — |
| `calendarLink` | Optional | see alternatives / string / object | Format `uri`. |
| `calendarLink.href` | Required | string | Format `uri`. |
| `calendarLink.url` | Optional | string | Format `uri`. |
| `calendarLink.label` | Optional | string | — |
| `calendarLink.category` | Optional | string | — |
| `calendarLink.role` | Optional | string | — |
| `calendarLink.interest` | Optional | see alternatives / string / array | — |
| `calendarLink.interest[]` | Array item | string | — |
| `calendarLink.interests` | Optional | see alternatives / string / array | — |
| `calendarLink.interests[]` | Array item | string | — |
| `calendarLink.intent` | Optional | string | — |
| `eventLabel` | Optional | string | — |
| `eventLink` | Optional | see alternatives / string / object | Format `uri`. |
| `eventLink.href` | Required | string | Format `uri`. |
| `eventLink.url` | Optional | string | Format `uri`. |
| `eventLink.label` | Optional | string | — |
| `eventLink.category` | Optional | string | — |
| `eventLink.role` | Optional | string | — |
| `eventLink.interest` | Optional | see alternatives / string / array | — |
| `eventLink.interest[]` | Array item | string | — |
| `eventLink.interests` | Optional | see alternatives / string / array | — |
| `eventLink.interests[]` | Array item | string | — |
| `eventLink.intent` | Optional | string | — |
| `displayDate` | Optional | string | — |
| `displayTime` | Optional | string | — |
| `displayWeekday` | Optional | string | — |
| `containerStyles` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `containerStyles.backgroundColor` | Optional | string | — |
| `containerStyles.textColor` | Optional | string | — |
| `containerStyles.headingColor` | Optional | string | — |
| `containerStyles.eyebrowColor` | Optional | string | — |
| `containerStyles.dateColor` | Optional | string | — |
| `containerStyles.timeColor` | Optional | string | — |
| `containerStyles.locationColor` | Optional | string | — |
| `containerStyles.borderColor` | Optional | string | — |
| `containerStyles.borderWidth` | Optional | string | — |
| `containerStyles.dividerColor` | Optional | string | — |
| `containerStyles.dividerWidth` | Optional | string | — |
| `containerStyles.headerPadding` | Optional | string | — |
| `containerStyles.bodyPadding` | Optional | string | — |
| `containerStyles.buttonBackgroundColor` | Optional | string | — |
| `containerStyles.buttonTextColor` | Optional | string | — |
| `containerStyles.buttonBorderColor` | Optional | string | — |
| `containerStyles.buttonBorderWidth` | Optional | string | — |
| `containerStyles.buttonPadding` | Optional | string | — |
| `containerStyles.secondaryLinkColor` | Optional | string | — |
| `contentStyles` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `contentStyles.fontFamily` | Optional | string | — |
| `contentStyles.fontSize` | Optional | string | — |
| `contentStyles.lineHeight` | Optional | string | — |
| `contentStyles.color` | Optional | string | — |
| `eyebrow_color` | Optional | string | — |
| `text_color` | Optional | string | — |
| `background` | Optional | string | — |
| `border_color` | Optional | string | — |
| `border_width` | Optional | integer or string | — |
| `border_radius` | Optional | integer or string | — |
| `font_family` | Optional | string | Use mono, sans, or a CSS font-family stack. Default `"mono"`. Length 1–unlimited. |
| `space_top` | Optional | integer or string | — |
| `space_bottom` | Optional | integer or string | — |
| `button_background` | Optional | string | — |
| `button_text_color` | Optional | string | — |
| `button_border_color` | Optional | string | — |
| `secondary_button_background` | Optional | string | — |
| `secondary_button_text_color` | Optional | string | — |
| `secondary_button_border_color` | Optional | string | — |
| `primaryAction` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `primaryAction.label` | Required | string | — |
| `primaryAction.url` | Required | see alternatives / string / object | Format `uri`. |
| `primaryAction.url.href` | Required | string | Format `uri`. |
| `primaryAction.url.url` | Optional | string | Format `uri`. |
| `primaryAction.url.label` | Optional | string | — |
| `primaryAction.url.category` | Optional | string | — |
| `primaryAction.url.role` | Optional | string | — |
| `primaryAction.url.interest` | Optional | see alternatives / string / array | — |
| `primaryAction.url.interest[]` | Array item | string | — |
| `primaryAction.url.interests` | Optional | see alternatives / string / array | — |
| `primaryAction.url.interests[]` | Array item | string | — |
| `primaryAction.url.intent` | Optional | string | — |
| `secondaryAction` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `secondaryAction.label` | Required | string | — |
| `secondaryAction.url` | Required | see alternatives / string / object | Format `uri`. |
| `secondaryAction.url.href` | Required | string | Format `uri`. |
| `secondaryAction.url.url` | Optional | string | Format `uri`. |
| `secondaryAction.url.label` | Optional | string | — |
| `secondaryAction.url.category` | Optional | string | — |
| `secondaryAction.url.role` | Optional | string | — |
| `secondaryAction.url.interest` | Optional | see alternatives / string / array | — |
| `secondaryAction.url.interest[]` | Array item | string | — |
| `secondaryAction.url.interests` | Optional | see alternatives / string / array | — |
| `secondaryAction.url.interests[]` | Array item | string | — |
| `secondaryAction.url.intent` | Optional | string | — |

**Example 1 with background color, second action, tracked link**

```yaml
sections:
  - type: dual-column
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        kicker: Example Kicker
        format: Example Format
        subtitle: Field Notes
        body: <p>Example Body content.</p>
        imageAlt: Image description for accessibility
        price: Example Price
        ctaText: Read more
    title: Field Notes
    description: <p>Example Description content.</p>
    renderFor: full
    label: Read the field notes
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
```

**Example 2 with background color, second action, tracked link**

```yaml
sections:
  - type: dual-column
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        kicker: Example Kicker
        format: Example Format
        subtitle: Field Notes
        body: <p>Example Body content.</p>
        imageAlt: Image description for accessibility
        price: Example Price
        ctaText: Read more
    renderFor: public
    label: Read the field notes
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
```

**Example 3 with background color, second action, tracked link**

```yaml
sections:
  - type: dual-column
    renderFor: public
    label: Read the field notes
    title: Field Notes
    items:
      - kicker: Example Kicker
        format: Example Format
        title: Field Notes
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        body: <p>Example Body content.</p>
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        imageAlt: Image description for accessibility
        price: Example Price
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest:
            - Example Interest
          interests:
            - Example Interests
          intent: Example Intent
        ctaText: Read more
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        kicker: Example Kicker
        format: Example Format
        subtitle: Field Notes
        body: <p>Example Body content.</p>
        imageAlt: Image description for accessibility
        price: Example Price
        ctaText: Read more
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        kicker: Example Kicker
        format: Example Format
        subtitle: Field Notes
        body: <p>Example Body content.</p>
        imageAlt: Image description for accessibility
        price: Example Price
        ctaText: Read more
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    description: <p>Example Description content.</p>
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
```

**Example 4**

```yaml
sections:
  - type: dual-column
    items:
      - title: Field Notes
    renderFor: preview
```

**Example 5**

```yaml
sections:
  - type: dual-column
    items:
      - title: Field Notes
    renderFor: both
```

**Example 6**

```yaml
sections:
  - type: dual-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    durationMinutes: Field Notes
```

**Example 7**

```yaml
sections:
  - type: dual-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    url: https://nearfuturelaboratory.com
```

**Example 8**

```yaml
sections:
  - type: dual-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    calendarLink: https://nearfuturelaboratory.com
```

**Example 9**

```yaml
sections:
  - type: dual-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    eventLink: https://nearfuturelaboratory.com
```

**Example 10**

```yaml
sections:
  - type: dual-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    border_width: Field Notes
```

**Example 11**

```yaml
sections:
  - type: dual-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    border_radius: 16px
```

**Example 12**

```yaml
sections:
  - type: dual-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    space_top: Field Notes
```

**Example 13**

```yaml
sections:
  - type: dual-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    space_bottom: Field Notes
```

**Example 14**

```yaml
sections:
  - type: dual-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    primaryAction:
      label: Read the field notes
      url: https://nearfuturelaboratory.com
```

**Example 15 with second action**

```yaml
sections:
  - type: dual-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    secondaryAction:
      label: Read the field notes
      url: https://nearfuturelaboratory.com
```

### `single-column`

Stack items in one column. Place the heading, image, description, and destination on the relevant item where supported.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"single-column"` | — |
| `renderFor` | Optional | `"public"`, `"preview"`, `"full"`, `"both"` | Edition visibility. Omit or use both to render in both editions; public and preview mean the public preview only. |
| `label` | Optional | string | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].kicker` | Optional | string | — |
| `items[].format` | Optional | string | — |
| `items[].title` | Required | string | — |
| `items[].content` | Optional | object | — |
| `items[].content.id` | Optional | string | Length 1–unlimited. |
| `items[].content.label` | Optional | string | Length 1–unlimited. |
| `items[].content.category` | Optional | string | Length 1–unlimited. |
| `items[].content.tags` | Optional | array | — |
| `items[].content.tags[]` | Array item | string | Length 1–unlimited. |
| `items[].subtitle` | Optional | string | — |
| `items[].body` | Optional | string | HTML copy. Embedded images are sized to fit their Brain Dead email column. |
| `items[].image` | Optional | string | Format `uri`. |
| `items[].imageAlt` | Optional | string | — |
| `items[].price` | Optional | string | — |
| `items[].link` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].link.href` | Required | string | Format `uri`. |
| `items[].link.url` | Optional | string | Format `uri`. |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | see alternatives / string / array | — |
| `items[].link.interest[]` | Array item | string | — |
| `items[].link.interests` | Optional | see alternatives / string / array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].ctaText` | Optional | string | — |
| `id` | Optional | string | — |
| `eyebrow` | Optional | string | — |
| `subtitle` | Optional | string | — |
| `startsAt` | Optional | string | — |
| `endsAt` | Optional | string | — |
| `durationMinutes` | Optional | integer or number or string | — |
| `timezone` | Optional | string | — |
| `description` | Optional | string | — |
| `location` | Optional | string | — |
| `url` | Optional | see alternatives / string / object | Format `uri`. |
| `url.href` | Required | string | Format `uri`. |
| `url.url` | Optional | string | Format `uri`. |
| `url.label` | Optional | string | — |
| `url.category` | Optional | string | — |
| `url.role` | Optional | string | — |
| `url.interest` | Optional | see alternatives / string / array | — |
| `url.interest[]` | Array item | string | — |
| `url.interests` | Optional | see alternatives / string / array | — |
| `url.interests[]` | Array item | string | — |
| `url.intent` | Optional | string | — |
| `calendarLabel` | Optional | string | — |
| `calendarLink` | Optional | see alternatives / string / object | Format `uri`. |
| `calendarLink.href` | Required | string | Format `uri`. |
| `calendarLink.url` | Optional | string | Format `uri`. |
| `calendarLink.label` | Optional | string | — |
| `calendarLink.category` | Optional | string | — |
| `calendarLink.role` | Optional | string | — |
| `calendarLink.interest` | Optional | see alternatives / string / array | — |
| `calendarLink.interest[]` | Array item | string | — |
| `calendarLink.interests` | Optional | see alternatives / string / array | — |
| `calendarLink.interests[]` | Array item | string | — |
| `calendarLink.intent` | Optional | string | — |
| `eventLabel` | Optional | string | — |
| `eventLink` | Optional | see alternatives / string / object | Format `uri`. |
| `eventLink.href` | Required | string | Format `uri`. |
| `eventLink.url` | Optional | string | Format `uri`. |
| `eventLink.label` | Optional | string | — |
| `eventLink.category` | Optional | string | — |
| `eventLink.role` | Optional | string | — |
| `eventLink.interest` | Optional | see alternatives / string / array | — |
| `eventLink.interest[]` | Array item | string | — |
| `eventLink.interests` | Optional | see alternatives / string / array | — |
| `eventLink.interests[]` | Array item | string | — |
| `eventLink.intent` | Optional | string | — |
| `displayDate` | Optional | string | — |
| `displayTime` | Optional | string | — |
| `displayWeekday` | Optional | string | — |
| `containerStyles` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `containerStyles.backgroundColor` | Optional | string | — |
| `containerStyles.textColor` | Optional | string | — |
| `containerStyles.headingColor` | Optional | string | — |
| `containerStyles.eyebrowColor` | Optional | string | — |
| `containerStyles.dateColor` | Optional | string | — |
| `containerStyles.timeColor` | Optional | string | — |
| `containerStyles.locationColor` | Optional | string | — |
| `containerStyles.borderColor` | Optional | string | — |
| `containerStyles.borderWidth` | Optional | string | — |
| `containerStyles.dividerColor` | Optional | string | — |
| `containerStyles.dividerWidth` | Optional | string | — |
| `containerStyles.headerPadding` | Optional | string | — |
| `containerStyles.bodyPadding` | Optional | string | — |
| `containerStyles.buttonBackgroundColor` | Optional | string | — |
| `containerStyles.buttonTextColor` | Optional | string | — |
| `containerStyles.buttonBorderColor` | Optional | string | — |
| `containerStyles.buttonBorderWidth` | Optional | string | — |
| `containerStyles.buttonPadding` | Optional | string | — |
| `containerStyles.secondaryLinkColor` | Optional | string | — |
| `contentStyles` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `contentStyles.fontFamily` | Optional | string | — |
| `contentStyles.fontSize` | Optional | string | — |
| `contentStyles.lineHeight` | Optional | string | — |
| `contentStyles.color` | Optional | string | — |
| `eyebrow_color` | Optional | string | — |
| `text_color` | Optional | string | — |
| `background` | Optional | string | — |
| `border_color` | Optional | string | — |
| `border_width` | Optional | integer or string | — |
| `border_radius` | Optional | integer or string | — |
| `font_family` | Optional | string | Use mono, sans, or a CSS font-family stack. Default `"mono"`. Length 1–unlimited. |
| `space_top` | Optional | integer or string | — |
| `space_bottom` | Optional | integer or string | — |
| `button_background` | Optional | string | — |
| `button_text_color` | Optional | string | — |
| `button_border_color` | Optional | string | — |
| `secondary_button_background` | Optional | string | — |
| `secondary_button_text_color` | Optional | string | — |
| `secondary_button_border_color` | Optional | string | — |
| `primaryAction` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `primaryAction.label` | Required | string | — |
| `primaryAction.url` | Required | see alternatives / string / object | Format `uri`. |
| `primaryAction.url.href` | Required | string | Format `uri`. |
| `primaryAction.url.url` | Optional | string | Format `uri`. |
| `primaryAction.url.label` | Optional | string | — |
| `primaryAction.url.category` | Optional | string | — |
| `primaryAction.url.role` | Optional | string | — |
| `primaryAction.url.interest` | Optional | see alternatives / string / array | — |
| `primaryAction.url.interest[]` | Array item | string | — |
| `primaryAction.url.interests` | Optional | see alternatives / string / array | — |
| `primaryAction.url.interests[]` | Array item | string | — |
| `primaryAction.url.intent` | Optional | string | — |
| `secondaryAction` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `secondaryAction.label` | Required | string | — |
| `secondaryAction.url` | Required | see alternatives / string / object | Format `uri`. |
| `secondaryAction.url.href` | Required | string | Format `uri`. |
| `secondaryAction.url.url` | Optional | string | Format `uri`. |
| `secondaryAction.url.label` | Optional | string | — |
| `secondaryAction.url.category` | Optional | string | — |
| `secondaryAction.url.role` | Optional | string | — |
| `secondaryAction.url.interest` | Optional | see alternatives / string / array | — |
| `secondaryAction.url.interest[]` | Array item | string | — |
| `secondaryAction.url.interests` | Optional | see alternatives / string / array | — |
| `secondaryAction.url.interests[]` | Array item | string | — |
| `secondaryAction.url.intent` | Optional | string | — |

**Example 1 with background color, second action, tracked link**

```yaml
sections:
  - type: single-column
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        kicker: Example Kicker
        format: Example Format
        subtitle: Field Notes
        body: <p>Example Body content.</p>
        imageAlt: Image description for accessibility
        price: Example Price
        ctaText: Read more
    title: Field Notes
    description: <p>Example Description content.</p>
    renderFor: full
    label: Read the field notes
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
```

**Example 2 with background color, second action, tracked link**

```yaml
sections:
  - type: single-column
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        kicker: Example Kicker
        format: Example Format
        subtitle: Field Notes
        body: <p>Example Body content.</p>
        imageAlt: Image description for accessibility
        price: Example Price
        ctaText: Read more
    renderFor: public
    label: Read the field notes
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
```

**Example 3 with background color, second action, tracked link**

```yaml
sections:
  - type: single-column
    renderFor: public
    label: Read the field notes
    title: Field Notes
    items:
      - kicker: Example Kicker
        format: Example Format
        title: Field Notes
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        subtitle: Field Notes
        body: <p>Example Body content.</p>
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        imageAlt: Image description for accessibility
        price: Example Price
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest:
            - Example Interest
          interests:
            - Example Interests
          intent: Example Intent
        ctaText: Read more
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          url: https://nearfuturelaboratory.com
          label: Read the field notes
          category: Example Category
          role: Example Role
          interest: Example Interest
          interests: Example Interests
          intent: Example Intent
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        kicker: Example Kicker
        format: Example Format
        subtitle: Field Notes
        body: <p>Example Body content.</p>
        imageAlt: Image description for accessibility
        price: Example Price
        ctaText: Read more
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
        content:
          id: example-id
          label: Read the field notes
          category: Example Category
          tags:
            - Example Tags
        kicker: Example Kicker
        format: Example Format
        subtitle: Field Notes
        body: <p>Example Body content.</p>
        imageAlt: Image description for accessibility
        price: Example Price
        ctaText: Read more
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    description: <p>Example Description content.</p>
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
```

**Example 4**

```yaml
sections:
  - type: single-column
    items:
      - title: Field Notes
    renderFor: preview
```

**Example 5**

```yaml
sections:
  - type: single-column
    items:
      - title: Field Notes
    renderFor: both
```

**Example 6**

```yaml
sections:
  - type: single-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    durationMinutes: Field Notes
```

**Example 7**

```yaml
sections:
  - type: single-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    url: https://nearfuturelaboratory.com
```

**Example 8**

```yaml
sections:
  - type: single-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    calendarLink: https://nearfuturelaboratory.com
```

**Example 9**

```yaml
sections:
  - type: single-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    eventLink: https://nearfuturelaboratory.com
```

**Example 10**

```yaml
sections:
  - type: single-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    border_width: Field Notes
```

**Example 11**

```yaml
sections:
  - type: single-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    border_radius: 16px
```

**Example 12**

```yaml
sections:
  - type: single-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    space_top: Field Notes
```

**Example 13**

```yaml
sections:
  - type: single-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    space_bottom: Field Notes
```

**Example 14**

```yaml
sections:
  - type: single-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    primaryAction:
      label: Read the field notes
      url: https://nearfuturelaboratory.com
```

**Example 15 with second action**

```yaml
sections:
  - type: single-column
    items:
      - title: Field Notes
      - title: Field Notes
      - title: Field Notes
    secondaryAction:
      label: Read the field notes
      url: https://nearfuturelaboratory.com
```

### `calendar_event`

Show an event card with its time, location, and calendar or RSVP action. Use a UTC offset and the actual event time zone where supported.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"calendar_event"` | — |
| `renderFor` | Optional | `"public"`, `"preview"`, `"full"`, `"both"` | Edition visibility. Omit or use both to render in both editions; public and preview mean the public preview only. |
| `label` | Optional | string | — |
| `title` | Required | string | — |
| `items` | Optional | array | Items 1–unlimited. |
| `id` | Optional | string | — |
| `eyebrow` | Optional | string | — |
| `subtitle` | Optional | string | — |
| `startsAt` | Required | string | — |
| `endsAt` | Optional | string | — |
| `durationMinutes` | Optional | integer or number or string | — |
| `timezone` | Optional | string | — |
| `description` | Optional | string | — |
| `location` | Optional | string | — |
| `url` | Optional | see alternatives / string / object | Format `uri`. |
| `url.href` | Required | string | Format `uri`. |
| `url.url` | Optional | string | Format `uri`. |
| `url.label` | Optional | string | — |
| `url.category` | Optional | string | — |
| `url.role` | Optional | string | — |
| `url.interest` | Optional | see alternatives / string / array | — |
| `url.interest[]` | Array item | string | — |
| `url.interests` | Optional | see alternatives / string / array | — |
| `url.interests[]` | Array item | string | — |
| `url.intent` | Optional | string | — |
| `calendarLabel` | Optional | string | — |
| `calendarLink` | Optional | see alternatives / string / object | Format `uri`. |
| `calendarLink.href` | Required | string | Format `uri`. |
| `calendarLink.url` | Optional | string | Format `uri`. |
| `calendarLink.label` | Optional | string | — |
| `calendarLink.category` | Optional | string | — |
| `calendarLink.role` | Optional | string | — |
| `calendarLink.interest` | Optional | see alternatives / string / array | — |
| `calendarLink.interest[]` | Array item | string | — |
| `calendarLink.interests` | Optional | see alternatives / string / array | — |
| `calendarLink.interests[]` | Array item | string | — |
| `calendarLink.intent` | Optional | string | — |
| `eventLabel` | Optional | string | — |
| `eventLink` | Optional | see alternatives / string / object | Format `uri`. |
| `eventLink.href` | Required | string | Format `uri`. |
| `eventLink.url` | Optional | string | Format `uri`. |
| `eventLink.label` | Optional | string | — |
| `eventLink.category` | Optional | string | — |
| `eventLink.role` | Optional | string | — |
| `eventLink.interest` | Optional | see alternatives / string / array | — |
| `eventLink.interest[]` | Array item | string | — |
| `eventLink.interests` | Optional | see alternatives / string / array | — |
| `eventLink.interests[]` | Array item | string | — |
| `eventLink.intent` | Optional | string | — |
| `displayDate` | Optional | string | — |
| `displayTime` | Optional | string | — |
| `displayWeekday` | Optional | string | — |
| `containerStyles` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `containerStyles.backgroundColor` | Optional | string | — |
| `containerStyles.textColor` | Optional | string | — |
| `containerStyles.headingColor` | Optional | string | — |
| `containerStyles.eyebrowColor` | Optional | string | — |
| `containerStyles.dateColor` | Optional | string | — |
| `containerStyles.timeColor` | Optional | string | — |
| `containerStyles.locationColor` | Optional | string | — |
| `containerStyles.borderColor` | Optional | string | — |
| `containerStyles.borderWidth` | Optional | string | — |
| `containerStyles.dividerColor` | Optional | string | — |
| `containerStyles.dividerWidth` | Optional | string | — |
| `containerStyles.headerPadding` | Optional | string | — |
| `containerStyles.bodyPadding` | Optional | string | — |
| `containerStyles.buttonBackgroundColor` | Optional | string | — |
| `containerStyles.buttonTextColor` | Optional | string | — |
| `containerStyles.buttonBorderColor` | Optional | string | — |
| `containerStyles.buttonBorderWidth` | Optional | string | — |
| `containerStyles.buttonPadding` | Optional | string | — |
| `containerStyles.secondaryLinkColor` | Optional | string | — |
| `contentStyles` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `contentStyles.fontFamily` | Optional | string | — |
| `contentStyles.fontSize` | Optional | string | — |
| `contentStyles.lineHeight` | Optional | string | — |
| `contentStyles.color` | Optional | string | — |
| `eyebrow_color` | Optional | string | — |
| `text_color` | Optional | string | — |
| `background` | Optional | string | — |
| `border_color` | Optional | string | — |
| `border_width` | Optional | integer or string | — |
| `border_radius` | Optional | integer or string | — |
| `font_family` | Optional | string | Use mono, sans, or a CSS font-family stack. Default `"mono"`. Length 1–unlimited. |
| `space_top` | Optional | integer or string | — |
| `space_bottom` | Optional | integer or string | — |
| `button_background` | Optional | string | — |
| `button_text_color` | Optional | string | — |
| `button_border_color` | Optional | string | — |
| `secondary_button_background` | Optional | string | — |
| `secondary_button_text_color` | Optional | string | — |
| `secondary_button_border_color` | Optional | string | — |
| `primaryAction` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `primaryAction.label` | Required | string | — |
| `primaryAction.url` | Required | see alternatives / string / object | Format `uri`. |
| `primaryAction.url.href` | Required | string | Format `uri`. |
| `primaryAction.url.url` | Optional | string | Format `uri`. |
| `primaryAction.url.label` | Optional | string | — |
| `primaryAction.url.category` | Optional | string | — |
| `primaryAction.url.role` | Optional | string | — |
| `primaryAction.url.interest` | Optional | see alternatives / string / array | — |
| `primaryAction.url.interest[]` | Array item | string | — |
| `primaryAction.url.interests` | Optional | see alternatives / string / array | — |
| `primaryAction.url.interests[]` | Array item | string | — |
| `primaryAction.url.intent` | Optional | string | — |
| `secondaryAction` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `secondaryAction.label` | Required | string | — |
| `secondaryAction.url` | Required | see alternatives / string / object | Format `uri`. |
| `secondaryAction.url.href` | Required | string | Format `uri`. |
| `secondaryAction.url.url` | Optional | string | Format `uri`. |
| `secondaryAction.url.label` | Optional | string | — |
| `secondaryAction.url.category` | Optional | string | — |
| `secondaryAction.url.role` | Optional | string | — |
| `secondaryAction.url.interest` | Optional | see alternatives / string / array | — |
| `secondaryAction.url.interest[]` | Array item | string | — |
| `secondaryAction.url.interests` | Optional | see alternatives / string / array | — |
| `secondaryAction.url.interests[]` | Array item | string | — |
| `secondaryAction.url.intent` | Optional | string | — |

**Example 1 with background color, second action, typography**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    description: <p>Example Description content.</p>
    items:
      - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - {}
    renderFor: public
    label: Read the field notes
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    location: Example Location
    url: https://nearfuturelaboratory.com
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
```

**Example 2 with background color, second action, typography**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - {}
    startsAt: 2026-01-01T10:00:00-08:00
    renderFor: public
    label: Read the field notes
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
```

**Example 3 with background color, second action, typography**

```yaml
sections:
  - type: calendar_event
    renderFor: public
    label: Read the field notes
    title: Field Notes
    items:
      - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - {}
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    description: <p>Example Description content.</p>
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
```

**Example 4**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    renderFor: preview
```

**Example 5**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    renderFor: full
```

**Example 6**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    renderFor: both
```

**Example 7**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    durationMinutes: Field Notes
```

**Example 8**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    calendarLink: https://nearfuturelaboratory.com
```

**Example 9**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    eventLink: https://nearfuturelaboratory.com
```

**Example 10**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    border_width: Field Notes
```

**Example 11**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    border_radius: 16px
```

**Example 12**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    space_top: Field Notes
```

**Example 13**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    space_bottom: Field Notes
```

**Example 14**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    primaryAction:
      label: Read the field notes
      url: https://nearfuturelaboratory.com
```

**Example 15 with second action**

```yaml
sections:
  - type: calendar_event
    title: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    secondaryAction:
      label: Read the field notes
      url: https://nearfuturelaboratory.com
```

### `inline_cta`

Place a callout with a primary action between sections. Add a secondary action, artwork, or button styling only where this template exposes it.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"inline_cta"` | — |
| `renderFor` | Optional | `"public"`, `"preview"`, `"full"`, `"both"` | Edition visibility. Omit or use both to render in both editions; public and preview mean the public preview only. |
| `label` | Optional | string | — |
| `title` | Optional | string | — |
| `items` | Optional | array | Items 1–unlimited. |
| `id` | Optional | string | — |
| `eyebrow` | Optional | string | — |
| `subtitle` | Optional | string | — |
| `startsAt` | Optional | string | — |
| `endsAt` | Optional | string | — |
| `durationMinutes` | Optional | integer or number or string | — |
| `timezone` | Optional | string | — |
| `description` | Optional | string | — |
| `location` | Optional | string | — |
| `url` | Optional | see alternatives / string / object | Format `uri`. |
| `url.href` | Required | string | Format `uri`. |
| `url.url` | Optional | string | Format `uri`. |
| `url.label` | Optional | string | — |
| `url.category` | Optional | string | — |
| `url.role` | Optional | string | — |
| `url.interest` | Optional | see alternatives / string / array | — |
| `url.interest[]` | Array item | string | — |
| `url.interests` | Optional | see alternatives / string / array | — |
| `url.interests[]` | Array item | string | — |
| `url.intent` | Optional | string | — |
| `calendarLabel` | Optional | string | — |
| `calendarLink` | Optional | see alternatives / string / object | Format `uri`. |
| `calendarLink.href` | Required | string | Format `uri`. |
| `calendarLink.url` | Optional | string | Format `uri`. |
| `calendarLink.label` | Optional | string | — |
| `calendarLink.category` | Optional | string | — |
| `calendarLink.role` | Optional | string | — |
| `calendarLink.interest` | Optional | see alternatives / string / array | — |
| `calendarLink.interest[]` | Array item | string | — |
| `calendarLink.interests` | Optional | see alternatives / string / array | — |
| `calendarLink.interests[]` | Array item | string | — |
| `calendarLink.intent` | Optional | string | — |
| `eventLabel` | Optional | string | — |
| `eventLink` | Optional | see alternatives / string / object | Format `uri`. |
| `eventLink.href` | Required | string | Format `uri`. |
| `eventLink.url` | Optional | string | Format `uri`. |
| `eventLink.label` | Optional | string | — |
| `eventLink.category` | Optional | string | — |
| `eventLink.role` | Optional | string | — |
| `eventLink.interest` | Optional | see alternatives / string / array | — |
| `eventLink.interest[]` | Array item | string | — |
| `eventLink.interests` | Optional | see alternatives / string / array | — |
| `eventLink.interests[]` | Array item | string | — |
| `eventLink.intent` | Optional | string | — |
| `displayDate` | Optional | string | — |
| `displayTime` | Optional | string | — |
| `displayWeekday` | Optional | string | — |
| `containerStyles` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `containerStyles.backgroundColor` | Optional | string | — |
| `containerStyles.textColor` | Optional | string | — |
| `containerStyles.headingColor` | Optional | string | — |
| `containerStyles.eyebrowColor` | Optional | string | — |
| `containerStyles.dateColor` | Optional | string | — |
| `containerStyles.timeColor` | Optional | string | — |
| `containerStyles.locationColor` | Optional | string | — |
| `containerStyles.borderColor` | Optional | string | — |
| `containerStyles.borderWidth` | Optional | string | — |
| `containerStyles.dividerColor` | Optional | string | — |
| `containerStyles.dividerWidth` | Optional | string | — |
| `containerStyles.headerPadding` | Optional | string | — |
| `containerStyles.bodyPadding` | Optional | string | — |
| `containerStyles.buttonBackgroundColor` | Optional | string | — |
| `containerStyles.buttonTextColor` | Optional | string | — |
| `containerStyles.buttonBorderColor` | Optional | string | — |
| `containerStyles.buttonBorderWidth` | Optional | string | — |
| `containerStyles.buttonPadding` | Optional | string | — |
| `containerStyles.secondaryLinkColor` | Optional | string | — |
| `contentStyles` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `contentStyles.fontFamily` | Optional | string | — |
| `contentStyles.fontSize` | Optional | string | — |
| `contentStyles.lineHeight` | Optional | string | — |
| `contentStyles.color` | Optional | string | — |
| `eyebrow_color` | Optional | string | — |
| `text_color` | Optional | string | — |
| `background` | Optional | string | — |
| `border_color` | Optional | string | — |
| `border_width` | Optional | integer or string | — |
| `border_radius` | Optional | integer or string | — |
| `font_family` | Optional | string | Use mono, sans, or a CSS font-family stack. Default `"mono"`. Length 1–unlimited. |
| `space_top` | Optional | integer or string | — |
| `space_bottom` | Optional | integer or string | — |
| `button_background` | Optional | string | — |
| `button_text_color` | Optional | string | — |
| `button_border_color` | Optional | string | — |
| `secondary_button_background` | Optional | string | — |
| `secondary_button_text_color` | Optional | string | — |
| `secondary_button_border_color` | Optional | string | — |
| `primaryAction` | Required | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `primaryAction.label` | Required | string | — |
| `primaryAction.url` | Required | see alternatives / string / object | Format `uri`. |
| `primaryAction.url.href` | Required | string | Format `uri`. |
| `primaryAction.url.url` | Optional | string | Format `uri`. |
| `primaryAction.url.label` | Optional | string | — |
| `primaryAction.url.category` | Optional | string | — |
| `primaryAction.url.role` | Optional | string | — |
| `primaryAction.url.interest` | Optional | see alternatives / string / array | — |
| `primaryAction.url.interest[]` | Array item | string | — |
| `primaryAction.url.interests` | Optional | see alternatives / string / array | — |
| `primaryAction.url.interests[]` | Array item | string | — |
| `primaryAction.url.intent` | Optional | string | — |
| `secondaryAction` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `secondaryAction.label` | Required | string | — |
| `secondaryAction.url` | Required | see alternatives / string / object | Format `uri`. |
| `secondaryAction.url.href` | Required | string | Format `uri`. |
| `secondaryAction.url.url` | Optional | string | Format `uri`. |
| `secondaryAction.url.label` | Optional | string | — |
| `secondaryAction.url.category` | Optional | string | — |
| `secondaryAction.url.role` | Optional | string | — |
| `secondaryAction.url.interest` | Optional | see alternatives / string / array | — |
| `secondaryAction.url.interest[]` | Array item | string | — |
| `secondaryAction.url.interests` | Optional | see alternatives / string / array | — |
| `secondaryAction.url.interests[]` | Array item | string | — |
| `secondaryAction.url.intent` | Optional | string | — |
| `artwork` | Optional | object | Artwork for the platform export's captioned CTA graphic. |
| `artwork.src` | Required | string | Publicly hosted artwork URL. Format `uri`. Pattern `^https?://`. |
| `artwork.alt` | Required | string | Accessible description of the artwork. Pattern `\S`. |

**Example 1 with background color, second action, typography**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - {}
    renderFor: public
    label: Read the field notes
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    location: Example Location
    url: https://nearfuturelaboratory.com
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
```

**Example 2 with background color, second action, typography**

```yaml
sections:
  - type: inline_cta
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - {}
    renderFor: public
    label: Read the field notes
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
```

**Example 3 with background color, second action, typography**

```yaml
sections:
  - type: inline_cta
    renderFor: public
    label: Read the field notes
    title: Field Notes
    items:
      - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - {}
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    description: <p>Example Description content.</p>
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
    artwork:
      src: https://example.com/studio.jpg
      alt: A drafting table beside an open studio window.
```

**Example 4**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
    renderFor: preview
```

**Example 5**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
    renderFor: full
```

**Example 6**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
    renderFor: both
```

**Example 7**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
    durationMinutes: Field Notes
```

**Example 8**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
    calendarLink: https://nearfuturelaboratory.com
```

**Example 9**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
    eventLink: https://nearfuturelaboratory.com
```

**Example 10**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
    border_width: Field Notes
```

**Example 11**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
    border_radius: 16px
```

**Example 12**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
    space_top: Field Notes
```

**Example 13**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
    space_bottom: Field Notes
```

**Example 14**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url: https://nearfuturelaboratory.com
```

**Example 15 with second action**

```yaml
sections:
  - type: inline_cta
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
    secondaryAction:
      label: Read the field notes
      url: https://nearfuturelaboratory.com
```

### `ad-slot`

Reserve a position for the next inventory ad. Place it where the hydrated ad belongs in the edition.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"ad-slot"` | — |
| `renderFor` | Optional | `"public"`, `"preview"`, `"full"`, `"both"` | Edition visibility. Omit or use both to render in both editions; public and preview mean the public preview only. |
| `label` | Optional | string | — |
| `title` | Optional | string | — |
| `items` | Optional | array | Items 1–unlimited. |
| `id` | Optional | string | — |
| `eyebrow` | Optional | string | — |
| `subtitle` | Optional | string | — |
| `startsAt` | Optional | string | — |
| `endsAt` | Optional | string | — |
| `durationMinutes` | Optional | integer or number or string | — |
| `timezone` | Optional | string | — |
| `description` | Optional | string | — |
| `location` | Optional | string | — |
| `url` | Optional | see alternatives / string / object | Format `uri`. |
| `url.href` | Required | string | Format `uri`. |
| `url.url` | Optional | string | Format `uri`. |
| `url.label` | Optional | string | — |
| `url.category` | Optional | string | — |
| `url.role` | Optional | string | — |
| `url.interest` | Optional | see alternatives / string / array | — |
| `url.interest[]` | Array item | string | — |
| `url.interests` | Optional | see alternatives / string / array | — |
| `url.interests[]` | Array item | string | — |
| `url.intent` | Optional | string | — |
| `calendarLabel` | Optional | string | — |
| `calendarLink` | Optional | see alternatives / string / object | Format `uri`. |
| `calendarLink.href` | Required | string | Format `uri`. |
| `calendarLink.url` | Optional | string | Format `uri`. |
| `calendarLink.label` | Optional | string | — |
| `calendarLink.category` | Optional | string | — |
| `calendarLink.role` | Optional | string | — |
| `calendarLink.interest` | Optional | see alternatives / string / array | — |
| `calendarLink.interest[]` | Array item | string | — |
| `calendarLink.interests` | Optional | see alternatives / string / array | — |
| `calendarLink.interests[]` | Array item | string | — |
| `calendarLink.intent` | Optional | string | — |
| `eventLabel` | Optional | string | — |
| `eventLink` | Optional | see alternatives / string / object | Format `uri`. |
| `eventLink.href` | Required | string | Format `uri`. |
| `eventLink.url` | Optional | string | Format `uri`. |
| `eventLink.label` | Optional | string | — |
| `eventLink.category` | Optional | string | — |
| `eventLink.role` | Optional | string | — |
| `eventLink.interest` | Optional | see alternatives / string / array | — |
| `eventLink.interest[]` | Array item | string | — |
| `eventLink.interests` | Optional | see alternatives / string / array | — |
| `eventLink.interests[]` | Array item | string | — |
| `eventLink.intent` | Optional | string | — |
| `displayDate` | Optional | string | — |
| `displayTime` | Optional | string | — |
| `displayWeekday` | Optional | string | — |
| `containerStyles` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `containerStyles.backgroundColor` | Optional | string | — |
| `containerStyles.textColor` | Optional | string | — |
| `containerStyles.headingColor` | Optional | string | — |
| `containerStyles.eyebrowColor` | Optional | string | — |
| `containerStyles.dateColor` | Optional | string | — |
| `containerStyles.timeColor` | Optional | string | — |
| `containerStyles.locationColor` | Optional | string | — |
| `containerStyles.borderColor` | Optional | string | — |
| `containerStyles.borderWidth` | Optional | string | — |
| `containerStyles.dividerColor` | Optional | string | — |
| `containerStyles.dividerWidth` | Optional | string | — |
| `containerStyles.headerPadding` | Optional | string | — |
| `containerStyles.bodyPadding` | Optional | string | — |
| `containerStyles.buttonBackgroundColor` | Optional | string | — |
| `containerStyles.buttonTextColor` | Optional | string | — |
| `containerStyles.buttonBorderColor` | Optional | string | — |
| `containerStyles.buttonBorderWidth` | Optional | string | — |
| `containerStyles.buttonPadding` | Optional | string | — |
| `containerStyles.secondaryLinkColor` | Optional | string | — |
| `contentStyles` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `contentStyles.fontFamily` | Optional | string | — |
| `contentStyles.fontSize` | Optional | string | — |
| `contentStyles.lineHeight` | Optional | string | — |
| `contentStyles.color` | Optional | string | — |
| `eyebrow_color` | Optional | string | — |
| `text_color` | Optional | string | — |
| `background` | Optional | string | — |
| `border_color` | Optional | string | — |
| `border_width` | Optional | integer or string | — |
| `border_radius` | Optional | integer or string | — |
| `font_family` | Optional | string | Use mono, sans, or a CSS font-family stack. Default `"mono"`. Length 1–unlimited. |
| `space_top` | Optional | integer or string | — |
| `space_bottom` | Optional | integer or string | — |
| `button_background` | Optional | string | — |
| `button_text_color` | Optional | string | — |
| `button_border_color` | Optional | string | — |
| `secondary_button_background` | Optional | string | — |
| `secondary_button_text_color` | Optional | string | — |
| `secondary_button_border_color` | Optional | string | — |
| `primaryAction` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `primaryAction.label` | Required | string | — |
| `primaryAction.url` | Required | see alternatives / string / object | Format `uri`. |
| `primaryAction.url.href` | Required | string | Format `uri`. |
| `primaryAction.url.url` | Optional | string | Format `uri`. |
| `primaryAction.url.label` | Optional | string | — |
| `primaryAction.url.category` | Optional | string | — |
| `primaryAction.url.role` | Optional | string | — |
| `primaryAction.url.interest` | Optional | see alternatives / string / array | — |
| `primaryAction.url.interest[]` | Array item | string | — |
| `primaryAction.url.interests` | Optional | see alternatives / string / array | — |
| `primaryAction.url.interests[]` | Array item | string | — |
| `primaryAction.url.intent` | Optional | string | — |
| `secondaryAction` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `secondaryAction.label` | Required | string | — |
| `secondaryAction.url` | Required | see alternatives / string / object | Format `uri`. |
| `secondaryAction.url.href` | Required | string | Format `uri`. |
| `secondaryAction.url.url` | Optional | string | Format `uri`. |
| `secondaryAction.url.label` | Optional | string | — |
| `secondaryAction.url.category` | Optional | string | — |
| `secondaryAction.url.role` | Optional | string | — |
| `secondaryAction.url.interest` | Optional | see alternatives / string / array | — |
| `secondaryAction.url.interest[]` | Array item | string | — |
| `secondaryAction.url.interests` | Optional | see alternatives / string / array | — |
| `secondaryAction.url.interests[]` | Array item | string | — |
| `secondaryAction.url.intent` | Optional | string | — |

**Example 1 with background color, second action, typography**

```yaml
sections:
  - type: ad-slot
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - {}
    renderFor: public
    label: Read the field notes
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    location: Example Location
    url: https://nearfuturelaboratory.com
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
```

**Example 2 with background color, second action, typography**

```yaml
sections:
  - type: ad-slot
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - {}
    renderFor: public
    label: Read the field notes
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
```

**Example 3 with background color, second action, typography**

```yaml
sections:
  - type: ad-slot
    renderFor: public
    label: Read the field notes
    title: Field Notes
    items:
      - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - {}
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    description: <p>Example Description content.</p>
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
```

**Example 4**

```yaml
sections:
  - type: ad-slot
    renderFor: preview
```

**Example 5**

```yaml
sections:
  - type: ad-slot
    renderFor: full
```

**Example 6**

```yaml
sections:
  - type: ad-slot
    renderFor: both
```

**Example 7**

```yaml
sections:
  - type: ad-slot
    durationMinutes: Field Notes
```

**Example 8**

```yaml
sections:
  - type: ad-slot
    calendarLink: https://nearfuturelaboratory.com
```

**Example 9**

```yaml
sections:
  - type: ad-slot
    eventLink: https://nearfuturelaboratory.com
```

**Example 10**

```yaml
sections:
  - type: ad-slot
    border_width: Field Notes
```

**Example 11**

```yaml
sections:
  - type: ad-slot
    border_radius: 16px
```

**Example 12**

```yaml
sections:
  - type: ad-slot
    space_top: Field Notes
```

**Example 13**

```yaml
sections:
  - type: ad-slot
    space_bottom: Field Notes
```

**Example 14**

```yaml
sections:
  - type: ad-slot
    primaryAction:
      label: Read the field notes
      url: https://nearfuturelaboratory.com
```

**Example 15 with second action**

```yaml
sections:
  - type: ad-slot
    secondaryAction:
      label: Read the field notes
      url: https://nearfuturelaboratory.com
```

### `short-take-slot`

Reserve a position for the next inventory Short Take in the edition.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"short-take-slot"` | — |
| `renderFor` | Optional | `"public"`, `"preview"`, `"full"`, `"both"` | Edition visibility. Omit or use both to render in both editions; public and preview mean the public preview only. |
| `label` | Optional | string | — |
| `title` | Optional | string | — |
| `items` | Optional | array | Items 1–unlimited. |
| `id` | Optional | string | — |
| `eyebrow` | Optional | string | — |
| `subtitle` | Optional | string | — |
| `startsAt` | Optional | string | — |
| `endsAt` | Optional | string | — |
| `durationMinutes` | Optional | integer or number or string | — |
| `timezone` | Optional | string | — |
| `description` | Optional | string | — |
| `location` | Optional | string | — |
| `url` | Optional | see alternatives / string / object | Format `uri`. |
| `url.href` | Required | string | Format `uri`. |
| `url.url` | Optional | string | Format `uri`. |
| `url.label` | Optional | string | — |
| `url.category` | Optional | string | — |
| `url.role` | Optional | string | — |
| `url.interest` | Optional | see alternatives / string / array | — |
| `url.interest[]` | Array item | string | — |
| `url.interests` | Optional | see alternatives / string / array | — |
| `url.interests[]` | Array item | string | — |
| `url.intent` | Optional | string | — |
| `calendarLabel` | Optional | string | — |
| `calendarLink` | Optional | see alternatives / string / object | Format `uri`. |
| `calendarLink.href` | Required | string | Format `uri`. |
| `calendarLink.url` | Optional | string | Format `uri`. |
| `calendarLink.label` | Optional | string | — |
| `calendarLink.category` | Optional | string | — |
| `calendarLink.role` | Optional | string | — |
| `calendarLink.interest` | Optional | see alternatives / string / array | — |
| `calendarLink.interest[]` | Array item | string | — |
| `calendarLink.interests` | Optional | see alternatives / string / array | — |
| `calendarLink.interests[]` | Array item | string | — |
| `calendarLink.intent` | Optional | string | — |
| `eventLabel` | Optional | string | — |
| `eventLink` | Optional | see alternatives / string / object | Format `uri`. |
| `eventLink.href` | Required | string | Format `uri`. |
| `eventLink.url` | Optional | string | Format `uri`. |
| `eventLink.label` | Optional | string | — |
| `eventLink.category` | Optional | string | — |
| `eventLink.role` | Optional | string | — |
| `eventLink.interest` | Optional | see alternatives / string / array | — |
| `eventLink.interest[]` | Array item | string | — |
| `eventLink.interests` | Optional | see alternatives / string / array | — |
| `eventLink.interests[]` | Array item | string | — |
| `eventLink.intent` | Optional | string | — |
| `displayDate` | Optional | string | — |
| `displayTime` | Optional | string | — |
| `displayWeekday` | Optional | string | — |
| `containerStyles` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `containerStyles.backgroundColor` | Optional | string | — |
| `containerStyles.textColor` | Optional | string | — |
| `containerStyles.headingColor` | Optional | string | — |
| `containerStyles.eyebrowColor` | Optional | string | — |
| `containerStyles.dateColor` | Optional | string | — |
| `containerStyles.timeColor` | Optional | string | — |
| `containerStyles.locationColor` | Optional | string | — |
| `containerStyles.borderColor` | Optional | string | — |
| `containerStyles.borderWidth` | Optional | string | — |
| `containerStyles.dividerColor` | Optional | string | — |
| `containerStyles.dividerWidth` | Optional | string | — |
| `containerStyles.headerPadding` | Optional | string | — |
| `containerStyles.bodyPadding` | Optional | string | — |
| `containerStyles.buttonBackgroundColor` | Optional | string | — |
| `containerStyles.buttonTextColor` | Optional | string | — |
| `containerStyles.buttonBorderColor` | Optional | string | — |
| `containerStyles.buttonBorderWidth` | Optional | string | — |
| `containerStyles.buttonPadding` | Optional | string | — |
| `containerStyles.secondaryLinkColor` | Optional | string | — |
| `contentStyles` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `contentStyles.fontFamily` | Optional | string | — |
| `contentStyles.fontSize` | Optional | string | — |
| `contentStyles.lineHeight` | Optional | string | — |
| `contentStyles.color` | Optional | string | — |
| `eyebrow_color` | Optional | string | — |
| `text_color` | Optional | string | — |
| `background` | Optional | string | — |
| `border_color` | Optional | string | — |
| `border_width` | Optional | integer or string | — |
| `border_radius` | Optional | integer or string | — |
| `font_family` | Optional | string | Use mono, sans, or a CSS font-family stack. Default `"mono"`. Length 1–unlimited. |
| `space_top` | Optional | integer or string | — |
| `space_bottom` | Optional | integer or string | — |
| `button_background` | Optional | string | — |
| `button_text_color` | Optional | string | — |
| `button_border_color` | Optional | string | — |
| `secondary_button_background` | Optional | string | — |
| `secondary_button_text_color` | Optional | string | — |
| `secondary_button_border_color` | Optional | string | — |
| `primaryAction` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `primaryAction.label` | Required | string | — |
| `primaryAction.url` | Required | see alternatives / string / object | Format `uri`. |
| `primaryAction.url.href` | Required | string | Format `uri`. |
| `primaryAction.url.url` | Optional | string | Format `uri`. |
| `primaryAction.url.label` | Optional | string | — |
| `primaryAction.url.category` | Optional | string | — |
| `primaryAction.url.role` | Optional | string | — |
| `primaryAction.url.interest` | Optional | see alternatives / string / array | — |
| `primaryAction.url.interest[]` | Array item | string | — |
| `primaryAction.url.interests` | Optional | see alternatives / string / array | — |
| `primaryAction.url.interests[]` | Array item | string | — |
| `primaryAction.url.intent` | Optional | string | — |
| `secondaryAction` | Optional | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `secondaryAction.label` | Required | string | — |
| `secondaryAction.url` | Required | see alternatives / string / object | Format `uri`. |
| `secondaryAction.url.href` | Required | string | Format `uri`. |
| `secondaryAction.url.url` | Optional | string | Format `uri`. |
| `secondaryAction.url.label` | Optional | string | — |
| `secondaryAction.url.category` | Optional | string | — |
| `secondaryAction.url.role` | Optional | string | — |
| `secondaryAction.url.interest` | Optional | see alternatives / string / array | — |
| `secondaryAction.url.interest[]` | Array item | string | — |
| `secondaryAction.url.interests` | Optional | see alternatives / string / array | — |
| `secondaryAction.url.interests[]` | Array item | string | — |
| `secondaryAction.url.intent` | Optional | string | — |

**Example 1 with background color, second action, typography**

```yaml
sections:
  - type: short-take-slot
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - {}
    renderFor: public
    label: Read the field notes
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    location: Example Location
    url: https://nearfuturelaboratory.com
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
```

**Example 2 with background color, second action, typography**

```yaml
sections:
  - type: short-take-slot
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - {}
    renderFor: public
    label: Read the field notes
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
```

**Example 3 with background color, second action, typography**

```yaml
sections:
  - type: short-take-slot
    renderFor: public
    label: Read the field notes
    title: Field Notes
    items:
      - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - - {}
    id: example-id
    eyebrow: Example Eyebrow
    subtitle: Field Notes
    startsAt: 2026-01-01T10:00:00-08:00
    endsAt: 2026-01-01T11:00:00-08:00
    durationMinutes: 60
    timezone: America/Los_Angeles
    description: <p>Example Description content.</p>
    location: Example Location
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    calendarLabel: Example Calendar label
    calendarLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    eventLabel: Example Event label
    eventLink:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    displayDate: January 1, 2026
    displayTime: 10:00 AM
    displayWeekday: Thursday
    containerStyles:
      backgroundColor: "#ffffff"
      textColor: "#111111"
      headingColor: "#111111"
      eyebrowColor: "#111111"
      dateColor: "#111111"
      timeColor: "#111111"
      locationColor: "#111111"
      borderColor: "#d1d5db"
      borderWidth: 1px
      dividerColor: "#d1d5db"
      dividerWidth: 1px
      headerPadding: 16px
      bodyPadding: 16px
      buttonBackgroundColor: "#ffffff"
      buttonTextColor: "#111111"
      buttonBorderColor: "#d1d5db"
      buttonBorderWidth: 1px
      buttonPadding: 16px
      secondaryLinkColor: "#111111"
    contentStyles:
      fontFamily: Arial, Helvetica, sans-serif
      fontSize: 16px
      lineHeight: "1.5"
      color: "#111111"
    eyebrow_color: "#111111"
    text_color: "#111111"
    background: "#ffffff"
    border_color: "#d1d5db"
    border_width: 600
    border_radius: 8
    font_family: mono
    space_top: 16
    space_bottom: 16
    button_background: "#111111"
    button_text_color: "#111111"
    button_border_color: "#d1d5db"
    secondary_button_background: "#111111"
    secondary_button_text_color: "#111111"
    secondary_button_border_color: "#d1d5db"
    primaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
    secondaryAction:
      label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
```

**Example 4**

```yaml
sections:
  - type: short-take-slot
    renderFor: preview
```

**Example 5**

```yaml
sections:
  - type: short-take-slot
    renderFor: full
```

**Example 6**

```yaml
sections:
  - type: short-take-slot
    renderFor: both
```

**Example 7**

```yaml
sections:
  - type: short-take-slot
    durationMinutes: Field Notes
```

**Example 8**

```yaml
sections:
  - type: short-take-slot
    calendarLink: https://nearfuturelaboratory.com
```

**Example 9**

```yaml
sections:
  - type: short-take-slot
    eventLink: https://nearfuturelaboratory.com
```

**Example 10**

```yaml
sections:
  - type: short-take-slot
    border_width: Field Notes
```

**Example 11**

```yaml
sections:
  - type: short-take-slot
    border_radius: 16px
```

**Example 12**

```yaml
sections:
  - type: short-take-slot
    space_top: Field Notes
```

**Example 13**

```yaml
sections:
  - type: short-take-slot
    space_bottom: Field Notes
```

**Example 14**

```yaml
sections:
  - type: short-take-slot
    primaryAction:
      label: Read the field notes
      url: https://nearfuturelaboratory.com
```

**Example 15 with second action**

```yaml
sections:
  - type: short-take-slot
    secondaryAction:
      label: Read the field notes
      url: https://nearfuturelaboratory.com
```

### `ad-block`

Insert a standalone ad from Editorial inventory. Supply an existing `adId`; the build supplies the artwork, destination, and available copy.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"ad-block"` | — |
| `renderFor` | Compatibility | `"public"`, `"preview"`, `"full"`, `"both"` | Edition visibility. Omit or use both to render in both editions; public and preview mean the public preview only. |
| `label` | Compatibility | string | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].adId` | Required | string | Editorial inventory ID. The email renders the ad's optional endorsement as live text above its source image. Pattern `\S`. |
| `id` | Compatibility | string | — |
| `eyebrow` | Compatibility | string | — |
| `subtitle` | Compatibility | string | — |
| `startsAt` | Compatibility | string | — |
| `endsAt` | Compatibility | string | — |
| `durationMinutes` | Compatibility | integer or number or string | — |
| `timezone` | Compatibility | string | — |
| `description` | Optional | string | — |
| `location` | Compatibility | string | — |
| `url` | Compatibility | see alternatives / string / object | Format `uri`. |
| `url.href` | Compatibility | string | Format `uri`. |
| `url.url` | Compatibility | string | Format `uri`. |
| `url.label` | Compatibility | string | — |
| `url.category` | Compatibility | string | — |
| `url.role` | Compatibility | string | — |
| `url.interest` | Compatibility | see alternatives / string / array | — |
| `url.interest[]` | Compatibility | string | — |
| `url.interests` | Compatibility | see alternatives / string / array | — |
| `url.interests[]` | Compatibility | string | — |
| `url.intent` | Compatibility | string | — |
| `calendarLabel` | Compatibility | string | — |
| `calendarLink` | Compatibility | see alternatives / string / object | Format `uri`. |
| `calendarLink.href` | Compatibility | string | Format `uri`. |
| `calendarLink.url` | Compatibility | string | Format `uri`. |
| `calendarLink.label` | Compatibility | string | — |
| `calendarLink.category` | Compatibility | string | — |
| `calendarLink.role` | Compatibility | string | — |
| `calendarLink.interest` | Compatibility | see alternatives / string / array | — |
| `calendarLink.interest[]` | Compatibility | string | — |
| `calendarLink.interests` | Compatibility | see alternatives / string / array | — |
| `calendarLink.interests[]` | Compatibility | string | — |
| `calendarLink.intent` | Compatibility | string | — |
| `eventLabel` | Compatibility | string | — |
| `eventLink` | Compatibility | see alternatives / string / object | Format `uri`. |
| `eventLink.href` | Compatibility | string | Format `uri`. |
| `eventLink.url` | Compatibility | string | Format `uri`. |
| `eventLink.label` | Compatibility | string | — |
| `eventLink.category` | Compatibility | string | — |
| `eventLink.role` | Compatibility | string | — |
| `eventLink.interest` | Compatibility | see alternatives / string / array | — |
| `eventLink.interest[]` | Compatibility | string | — |
| `eventLink.interests` | Compatibility | see alternatives / string / array | — |
| `eventLink.interests[]` | Compatibility | string | — |
| `eventLink.intent` | Compatibility | string | — |
| `displayDate` | Compatibility | string | — |
| `displayTime` | Compatibility | string | — |
| `displayWeekday` | Compatibility | string | — |
| `containerStyles` | Compatibility | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `containerStyles.backgroundColor` | Compatibility | string | — |
| `containerStyles.textColor` | Compatibility | string | — |
| `containerStyles.headingColor` | Compatibility | string | — |
| `containerStyles.eyebrowColor` | Compatibility | string | — |
| `containerStyles.dateColor` | Compatibility | string | — |
| `containerStyles.timeColor` | Compatibility | string | — |
| `containerStyles.locationColor` | Compatibility | string | — |
| `containerStyles.borderColor` | Compatibility | string | — |
| `containerStyles.borderWidth` | Compatibility | string | — |
| `containerStyles.dividerColor` | Compatibility | string | — |
| `containerStyles.dividerWidth` | Compatibility | string | — |
| `containerStyles.headerPadding` | Compatibility | string | — |
| `containerStyles.bodyPadding` | Compatibility | string | — |
| `containerStyles.buttonBackgroundColor` | Compatibility | string | — |
| `containerStyles.buttonTextColor` | Compatibility | string | — |
| `containerStyles.buttonBorderColor` | Compatibility | string | — |
| `containerStyles.buttonBorderWidth` | Compatibility | string | — |
| `containerStyles.buttonPadding` | Compatibility | string | — |
| `containerStyles.secondaryLinkColor` | Compatibility | string | — |
| `contentStyles` | Compatibility | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `contentStyles.fontFamily` | Compatibility | string | — |
| `contentStyles.fontSize` | Compatibility | string | — |
| `contentStyles.lineHeight` | Compatibility | string | — |
| `contentStyles.color` | Compatibility | string | — |
| `eyebrow_color` | Compatibility | string | — |
| `text_color` | Compatibility | string | — |
| `background` | Compatibility | string | — |
| `border_color` | Compatibility | string | — |
| `border_width` | Compatibility | integer or string | — |
| `border_radius` | Compatibility | integer or string | — |
| `font_family` | Compatibility | string | Use mono, sans, or a CSS font-family stack. Default `"mono"`. Length 1–unlimited. |
| `space_top` | Compatibility | integer or string | — |
| `space_bottom` | Compatibility | integer or string | — |
| `button_background` | Compatibility | string | — |
| `button_text_color` | Compatibility | string | — |
| `button_border_color` | Compatibility | string | — |
| `secondary_button_background` | Compatibility | string | — |
| `secondary_button_text_color` | Compatibility | string | — |
| `secondary_button_border_color` | Compatibility | string | — |
| `primaryAction` | Compatibility | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `primaryAction.label` | Compatibility | string | — |
| `primaryAction.url` | Compatibility | see alternatives / string / object | Format `uri`. |
| `primaryAction.url.href` | Compatibility | string | Format `uri`. |
| `primaryAction.url.url` | Compatibility | string | Format `uri`. |
| `primaryAction.url.label` | Compatibility | string | — |
| `primaryAction.url.category` | Compatibility | string | — |
| `primaryAction.url.role` | Compatibility | string | — |
| `primaryAction.url.interest` | Compatibility | see alternatives / string / array | — |
| `primaryAction.url.interest[]` | Compatibility | string | — |
| `primaryAction.url.interests` | Compatibility | see alternatives / string / array | — |
| `primaryAction.url.interests[]` | Compatibility | string | — |
| `primaryAction.url.intent` | Compatibility | string | — |
| `secondaryAction` | Compatibility | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `secondaryAction.label` | Compatibility | string | — |
| `secondaryAction.url` | Compatibility | see alternatives / string / object | Format `uri`. |
| `secondaryAction.url.href` | Compatibility | string | Format `uri`. |
| `secondaryAction.url.url` | Compatibility | string | Format `uri`. |
| `secondaryAction.url.label` | Compatibility | string | — |
| `secondaryAction.url.category` | Compatibility | string | — |
| `secondaryAction.url.role` | Compatibility | string | — |
| `secondaryAction.url.interest` | Compatibility | see alternatives / string / array | — |
| `secondaryAction.url.interest[]` | Compatibility | string | — |
| `secondaryAction.url.interests` | Compatibility | see alternatives / string / array | — |
| `secondaryAction.url.interests[]` | Compatibility | string | — |
| `secondaryAction.url.intent` | Compatibility | string | — |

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

**Example 4**

```yaml
sections:
  - type: ad-block
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - adId: the-manual-pb-interstitial-01
```

### `short-take`

Render a Short Take from its inventory reference. Keep overrides next to the item that names the `shortTakeId`.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"short-take"` | — |
| `renderFor` | Compatibility | `"public"`, `"preview"`, `"full"`, `"both"` | Edition visibility. Omit or use both to render in both editions; public and preview mean the public preview only. |
| `label` | Compatibility | string | — |
| `title` | Optional | string | — |
| `items` | Required | array | Hydrates the canonical Geist Bold SHORT TAKES brand rail from the registry; lockup.brandRail: false omits the complete rail. Footer CTAs link to the record destination when one is present. Items 1–1. |
| `items[]` | Array item | object | — |
| `items[].shortTakeId` | Required | string | Pattern `\S`. |
| `items[].headlineFontSize` | Optional | string | Headline font size for this Short Take only. Omit to keep the template default. Pattern `^[1-9][0-9]*px$`. |
| `items[].headlineLineHeight` | Optional | string | Headline line height for this Short Take only. Omit to keep the template default. Pattern `^[1-9][0-9]*px$`. |
| `items[].bodyFontSize` | Optional | string | Body font size for this Short Take only. Omit to keep the template default. Default `"16px"`. Pattern `^[1-9][0-9]*px$`. |
| `items[].bodyLineHeight` | Optional | string | Body line height for this Short Take only. Omit to keep the template default. Default `"20px"`. Pattern `^[1-9][0-9]*px$`. |
| `id` | Compatibility | string | — |
| `eyebrow` | Compatibility | string | — |
| `subtitle` | Compatibility | string | — |
| `startsAt` | Compatibility | string | — |
| `endsAt` | Compatibility | string | — |
| `durationMinutes` | Compatibility | integer or number or string | — |
| `timezone` | Compatibility | string | — |
| `description` | Optional | string | — |
| `location` | Compatibility | string | — |
| `url` | Compatibility | see alternatives / string / object | Format `uri`. |
| `url.href` | Compatibility | string | Format `uri`. |
| `url.url` | Compatibility | string | Format `uri`. |
| `url.label` | Compatibility | string | — |
| `url.category` | Compatibility | string | — |
| `url.role` | Compatibility | string | — |
| `url.interest` | Compatibility | see alternatives / string / array | — |
| `url.interest[]` | Compatibility | string | — |
| `url.interests` | Compatibility | see alternatives / string / array | — |
| `url.interests[]` | Compatibility | string | — |
| `url.intent` | Compatibility | string | — |
| `calendarLabel` | Compatibility | string | — |
| `calendarLink` | Compatibility | see alternatives / string / object | Format `uri`. |
| `calendarLink.href` | Compatibility | string | Format `uri`. |
| `calendarLink.url` | Compatibility | string | Format `uri`. |
| `calendarLink.label` | Compatibility | string | — |
| `calendarLink.category` | Compatibility | string | — |
| `calendarLink.role` | Compatibility | string | — |
| `calendarLink.interest` | Compatibility | see alternatives / string / array | — |
| `calendarLink.interest[]` | Compatibility | string | — |
| `calendarLink.interests` | Compatibility | see alternatives / string / array | — |
| `calendarLink.interests[]` | Compatibility | string | — |
| `calendarLink.intent` | Compatibility | string | — |
| `eventLabel` | Compatibility | string | — |
| `eventLink` | Compatibility | see alternatives / string / object | Format `uri`. |
| `eventLink.href` | Compatibility | string | Format `uri`. |
| `eventLink.url` | Compatibility | string | Format `uri`. |
| `eventLink.label` | Compatibility | string | — |
| `eventLink.category` | Compatibility | string | — |
| `eventLink.role` | Compatibility | string | — |
| `eventLink.interest` | Compatibility | see alternatives / string / array | — |
| `eventLink.interest[]` | Compatibility | string | — |
| `eventLink.interests` | Compatibility | see alternatives / string / array | — |
| `eventLink.interests[]` | Compatibility | string | — |
| `eventLink.intent` | Compatibility | string | — |
| `displayDate` | Compatibility | string | — |
| `displayTime` | Compatibility | string | — |
| `displayWeekday` | Compatibility | string | — |
| `containerStyles` | Compatibility | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `containerStyles.backgroundColor` | Compatibility | string | — |
| `containerStyles.textColor` | Compatibility | string | — |
| `containerStyles.headingColor` | Compatibility | string | — |
| `containerStyles.eyebrowColor` | Compatibility | string | — |
| `containerStyles.dateColor` | Compatibility | string | — |
| `containerStyles.timeColor` | Compatibility | string | — |
| `containerStyles.locationColor` | Compatibility | string | — |
| `containerStyles.borderColor` | Compatibility | string | — |
| `containerStyles.borderWidth` | Compatibility | string | — |
| `containerStyles.dividerColor` | Compatibility | string | — |
| `containerStyles.dividerWidth` | Compatibility | string | — |
| `containerStyles.headerPadding` | Compatibility | string | — |
| `containerStyles.bodyPadding` | Compatibility | string | — |
| `containerStyles.buttonBackgroundColor` | Compatibility | string | — |
| `containerStyles.buttonTextColor` | Compatibility | string | — |
| `containerStyles.buttonBorderColor` | Compatibility | string | — |
| `containerStyles.buttonBorderWidth` | Compatibility | string | — |
| `containerStyles.buttonPadding` | Compatibility | string | — |
| `containerStyles.secondaryLinkColor` | Compatibility | string | — |
| `contentStyles` | Compatibility | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `contentStyles.fontFamily` | Compatibility | string | — |
| `contentStyles.fontSize` | Compatibility | string | — |
| `contentStyles.lineHeight` | Compatibility | string | — |
| `contentStyles.color` | Compatibility | string | — |
| `eyebrow_color` | Compatibility | string | — |
| `text_color` | Compatibility | string | — |
| `background` | Compatibility | string | — |
| `border_color` | Compatibility | string | — |
| `border_width` | Compatibility | integer or string | — |
| `border_radius` | Compatibility | integer or string | — |
| `font_family` | Compatibility | string | Use mono, sans, or a CSS font-family stack. Default `"mono"`. Length 1–unlimited. |
| `space_top` | Compatibility | integer or string | — |
| `space_bottom` | Compatibility | integer or string | — |
| `button_background` | Compatibility | string | — |
| `button_text_color` | Compatibility | string | — |
| `button_border_color` | Compatibility | string | — |
| `secondary_button_background` | Compatibility | string | — |
| `secondary_button_text_color` | Compatibility | string | — |
| `secondary_button_border_color` | Compatibility | string | — |
| `primaryAction` | Compatibility | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `primaryAction.label` | Compatibility | string | — |
| `primaryAction.url` | Compatibility | see alternatives / string / object | Format `uri`. |
| `primaryAction.url.href` | Compatibility | string | Format `uri`. |
| `primaryAction.url.url` | Compatibility | string | Format `uri`. |
| `primaryAction.url.label` | Compatibility | string | — |
| `primaryAction.url.category` | Compatibility | string | — |
| `primaryAction.url.role` | Compatibility | string | — |
| `primaryAction.url.interest` | Compatibility | see alternatives / string / array | — |
| `primaryAction.url.interest[]` | Compatibility | string | — |
| `primaryAction.url.interests` | Compatibility | see alternatives / string / array | — |
| `primaryAction.url.interests[]` | Compatibility | string | — |
| `primaryAction.url.intent` | Compatibility | string | — |
| `secondaryAction` | Compatibility | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `secondaryAction.label` | Compatibility | string | — |
| `secondaryAction.url` | Compatibility | see alternatives / string / object | Format `uri`. |
| `secondaryAction.url.href` | Compatibility | string | Format `uri`. |
| `secondaryAction.url.url` | Compatibility | string | Format `uri`. |
| `secondaryAction.url.label` | Compatibility | string | — |
| `secondaryAction.url.category` | Compatibility | string | — |
| `secondaryAction.url.role` | Compatibility | string | — |
| `secondaryAction.url.interest` | Compatibility | see alternatives / string / array | — |
| `secondaryAction.url.interest[]` | Compatibility | string | — |
| `secondaryAction.url.interests` | Compatibility | see alternatives / string / array | — |
| `secondaryAction.url.interests[]` | Compatibility | string | — |
| `secondaryAction.url.intent` | Compatibility | string | — |

**Example 1**

```yaml
sections:
  - type: short-take
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - shortTakeId: handbook-of-homemade-compute
```

**Example 2**

```yaml
sections:
  - type: short-take
    title: Field Notes
    items:
      - shortTakeId: handbook-of-homemade-compute
        headlineFontSize: 26px
        headlineLineHeight: 32px
        bodyFontSize: 18px
        bodyLineHeight: 24px
    description: <p>Example Description content.</p>
```

**Example 3**

```yaml
sections:
  - type: short-take
    items:
      - shortTakeId: handbook-of-homemade-compute
        headlineFontSize: 26px
        headlineLineHeight: 32px
        bodyFontSize: 18px
        bodyLineHeight: 24px
```

### brand

Configure brand in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `brand` | Optional | object | — |
| `brand.name` | Optional | string | — |
| `brand.logoUrl` | Optional | string | Format `uri`. |
| `brand.logoAlt` | Optional | string | — |
| `brand.logoWidth` | Optional | string or number | — |
| `brand.logoLink` | Optional | see alternatives / string / object | Format `uri`. |
| `brand.logoLink.href` | Required | string | Format `uri`. |
| `brand.logoLink.url` | Optional | string | Format `uri`. |
| `brand.logoLink.label` | Optional | string | — |
| `brand.logoLink.category` | Optional | string | — |
| `brand.logoLink.role` | Optional | string | — |
| `brand.logoLink.interest` | Optional | see alternatives / string / array | — |
| `brand.logoLink.interest[]` | Array item | string | — |
| `brand.logoLink.interests` | Optional | see alternatives / string / array | — |
| `brand.logoLink.interests[]` | Array item | string | — |
| `brand.logoLink.intent` | Optional | string | — |
| `brand.navLinks` | Optional | array | — |
| `brand.navLinks[]` | Array item | object | — |
| `brand.navLinks[].label` | Required | string | — |
| `brand.navLinks[].text` | Optional | string | — |
| `brand.navLinks[].href` | Optional | see alternatives / string / object | Format `uri`. |
| `brand.navLinks[].href.href` | Required | string | Format `uri`. |
| `brand.navLinks[].href.url` | Optional | string | Format `uri`. |
| `brand.navLinks[].href.label` | Optional | string | — |
| `brand.navLinks[].href.category` | Optional | string | — |
| `brand.navLinks[].href.role` | Optional | string | — |
| `brand.navLinks[].href.interest` | Optional | see alternatives / string / array | — |
| `brand.navLinks[].href.interest[]` | Array item | string | — |
| `brand.navLinks[].href.interests` | Optional | see alternatives / string / array | — |
| `brand.navLinks[].href.interests[]` | Array item | string | — |
| `brand.navLinks[].href.intent` | Optional | string | — |
| `brand.navLinks[].url` | Optional | see alternatives / string / object | Format `uri`. |
| `brand.navLinks[].url.href` | Required | string | Format `uri`. |
| `brand.navLinks[].url.url` | Optional | string | Format `uri`. |
| `brand.navLinks[].url.label` | Optional | string | — |
| `brand.navLinks[].url.category` | Optional | string | — |
| `brand.navLinks[].url.role` | Optional | string | — |
| `brand.navLinks[].url.interest` | Optional | see alternatives / string / array | — |
| `brand.navLinks[].url.interest[]` | Array item | string | — |
| `brand.navLinks[].url.interests` | Optional | see alternatives / string / array | — |
| `brand.navLinks[].url.interests[]` | Array item | string | — |
| `brand.navLinks[].url.intent` | Optional | string | — |

**Example 1**

```yaml
brand:
  name: Example Name
  logoUrl: https://fpoimg.com/200x50?text=Logo%20url&bg_color=e6e6e6&text_color=4FAAAA
  logoAlt: Image description for accessibility
  logoWidth: "200"
  logoLink: https://nearfuturelaboratory.com
  navLinks:
    - label: Read the field notes
      text: Example Text
      href:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
```

**Example 2**

```yaml
brand:
  name: Example Name
  logoUrl: https://fpoimg.com/200x50?text=Logo%20url&bg_color=e6e6e6&text_color=4FAAAA
  logoAlt: Image description for accessibility
  logoWidth: "200"
  logoLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest: Example Interest
    interests: Example Interests
    intent: Example Intent
  navLinks:
    - label: Read the field notes
      text: Example Text
      href:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
```

**Example 3**

```yaml
brand:
  name: Example Name
  logoUrl: https://fpoimg.com/200x50?text=Logo%20url&bg_color=e6e6e6&text_color=4FAAAA
  logoAlt: Image description for accessibility
  logoWidth: "200"
  logoLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest:
      - Example Interest
    interests:
      - Example Interests
    intent: Example Intent
  navLinks:
    - label: Read the field notes
      text: Example Text
      href:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
    - label: Read the field notes
      text: Example Text
      href:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    - label: Read the field notes
      text: Example Text
      href: https://nearfuturelaboratory.com
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    - label: Read the field notes
      text: Example Text
      href:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
      url: https://nearfuturelaboratory.com
```

**Example 4**

```yaml
brand:
  logoWidth: 600
```

### hero

Configure hero in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `hero` | Optional | object | — |
| `hero.eyebrow` | Optional | string | — |
| `hero.headline` | Required | string | — |
| `hero.headlineSize` | Legacy | `"default"`, `"compact"` | Legacy compatibility field; both values now use the template default of 32px desktop / 22px mobile. All section and offer headlines use 22px. |
| `hero.subhead` | Optional | string | — |
| `hero.body` | Optional | string | HTML copy. Embedded images are sized to fit their Brain Dead email column. |
| `hero.image` | Optional | string | Format `uri`. |
| `hero.imageAlt` | Optional | string | — |
| `hero.imageLink` | Optional | see alternatives / `"none"` / string / object | Optional image destination override. When omitted, the hero image uses hero.ctaLink, then legacy shopLink. Use 'none' to keep the hero image unlinked; tracked link objects are normalized to their href during the build. Format `uri`. |
| `hero.imageLink.href` | Required | string | Format `uri`. |
| `hero.imageLink.url` | Optional | string | Format `uri`. |
| `hero.imageLink.label` | Optional | string | — |
| `hero.imageLink.category` | Optional | string | — |
| `hero.imageLink.role` | Optional | string | — |
| `hero.imageLink.interest` | Optional | see alternatives / string / array | — |
| `hero.imageLink.interest[]` | Array item | string | — |
| `hero.imageLink.interests` | Optional | see alternatives / string / array | — |
| `hero.imageLink.interests[]` | Array item | string | — |
| `hero.imageLink.intent` | Optional | string | — |
| `hero.ctaText` | Optional | string | — |
| `hero.ctaLink` | Optional | see alternatives / string / object | Format `uri`. |
| `hero.ctaLink.href` | Required | string | Format `uri`. |
| `hero.ctaLink.url` | Optional | string | Format `uri`. |
| `hero.ctaLink.label` | Optional | string | — |
| `hero.ctaLink.category` | Optional | string | — |
| `hero.ctaLink.role` | Optional | string | — |
| `hero.ctaLink.interest` | Optional | see alternatives / string / array | — |
| `hero.ctaLink.interest[]` | Array item | string | — |
| `hero.ctaLink.interests` | Optional | see alternatives / string / array | — |
| `hero.ctaLink.interests[]` | Array item | string | — |
| `hero.ctaLink.intent` | Optional | string | — |

**Example 1**

```yaml
hero:
  headline: Field Notes
  eyebrow: Example Eyebrow
  subhead: Example Subhead
  body: <p>Example Body content.</p>
  image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
  imageAlt: Image description for accessibility
  imageLink: none
  ctaText: Read more
  ctaLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest: Example Interest
    interests: Example Interests
    intent: Example Intent
```

**Example 2**

```yaml
hero:
  eyebrow: Example Eyebrow
  headline: Field Notes
  subhead: Example Subhead
  body: <p>Example Body content.</p>
  image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
  imageAlt: Image description for accessibility
  imageLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest: Example Interest
    interests: Example Interests
    intent: Example Intent
  ctaText: Read more
  ctaLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest: Example Interest
    interests: Example Interests
    intent: Example Intent
```

**Example 3**

```yaml
hero:
  eyebrow: Example Eyebrow
  headline: Field Notes
  subhead: Example Subhead
  body: <p>Example Body content.</p>
  image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
  imageAlt: Image description for accessibility
  imageLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest:
      - Example Interest
    interests:
      - Example Interests
    intent: Example Intent
  ctaText: Read more
  ctaLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest:
      - Example Interest
    interests:
      - Example Interests
    intent: Example Intent
```

**Example 4**

```yaml
hero:
  headline: Field Notes
  ctaLink: https://nearfuturelaboratory.com
```

### books

Configure books in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `books` | Optional | array | Deprecated legacy dual-column items. Use sections[] with type dual-column instead. Items 1–unlimited. |
| `books[]` | Array item | object | — |
| `books[].kicker` | Optional | string | — |
| `books[].format` | Optional | string | — |
| `books[].title` | Required | string | — |
| `books[].content` | Optional | object | — |
| `books[].content.id` | Optional | string | Length 1–unlimited. |
| `books[].content.label` | Optional | string | Length 1–unlimited. |
| `books[].content.category` | Optional | string | Length 1–unlimited. |
| `books[].content.tags` | Optional | array | — |
| `books[].content.tags[]` | Array item | string | Length 1–unlimited. |
| `books[].subtitle` | Optional | string | — |
| `books[].body` | Optional | string | HTML copy. Embedded images are sized to fit their Brain Dead email column. |
| `books[].image` | Optional | string | Format `uri`. |
| `books[].imageAlt` | Optional | string | — |
| `books[].price` | Optional | string | — |
| `books[].link` | Optional | see alternatives / string / object | Format `uri`. |
| `books[].link.href` | Required | string | Format `uri`. |
| `books[].link.url` | Optional | string | Format `uri`. |
| `books[].link.label` | Optional | string | — |
| `books[].link.category` | Optional | string | — |
| `books[].link.role` | Optional | string | — |
| `books[].link.interest` | Optional | see alternatives / string / array | — |
| `books[].link.interest[]` | Array item | string | — |
| `books[].link.interests` | Optional | see alternatives / string / array | — |
| `books[].link.interests[]` | Array item | string | — |
| `books[].link.intent` | Optional | string | — |
| `books[].ctaText` | Optional | string | — |

**Example 1 with tracked link**

```yaml
books:
  - kicker: Example Kicker
    format: Example Format
    title: Field Notes
    content:
      id: example-id
      label: Read the field notes
      category: Example Category
      tags:
        - Example Tags
    subtitle: Field Notes
    body: <p>Example Body content.</p>
    image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
    imageAlt: Image description for accessibility
    price: Example Price
    link:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    ctaText: Read more
```

**Example 2 with tracked link**

```yaml
books:
  - kicker: Example Kicker
    format: Example Format
    title: Field Notes
    content:
      id: example-id
      label: Read the field notes
      category: Example Category
      tags:
        - Example Tags
    subtitle: Field Notes
    body: <p>Example Body content.</p>
    image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
    imageAlt: Image description for accessibility
    price: Example Price
    link:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    ctaText: Read more
  - kicker: Example Kicker
    format: Example Format
    title: Field Notes
    content:
      id: example-id
      label: Read the field notes
      category: Example Category
      tags:
        - Example Tags
    subtitle: Field Notes
    body: <p>Example Body content.</p>
    image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
    imageAlt: Image description for accessibility
    price: Example Price
    link:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    ctaText: Read more
  - title: Field Notes
    kicker: Example Kicker
    format: Example Format
    content:
      id: example-id
      label: Read the field notes
      category: Example Category
      tags:
        - Example Tags
    subtitle: Field Notes
    body: <p>Example Body content.</p>
    image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
    imageAlt: Image description for accessibility
    price: Example Price
    link: https://nearfuturelaboratory.com
    ctaText: Read more
```

**Example 3**

```yaml
{}
```

### offer

Configure offer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `offer` | Optional | object | — |
| `offer.eyebrow` | Optional | string | — |
| `offer.headline` | Optional | string | — |
| `offer.body` | Optional | string | HTML copy. Embedded images are sized to fit their Brain Dead email column. |
| `offer.ctaText` | Optional | string | — |
| `offer.ctaLink` | Optional | see alternatives / string / object | Format `uri`. |
| `offer.ctaLink.href` | Required | string | Format `uri`. |
| `offer.ctaLink.url` | Optional | string | Format `uri`. |
| `offer.ctaLink.label` | Optional | string | — |
| `offer.ctaLink.category` | Optional | string | — |
| `offer.ctaLink.role` | Optional | string | — |
| `offer.ctaLink.interest` | Optional | see alternatives / string / array | — |
| `offer.ctaLink.interest[]` | Array item | string | — |
| `offer.ctaLink.interests` | Optional | see alternatives / string / array | — |
| `offer.ctaLink.interests[]` | Array item | string | — |
| `offer.ctaLink.intent` | Optional | string | — |

**Example 1**

```yaml
offer:
  eyebrow: Example Eyebrow
  headline: Field Notes
  body: <p>Example Body content.</p>
  ctaText: Read more
  ctaLink: https://nearfuturelaboratory.com
```

**Example 2**

```yaml
offer:
  eyebrow: Example Eyebrow
  headline: Field Notes
  body: <p>Example Body content.</p>
  ctaText: Read more
  ctaLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest: Example Interest
    interests: Example Interests
    intent: Example Intent
```

**Example 3**

```yaml
offer:
  eyebrow: Example Eyebrow
  headline: Field Notes
  body: <p>Example Body content.</p>
  ctaText: Read more
  ctaLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest:
      - Example Interest
    interests:
      - Example Interests
    intent: Example Intent
```

### bottomCta

Configure bottomcta in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `bottomCta` | Optional | object | — |
| `bottomCta.eyebrow` | Optional | string | — |
| `bottomCta.headline` | Optional | string | — |
| `bottomCta.body` | Optional | string | HTML copy. Embedded images are sized to fit their Brain Dead email column. |
| `bottomCta.ctaText` | Optional | string | — |
| `bottomCta.ctaLink` | Optional | see alternatives / string / object | Format `uri`. |
| `bottomCta.ctaLink.href` | Required | string | Format `uri`. |
| `bottomCta.ctaLink.url` | Optional | string | Format `uri`. |
| `bottomCta.ctaLink.label` | Optional | string | — |
| `bottomCta.ctaLink.category` | Optional | string | — |
| `bottomCta.ctaLink.role` | Optional | string | — |
| `bottomCta.ctaLink.interest` | Optional | see alternatives / string / array | — |
| `bottomCta.ctaLink.interest[]` | Array item | string | — |
| `bottomCta.ctaLink.interests` | Optional | see alternatives / string / array | — |
| `bottomCta.ctaLink.interests[]` | Array item | string | — |
| `bottomCta.ctaLink.intent` | Optional | string | — |

**Example 1**

```yaml
bottomCta:
  eyebrow: Example Eyebrow
  headline: Field Notes
  body: <p>Example Body content.</p>
  ctaText: Read more
  ctaLink: https://nearfuturelaboratory.com
```

**Example 2**

```yaml
bottomCta:
  eyebrow: Example Eyebrow
  headline: Field Notes
  body: <p>Example Body content.</p>
  ctaText: Read more
  ctaLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest: Example Interest
    interests: Example Interests
    intent: Example Intent
```

**Example 3**

```yaml
bottomCta:
  eyebrow: Example Eyebrow
  headline: Field Notes
  body: <p>Example Body content.</p>
  ctaText: Read more
  ctaLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest:
      - Example Interest
    interests:
      - Example Interests
    intent: Example Intent
```

### footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footer` | Optional | object | — |
| `footer.logo` | Optional | object | Optional footer logo. Supply approved artwork and its alternative text. |
| `footer.logo.src` | Required | string | Absolute URL for the complete logo artwork. Format `uri`. Pattern `^https?://`. |
| `footer.logo.alt` | Required | string | Text identifying the logo's brand. Pattern `\S`. |
| `footer.logo.width` | Optional | integer | Display width in pixels. Height follows the artwork's aspect ratio. Default `64`. Range 1–120. |
| `footer.logo.placement` | Optional | `"top-left"`, `"top-center"`, `"beside-address"`, `"bottom-right"` | Place the logo above the copy, beside the address, or after the footer links. The address layout stacks on narrow screens and falls back to top-left when there is no address. Default `"top-left"`. |
| `footer.logo.link` | Optional | see alternatives / string / object | Format `uri`. |
| `footer.logo.link.href` | Required | string | Format `uri`. |
| `footer.logo.link.url` | Optional | string | Format `uri`. |
| `footer.logo.link.label` | Optional | string | — |
| `footer.logo.link.category` | Optional | string | — |
| `footer.logo.link.role` | Optional | string | — |
| `footer.logo.link.interest` | Optional | see alternatives / string / array | — |
| `footer.logo.link.interest[]` | Array item | string | — |
| `footer.logo.link.interests` | Optional | see alternatives / string / array | — |
| `footer.logo.link.interests[]` | Array item | string | — |
| `footer.logo.link.intent` | Optional | string | — |
| `footer.paragraphs` | Optional | array | — |
| `footer.paragraphs[]` | Array item | string | — |
| `footer.address` | Optional | string | — |
| `footer.socialLinks` | Optional | array | — |
| `footer.socialLinks[]` | Array item | object | — |
| `footer.socialLinks[].label` | Required | string | — |
| `footer.socialLinks[].text` | Optional | string | — |
| `footer.socialLinks[].title` | Optional | string | — |
| `footer.socialLinks[].href` | Optional | see alternatives / string / object | Format `uri`. |
| `footer.socialLinks[].href.href` | Required | string | Format `uri`. |
| `footer.socialLinks[].href.url` | Optional | string | Format `uri`. |
| `footer.socialLinks[].href.label` | Optional | string | — |
| `footer.socialLinks[].href.category` | Optional | string | — |
| `footer.socialLinks[].href.role` | Optional | string | — |
| `footer.socialLinks[].href.interest` | Optional | see alternatives / string / array | — |
| `footer.socialLinks[].href.interest[]` | Array item | string | — |
| `footer.socialLinks[].href.interests` | Optional | see alternatives / string / array | — |
| `footer.socialLinks[].href.interests[]` | Array item | string | — |
| `footer.socialLinks[].href.intent` | Optional | string | — |
| `footer.socialLinks[].url` | Required | see alternatives / string / object | Format `uri`. |
| `footer.socialLinks[].url.href` | Required | string | Format `uri`. |
| `footer.socialLinks[].url.url` | Optional | string | Format `uri`. |
| `footer.socialLinks[].url.label` | Optional | string | — |
| `footer.socialLinks[].url.category` | Optional | string | — |
| `footer.socialLinks[].url.role` | Optional | string | — |
| `footer.socialLinks[].url.interest` | Optional | see alternatives / string / array | — |
| `footer.socialLinks[].url.interest[]` | Array item | string | — |
| `footer.socialLinks[].url.interests` | Optional | see alternatives / string / array | — |
| `footer.socialLinks[].url.interests[]` | Array item | string | — |
| `footer.socialLinks[].url.intent` | Optional | string | — |
| `footer.footerCta` | Optional | object | — |
| `footer.footerCta.enabled` | Optional | boolean | — |
| `footer.footerCta.variant` | Optional | string | — |
| `footer.unsubscribeLabel` | Optional | string | — |
| `footer.unsubscribeLink` | Optional | string | Default `"[unsubscribe]"`. |

**Example 1**

```yaml
footer:
  paragraphs:
    - Example Paragraphs
  address: © 2025 Your Company<br>City, State<br>Country
  socialLinks:
    - label: Read the field notes
      text: Example Text
      title: Field Notes
      href:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
  footerCta:
    enabled: false
    variant: Example Variant
  unsubscribeLabel: Example Unsubscribe label
  unsubscribeLink: "[unsubscribe]"
```

**Example 2 with tracked link**

```yaml
footer:
  logo:
    src: https://example.com/studio.jpg
    alt: A drafting table beside an open studio window.
    width: 64
    placement: top-left
    link:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
  paragraphs:
    - Example Paragraphs
  address: © 2025 Your Company<br>City, State<br>Country
  socialLinks:
    - label: Read the field notes
      text: Example Text
      title: Field Notes
      href:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
    - label: Read the field notes
      text: Example Text
      title: Field Notes
      href:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    - label: Read the field notes
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
      text: Example Text
      title: Field Notes
      href: https://nearfuturelaboratory.com
    - label: Read the field notes
      url: https://nearfuturelaboratory.com
      text: Example Text
      title: Field Notes
      href:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest:
          - Example Interest
        interests:
          - Example Interests
        intent: Example Intent
  footerCta:
    enabled: false
    variant: Example Variant
  unsubscribeLabel: Example Unsubscribe label
  unsubscribeLink: "[unsubscribe]"
```

**Example 3 with tracked link**

```yaml
footer:
  paragraphs:
    - Example Paragraphs
  address: © 2025 Your Company<br>City, State<br>Country
  socialLinks:
    - label: Read the field notes
      text: Example Text
      title: Field Notes
      href:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
  footerCta:
    enabled: false
    variant: Example Variant
  unsubscribeLabel: Example Unsubscribe label
  unsubscribeLink: "[unsubscribe]"
  logo:
    src: https://example.com/studio.jpg
    alt: A drafting table beside an open studio window.
    width: 64
    placement: top-left
    link:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
```

**Example 4 with tracked link**

```yaml
footer:
  logo:
    src: https://example.com/studio.jpg
    alt: A drafting table beside an open studio window.
    link:
      href: https://nearfuturelaboratory.com
      interests: Example Interests
```

**Example 5**

```yaml
footer:
  footerCta:
    enabled: true
```

### productImages

Configure productimages in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `productImages` | Optional | array | — |
| `productImages[]` | Array item | string | Format `uri`. |

**Example 1**

```yaml
productImages:
  - https://example.com/field-notes
```

**Example 2**

```yaml
productImages:
  - https://fpoimg.com/800x600?text=Product%20images&bg_color=e6e6e6&text_color=4FAAAA
```

**Example 3**

```yaml
{}
```

### socialLinks

Configure sociallinks in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `socialLinks` | Optional | array | — |
| `socialLinks[]` | Array item | object | — |
| `socialLinks[].label` | Required | string | — |
| `socialLinks[].text` | Optional | string | — |
| `socialLinks[].title` | Optional | string | — |
| `socialLinks[].href` | Optional | see alternatives / string / object | Format `uri`. |
| `socialLinks[].href.href` | Required | string | Format `uri`. |
| `socialLinks[].href.url` | Optional | string | Format `uri`. |
| `socialLinks[].href.label` | Optional | string | — |
| `socialLinks[].href.category` | Optional | string | — |
| `socialLinks[].href.role` | Optional | string | — |
| `socialLinks[].href.interest` | Optional | see alternatives / string / array | — |
| `socialLinks[].href.interest[]` | Array item | string | — |
| `socialLinks[].href.interests` | Optional | see alternatives / string / array | — |
| `socialLinks[].href.interests[]` | Array item | string | — |
| `socialLinks[].href.intent` | Optional | string | — |
| `socialLinks[].url` | Required | see alternatives / string / object | Format `uri`. |
| `socialLinks[].url.href` | Required | string | Format `uri`. |
| `socialLinks[].url.url` | Optional | string | Format `uri`. |
| `socialLinks[].url.label` | Optional | string | — |
| `socialLinks[].url.category` | Optional | string | — |
| `socialLinks[].url.role` | Optional | string | — |
| `socialLinks[].url.interest` | Optional | see alternatives / string / array | — |
| `socialLinks[].url.interest[]` | Array item | string | — |
| `socialLinks[].url.interests` | Optional | see alternatives / string / array | — |
| `socialLinks[].url.interests[]` | Array item | string | — |
| `socialLinks[].url.intent` | Optional | string | — |

**Example 1**

```yaml
socialLinks:
  - label: Read the field notes
    text: Example Text
    title: Field Notes
    href:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
```

**Example 2**

```yaml
socialLinks:
  - label: Read the field notes
    text: Example Text
    title: Field Notes
    href:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
  - label: Read the field notes
    text: Example Text
    title: Field Notes
    href:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
  - label: Read the field notes
    url:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest: Example Interest
      interests: Example Interests
      intent: Example Intent
    text: Example Text
    title: Field Notes
    href: https://nearfuturelaboratory.com
  - label: Read the field notes
    url: https://nearfuturelaboratory.com
    text: Example Text
    title: Field Notes
    href:
      href: https://nearfuturelaboratory.com
      url: https://nearfuturelaboratory.com
      label: Read the field notes
      category: Example Category
      role: Example Role
      interest:
        - Example Interest
      interests:
        - Example Interests
      intent: Example Intent
```

**Example 3**

```yaml
{}
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `$schema` | Optional | string | — |
| `publicationMode` | Optional | `"public-issue"`, `"campaign"` | — |
| `title` | Required | string | — |
| `preheader` | Optional | string | — |
| `issueId` | Optional | string | — |
| `markdownContent` | Optional | string | — |
| `booksLabel` | Optional | string | Deprecated legacy label for the former books array. Use sections[].label instead. |
| `logoUrl` | Optional | string | Format `uri`. |
| `logoAlt` | Optional | string | — |
| `logoWidth` | Optional | string or number | — |
| `logoLink` | Optional | see alternatives / string / object | Format `uri`. |
| `logoLink.href` | Required | string | Format `uri`. |
| `logoLink.url` | Optional | string | Format `uri`. |
| `logoLink.label` | Optional | string | — |
| `logoLink.category` | Optional | string | — |
| `logoLink.role` | Optional | string | — |
| `logoLink.interest` | Optional | see alternatives / string / array | — |
| `logoLink.interest[]` | Array item | string | — |
| `logoLink.interests` | Optional | see alternatives / string / array | — |
| `logoLink.interests[]` | Array item | string | — |
| `logoLink.intent` | Optional | string | — |
| `collectionTitle` | Optional | string | — |
| `collectionDescription` | Optional | string | — |
| `collectionDetails` | Optional | string | — |
| `mainImage` | Optional | string | Format `uri`. |
| `shopLink` | Optional | see alternatives / string / object | Format `uri`. |
| `shopLink.href` | Required | string | Format `uri`. |
| `shopLink.url` | Optional | string | Format `uri`. |
| `shopLink.label` | Optional | string | — |
| `shopLink.category` | Optional | string | — |
| `shopLink.role` | Optional | string | — |
| `shopLink.interest` | Optional | see alternatives / string / array | — |
| `shopLink.interest[]` | Array item | string | — |
| `shopLink.interests` | Optional | see alternatives / string / array | — |
| `shopLink.interests[]` | Array item | string | — |
| `shopLink.intent` | Optional | string | — |

**Example 1**

```yaml
title: Field Notes
publicationMode: public-issue
preheader: Short preview text that appears in email clients
issueId: w01-y26
markdownContent: Example Markdown content
booksLabel: Deprecated legacy label for the former books array. Use sections[].label instead.
logoUrl: https://fpoimg.com/200x50?text=Logo%20url&bg_color=e6e6e6&text_color=4FAAAA
logoAlt: Image description for accessibility
logoWidth: "200"
logoLink: https://nearfuturelaboratory.com
collectionTitle: Example Collection title
collectionDescription: Example Collection description
collectionDetails: Example Collection details
mainImage: https://fpoimg.com/800x600?text=Main%20image&bg_color=e6e6e6&text_color=4FAAAA
shopLink:
  href: https://nearfuturelaboratory.com
  url: https://nearfuturelaboratory.com
  label: Read the field notes
  category: Example Category
  role: Example Role
  interest: Example Interest
  interests: Example Interests
  intent: Example Intent
$schema: https://json-schema.org/draft-07/schema#
```

**Example 2**

```yaml
publicationMode: public-issue
title: Field Notes
preheader: Short preview text that appears in email clients
issueId: w01-y26
markdownContent: Example Markdown content
booksLabel: Deprecated legacy label for the former books array. Use sections[].label instead.
logoUrl: https://fpoimg.com/200x50?text=Logo%20url&bg_color=e6e6e6&text_color=4FAAAA
logoAlt: Image description for accessibility
logoWidth: "200"
logoLink:
  href: https://nearfuturelaboratory.com
  url: https://nearfuturelaboratory.com
  label: Read the field notes
  category: Example Category
  role: Example Role
  interest: Example Interest
  interests: Example Interests
  intent: Example Intent
collectionTitle: Example Collection title
collectionDescription: Example Collection description
collectionDetails: Example Collection details
mainImage: https://fpoimg.com/800x600?text=Main%20image&bg_color=e6e6e6&text_color=4FAAAA
shopLink:
  href: https://nearfuturelaboratory.com
  url: https://nearfuturelaboratory.com
  label: Read the field notes
  category: Example Category
  role: Example Role
  interest: Example Interest
  interests: Example Interests
  intent: Example Intent
```

**Example 3**

```yaml
$schema: https://json-schema.org/draft-07/schema#
publicationMode: public-issue
title: Field Notes
preheader: Short preview text that appears in email clients
issueId: w01-y26
markdownContent: Example Markdown content
booksLabel: Deprecated legacy label for the former books array. Use sections[].label instead.
logoUrl: https://fpoimg.com/200x50?text=Logo%20url&bg_color=e6e6e6&text_color=4FAAAA
logoAlt: Image description for accessibility
logoWidth: "200"
logoLink:
  href: https://nearfuturelaboratory.com
  url: https://nearfuturelaboratory.com
  label: Read the field notes
  category: Example Category
  role: Example Role
  interest:
    - Example Interest
  interests:
    - Example Interests
  intent: Example Intent
collectionTitle: Example Collection title
collectionDescription: Example Collection description
collectionDetails: Example Collection details
mainImage: https://fpoimg.com/800x600?text=Main%20image&bg_color=e6e6e6&text_color=4FAAAA
shopLink:
  href: https://nearfuturelaboratory.com
  url: https://nearfuturelaboratory.com
  label: Read the field notes
  category: Example Category
  role: Example Role
  interest:
    - Example Interest
  interests:
    - Example Interests
  intent: Example Intent
```

**Example 4**

```yaml
title: Field Notes
logoWidth: 600
```

**Example 5**

```yaml
title: Field Notes
shopLink: https://nearfuturelaboratory.com
```

<!-- section-reference:end -->

## Short Take typography

Set any of `headlineFontSize`, `headlineLineHeight`, `bodyFontSize` and `bodyLineHeight` beside `shortTakeId` for this card. A value such as `16px` applies on desktop and phones. Use positive whole pixels. Leave out a field to keep its template default. Headlines default to 22px with 26px line height. Short Take body text defaults to 16px with 20px line height on desktop and phones.

## Author-Owned Fields

Use `sections` for repeatable content blocks. Each section has `type`, `label`, and `items`.

Supported section types:

- `dual-column` - image and copy sit side by side on wide screens, then stack on mobile.
- `single-column` - each item stays full width on wide screens and mobile.
- `ad-block` - one or more Editorial ads from `nfl-editorial/src/content/ads.json`. Include one `adId` per item.
- `short-take` - one registry-backed Short Take hydrated from `nfl-editorial/src/content/shortTakes.json` by `shortTakeId`.
- `calendar_event` - a generated add-to-calendar card. The build writes an `.ics` file and injects `calendarLink`.
- `inline_cta` - an edition-aware inline CTA block rendered in the authored section order before the closing offer/footer.

For `calendar_event`, author event metadata directly on the section:

```yaml
sections:
  - type: calendar_event
    id: dubai-future-horizons-human-by-design
    eyebrow: Live Zoom Conversation
    title: Dubai Future Horizons
    subtitle: "Human by Design: Who Will We Become?"
    startsAt: "2026-06-30T10:00:00-04:00"
    durationMinutes: 60
    timezone: America/New_York
    location: Zoom
    description: A live conversation with Julian Bleecker and Professor John E. Katsos.
    url:
      href: https://zoom.us/meeting/register/example
      label: issue | event | registration
      category: events
      intent: attend-event
```

Each content item supports:

- `title`
- `subtitle`
- `body`
- `image`
- `imageAlt`
- `price`
- `link`
- `ctaText`

Use tracked link objects for `brand.logoLink`, `hero.ctaLink`, each `sections[].items[].link`, `offer.ctaLink`, and footer/social links:

```yaml
sections:
  - type: dual-column
    label: Included in the set
    items:
      - title: Item title
        link:
          href: https://example.com/?item=one
          label: content | item one
          category: commerce
          interest: products
          intent: purchase
  - type: single-column
    label: Featured separately
    items:
      - title: Full-width item
        body: A single-column item can carry more copy or a larger image.
```

Registry-backed sections use compact source shapes and receive their image, copy, and links from the editorial inventories during the build:

```yaml
sections:
  - type: ad-block
    items:
      - adId: four-design-fiction-interstitial-01
  - type: short-take
    items:
      - shortTakeId: foucault-called-it
        bodyFontSize: 18px
        bodyLineHeight: 24px
```

The build normalizes these objects into template-safe URL strings and adds canonical `data-content-*`, `data-link-role`, `data-section-label`, and provenance attributes to the rendered anchors. The legacy `data-link-label` / `data-link-category` attributes remain compatibility aliases.

## Hero Image

The optional `hero.image` field renders the full supplied image at its natural aspect ratio. Add `hero.imageAlt` for accessible alternative text. When present, the image follows `hero.ctaLink`; legacy `shopLink` remains the fallback. Use `hero.imageLink` for an explicit image-only destination or to override the CTA link:

```yaml
hero:
  headline: A field kit for near-future thinking.
  image: https://example.com/hero.png
  imageAlt: A field kit laid out on a desk
  ctaLink:
    href: https://example.com/shop
    label: issue | hero CTA | shop
    category: commerce
  imageLink:
    href: https://example.com/hero-detail
    label: issue | hero image | detail
    category: commerce
```

Use `imageLink: none` to force an unlinked image. Tracked `imageLink` objects are normalized to their `href` during the build. If `imageLink` is omitted, the build uses `hero.ctaLink` and then legacy `shopLink`.

`inline_cta` uses the same tracked action shape for `primaryAction` and optional `secondaryAction`. Use `renderFor: public` or `preview` for the public edition only, `renderFor: full` for the full edition only, or omit it / use `both` for both editions. Its `font_family` accepts `mono`, `sans`, or a CSS font-family stack; colors, borders, spacing, button colors, and `border_radius` are configurable. The section has a full border on all four edges; specify `border_radius` in pixels, such as `12`, for rounded corners.

```yaml
sections:
  - type: inline_cta
    renderFor: public
    eyebrow: Public preview
    statement: "You’re reading the public preview. Subscribe for the full issue."
    font_family: mono
    background: '#000000'
    text_color: '#ffffff'
    eyebrow_color: '#f2ff3d'
    border_radius: 12
    primaryAction:
      label: Subscribe
      url:
        href: https://theadjacency.com/subscribe
        label: issue | inline CTA | subscribe
        category: newsletter
        intent: subscribe
```

## Build-Owned Fields

This template does not render a view-online link. Set `footer.footerCta.enabled: false` in source content because this sales template has its own closing offer block. The build may still inject shared runtime fields such as `darkModePolicy`, link-tracking metadata, and content-slot manifests. Do not commit generated fields back into source Markdown.

## Starter Content

Use the tracked starter files:

```text
content/test-bd.md
templates/brain-dead-template/sample-content.md
```

Verification command:

```text
node scripts/build-newsletter.mjs content/test-bd.md brain-dead-four-books-sales --no-open
```

Direct JSON verification:

```text
node scripts/build-newsletter.mjs data/brain-dead-20251007.json brain-dead-four-books-sales-json --no-open
```

## Notes

- Keep content images hosted outside this repository, for example Photarium or another approved image host.
- The template preserves the full image aspect ratio. It does not crop item images or hero art.
- `schema.json` is retained only as a legacy alias for tools that still look for that filename. The current build validates `newsletter.schema.json`.

Inline CTA `space_top`, `space_bottom`, `border_width`, and `border_radius` accept nonnegative pixel numbers or strings, including `0`, `7.5`, and `13.25px`. Blank lines in plain statements create paragraph breaks; authored block HTML is preserved. See [the schema contract](../../docs/schema-validation/README.md) for starter generation and validation.
