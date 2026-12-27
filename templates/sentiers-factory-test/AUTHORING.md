# sentiers-factory-test authoring guide

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`article`](#article)
- [`link-list`](#link-list)
- [`header`](#header)
- [`footer`](#footer)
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
| `items[].title` | Required | string | — |
| `items[].description` | Required | string | — |
| `items[].link` | Required | see alternatives / string / object | Format `uri`. |
| `items[].link.href` | Required | string | Format `uri`. |
| `items[].link.label` | Required | string | — |
| `items[].link.category` | Required | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].quote` | Optional | string | — |

**Example 1 with tracked link**

```yaml
sections:
  - type: article
    title: Article title
    items:
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        description: <p>Write your text here.</p>
        quote: Quotation
```

**Example 2 with tracked link**

```yaml
sections:
  - type: article
    title: Article title
    items:
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        description: <p>Write your text here.</p>
        quote: Quotation
      - title: Article title
        description: <p>Write your text here.</p>
        link: https://example.com/story
        quote: Quotation
      - title: Article title
        description: <p>Write your text here.</p>
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
```

**Example 3 with tracked link**

```yaml
sections:
  - type: article
    items:
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        description: <p>Write your text here.</p>
        quote: Quotation
      - title: Article title
        description: <p>Write your text here.</p>
        link: https://example.com/story
        quote: Quotation
      - title: Article title
        description: <p>Write your text here.</p>
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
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
| `items[].link` | Required | see alternatives / string / object | Format `uri`. |
| `items[].link.href` | Required | string | Format `uri`. |
| `items[].link.label` | Required | string | — |
| `items[].link.category` | Required | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].description` | Required | string | — |

**Example 1 with tracked link**

```yaml
sections:
  - type: link-list
    title: Article title
    items:
      - link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        description: The first field trial begins in June.
```

**Example 2 with tracked link**

```yaml
sections:
  - type: link-list
    title: Article title
    items:
      - link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        description: The first field trial begins in June.
      - link: https://example.com/story
        description: The first field trial begins in June.
      - link: https://example.com/field-notes
        description: The first field trial begins in June.
```

**Example 3 with tracked link**

```yaml
sections:
  - type: link-list
    items:
      - link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        description: The first field trial begins in June.
      - link: https://example.com/story
        description: The first field trial begins in June.
      - link: https://example.com/field-notes
        description: The first field trial begins in June.
```

### header

Configure header in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `header` | Required | object | — |
| `header.logoUrl` | Required | string | Format `uri`. |
| `header.issueNumber` | Required | string | — |

**Example 1**

```yaml
header:
  logoUrl: https://example.com/field-notes
  issueNumber: "001"
```

**Example 2**

```yaml
header:
  logoUrl: https://fpoimg.com/600x400?text=Image
  issueNumber: "001"
```

**Example 3**

```yaml
header:
  logoUrl: https://fpoimg.com/600x400?text=Image
  issueNumber: Field Notes
```

### footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footer` | Required | object | — |
| `footer.unsubscribeLink` | Required | string | Length 1–unlimited. |
| `footer.socialLinks` | Legacy | object | — |

**Example 1**

```yaml
footer:
  unsubscribeLink: Field Notes
```

**Example 2**

```yaml
footer:
  unsubscribeLink: "[unsubscribe]"
```

**Example 3**

```yaml
footer:
  unsubscribeLink: https://example.com/field-notes
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `title` | Required | string | — |
| `preheader` | Optional | string | — |
| `date` | Legacy | string | Legacy sample field. Use the current component inputs for new drafts. |
| `articleItems` | Legacy | array | Legacy sample field. Use the current component inputs for new drafts. |
| `link-listItems` | Legacy | array | Legacy sample field. Use the current component inputs for new drafts. |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
title: Field Notes
```

**Dispatch issue**

```yaml
title: Dispatch
preheader: Inbox preview
```

**Weekly review issue**

```yaml
title: Weekly Review
```

<!-- section-reference:end -->
