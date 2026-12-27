# sentiers-v3 authoring guide

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`article`](#article)
- [`link-list`](#link-list)
- [`header`](#header)
- [`Issue settings`](#issue-settings)

### `article`

Render an article entry with its own headline, commentary, and source link. Add it in reading order.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"article"` | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].title` | Required | string | Length 1–unlimited. |
| `items[].url` | Required | string | Format `uri`. |
| `items[].commentary` | Optional | string | — |
| `items[].quotes` | Optional | string | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
sections:
  - type: article
    items:
      - title: Hail the maintainers
        url: https://aeon.co/essays/innovation-is-overvalued-maintenance-often-matters-more
        commentary: <p>A piece about progress, innovation, and maintenance.</p>
        quotes: ""
title: Field Notes
```

**Dispatch issue**

```yaml
sections:
  - type: article
    title: Articles
    items:
      - title: Hail the maintainers
        url: https://aeon.co/essays/innovation-is-overvalued-maintenance-often-matters-more
        commentary: <p>A piece about progress, innovation, and maintenance.</p>
        quotes: ""
title: Dispatch
```

**Weekly review issue**

```yaml
sections:
  - type: article
    items:
      - title: Hail the maintainers
        url: https://aeon.co/essays/innovation-is-overvalued-maintenance-often-matters-more
        commentary: <p>A piece about progress, innovation, and maintenance.</p>
        quotes: ""
title: Weekly Review
```

### `link-list`

Group reading links in order. Add commentary to the item it describes.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"link-list"` | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].title` | Required | string | Length 1–unlimited. |
| `items[].url` | Required | string | Format `uri`. |
| `items[].description` | Optional | string | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
sections:
  - type: link-list
    items:
      - title: Tokyo as Slowdown City
        description: Dan Hill on urban futures and the pandemic
        url: https://medium.com/slowdown-papers/18-from-lockdown-to-slowdown-tokyo-as-slowdown-city-822dc0b6f3cc
title: Field Notes
```

**Dispatch issue**

```yaml
sections:
  - type: link-list
    title: Miscellany
    items:
      - title: Tokyo as Slowdown City
        description: Dan Hill on urban futures and the pandemic
        url: https://medium.com/slowdown-papers/18-from-lockdown-to-slowdown-tokyo-as-slowdown-city-822dc0b6f3cc
title: Dispatch
```

**Weekly review issue**

```yaml
sections:
  - type: link-list
    items:
      - title: Tokyo as Slowdown City
        description: Dan Hill on urban futures and the pandemic
        url: https://medium.com/slowdown-papers/18-from-lockdown-to-slowdown-tokyo-as-slowdown-city-822dc0b6f3cc
title: Weekly Review
```

### header

Configure header in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `header` | Required | object | — |
| `header.logoUrl` | Required | string | Format `uri`. |
| `header.logoAlt` | Required | string | — |
| `header.issueNumber` | Required | string | — |

**Example 1**

```yaml
header:
  logoUrl: https://example.com/field-notes
  logoAlt: Sentiers Newsletter
  issueNumber: No.123
```

**Example 2**

```yaml
header:
  logoUrl: https://gallery.mailchimp.com/5125332501a1986f0f3685a57/images/798de67b-6210-4aba-a40e-2ace5783545e.png
  logoAlt: Sentiers Newsletter
  issueNumber: No.123
```

**Example 3**

```yaml
header:
  logoUrl: https://gallery.mailchimp.com/5125332501a1986f0f3685a57/images/798de67b-6210-4aba-a40e-2ace5783545e.png
  logoAlt: A drafting table beside an open studio window.
  issueNumber: No.123
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `title` | Required | string | Length 1–unlimited. |
| `preheader` | Optional | string | — |

**Example 1**

```yaml
title: Sentiers No.123
```

**Example 2**

```yaml
title: Sentiers No.123
preheader: Articles and miscellany
```

**Example 3**

```yaml
title: Field Notes
preheader: Articles and miscellany
```

<!-- section-reference:end -->
