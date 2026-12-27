# sentiers-claude-test authoring guide

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`Masthead`](#masthead)
- [`Issue introduction`](#issue-introduction)
- [`Lead article`](#lead-article)
- [`Membership action`](#membership-action)
- [`Reading list`](#reading-list)
- [`Footer`](#footer)
- [`Issue settings`](#issue-settings)

### Masthead

Configure masthead in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `logo_image` | Required | string | Format `uri`. |
| `logo_alt` | Optional | string | — |
| `issue_number` | Required | string | — |
| `view_online_url` | Optional | string | Format `uri`. |

**Example 1**

```yaml
logo_image: https://fpoimg.com/600x400?text=Image
issue_number: issue number
```

**Example 2**

```yaml
logo_image: https://fpoimg.com/600x400?text=Image
logo_alt: logo alt
issue_number: issue number
```

**Example 3**

```yaml
logo_image: https://fpoimg.com/600x400?text=Image
logo_alt: logo alt
issue_number: issue number
view_online_url: https://example.com/story
```

### Issue introduction

Configure issue introduction in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `this_week_summary` | Required | string | — |
| `year_ago_link` | Optional | see alternatives / string / object | Format `uri`. |
| `year_ago_link.href` | Required | string | Format `uri`. |
| `year_ago_link.label` | Required | string | — |
| `year_ago_link.category` | Required | string | — |
| `year_ago_link.role` | Optional | string | — |
| `year_ago_link.intent` | Optional | string | — |
| `year_ago_link.interest` | Optional | string | — |
| `year_ago_text` | Optional | string | — |
| `membership_prompt` | Optional | string | — |

**Example 1**

```yaml
this_week_summary: this week summary
```

**Example 2**

```yaml
this_week_summary: this week summary
year_ago_link:
  href: https://example.com/story
  label: Story
  category: editorial
  role: primary
  intent: read
  interest: editorial
year_ago_text: year ago text
membership_prompt: membership prompt
```

**Example 3**

```yaml
this_week_summary: this week summary
year_ago_link: https://example.com/story
year_ago_text: year ago text
membership_prompt: membership prompt
```

### Lead article

Configure lead article in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `url` | Required | see alternatives / string / object | Format `uri`. |
| `url.href` | Required | string | Format `uri`. |
| `url.label` | Required | string | — |
| `url.category` | Required | string | — |
| `url.role` | Optional | string | — |
| `url.intent` | Optional | string | — |
| `url.interest` | Optional | string | — |
| `commentary` | Required | string | — |
| `quotes` | Optional | array | Items 0–unlimited. |
| `quotes[]` | Array item | object | — |
| `quotes[].text` | Required | string | — |
| `quotes[].highlight` | Optional | boolean | Default `false`. |

**Example 1**

```yaml
url: https://example.com/story
commentary: commentary
quotes:
  - text: Quotation
    highlight: false
```

**Example 2**

```yaml
url:
  href: https://example.com/story
  label: Story
  category: editorial
  role: primary
  intent: read
  interest: editorial
commentary: commentary
quotes:
  - text: Quotation
    highlight: false
```

**Example 3**

```yaml
url:
  href: https://example.com/story
  label: Story
  category: editorial
  role: primary
  intent: read
  interest: editorial
commentary: commentary
quotes:
  - text: Quotation
    highlight: false
  - text: Quotation
    highlight: true
  - text: Quotation
```

### Membership action

Configure membership action in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `message` | Optional | string | — |
| `button_url` | Optional | see alternatives / string / object | Format `uri`. |
| `button_url.href` | Required | string | Format `uri`. |
| `button_url.label` | Required | string | — |
| `button_url.category` | Required | string | — |
| `button_url.role` | Optional | string | — |
| `button_url.intent` | Optional | string | — |
| `button_url.interest` | Optional | string | — |
| `button_text` | Optional | string | — |

**Example 1**

```yaml
message: message
button_url: https://example.com/story
button_text: button text
```

**Example 2**

```yaml
message: message
button_url:
  href: https://example.com/story
  label: Story
  category: editorial
  role: primary
  intent: read
  interest: editorial
button_text: button text
```

**Example 3**

```yaml
{}
```

### Reading list

Configure reading list in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `section_title` | Optional | string | — |
| `links` | Required | array | Items 1–unlimited. |
| `links[]` | Array item | object | — |
| `links[].emoji` | Optional | string | — |
| `links[].url` | Required | see alternatives / string / object | Format `uri`. |
| `links[].url.href` | Required | string | Format `uri`. |
| `links[].url.label` | Required | string | — |
| `links[].url.category` | Required | string | — |
| `links[].url.role` | Optional | string | — |
| `links[].url.intent` | Optional | string | — |
| `links[].url.interest` | Optional | string | — |
| `links[].title` | Required | string | — |
| `links[].description` | Optional | string | — |

**Example 1**

```yaml
section_title: section title
links:
  - emoji: ↗
    url:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    title: Article title
    description: The first field trial begins in June.
```

**Example 2**

```yaml
section_title: section title
links:
  - emoji: ↗
    url:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    title: Article title
    description: The first field trial begins in June.
  - url: https://example.com/story
    title: Article title
    emoji: ↗
    description: The first field trial begins in June.
  - url:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    title: Article title
```

**Example 3**

```yaml
links:
  - emoji: ↗
    url:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    title: Article title
    description: The first field trial begins in June.
  - url: https://example.com/story
    title: Article title
    emoji: ↗
    description: The first field trial begins in June.
  - url:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    title: Article title
```

### Footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `newsletter_name` | Optional | string | — |
| `curator_url` | Optional | see alternatives / string / object | Format `uri`. |
| `curator_url.href` | Required | string | Format `uri`. |
| `curator_url.label` | Required | string | — |
| `curator_url.category` | Required | string | — |
| `curator_url.role` | Optional | string | — |
| `curator_url.intent` | Optional | string | — |
| `curator_url.interest` | Optional | string | — |
| `curator_name` | Optional | string | — |
| `about_text` | Optional | string | — |
| `why_received_url` | Optional | see alternatives / string / object | Format `uri`. |
| `why_received_url.href` | Required | string | Format `uri`. |
| `why_received_url.label` | Required | string | — |
| `why_received_url.category` | Required | string | — |
| `why_received_url.role` | Optional | string | — |
| `why_received_url.intent` | Optional | string | — |
| `why_received_url.interest` | Optional | string | — |
| `preferences_url` | Optional | see alternatives / string / object | Format `uri`. |
| `preferences_url.href` | Required | string | Format `uri`. |
| `preferences_url.label` | Required | string | — |
| `preferences_url.category` | Required | string | — |
| `preferences_url.role` | Optional | string | — |
| `preferences_url.intent` | Optional | string | — |
| `preferences_url.interest` | Optional | string | — |
| `company_name` | Optional | string | — |
| `address_line1` | Optional | string | — |
| `address_line2` | Optional | string | — |
| `city_state_zip` | Optional | string | — |
| `country` | Optional | string | — |
| `publisher_name` | Optional | string | — |
| `publisher_url` | Optional | see alternatives / string / object | Format `uri`. |
| `publisher_url.href` | Required | string | Format `uri`. |
| `publisher_url.label` | Required | string | — |
| `publisher_url.category` | Required | string | — |
| `publisher_url.role` | Optional | string | — |
| `publisher_url.intent` | Optional | string | — |
| `publisher_url.interest` | Optional | string | — |
| `subscriber_email` | Optional | string | — |
| `unsubscribe_url` | Required | string | Length 1–unlimited. |

**Example 1**

```yaml
unsubscribe_url: "[unsubscribe]"
newsletter_name: newsletter name
curator_url: https://example.com/story
curator_name: curator name
about_text: about text
why_received_url:
  href: https://example.com/story
  label: Story
  category: editorial
  role: primary
  intent: read
  interest: editorial
preferences_url:
  href: https://example.com/story
  label: Story
  category: editorial
  role: primary
  intent: read
  interest: editorial
company_name: company name
address_line1: address line1
address_line2: address line2
city_state_zip: city state zip
country: country
publisher_name: publisher name
publisher_url:
  href: https://example.com/story
  label: Story
  category: editorial
  role: primary
  intent: read
  interest: editorial
subscriber_email: reader@example.com
```

**Example 2**

```yaml
newsletter_name: newsletter name
curator_url:
  href: https://example.com/story
  label: Story
  category: editorial
  role: primary
  intent: read
  interest: editorial
curator_name: curator name
about_text: about text
why_received_url:
  href: https://example.com/story
  label: Story
  category: editorial
  role: primary
  intent: read
  interest: editorial
preferences_url:
  href: https://example.com/story
  label: Story
  category: editorial
  role: primary
  intent: read
  interest: editorial
company_name: company name
address_line1: address line1
address_line2: address line2
city_state_zip: city state zip
country: country
publisher_name: publisher name
publisher_url:
  href: https://example.com/story
  label: Story
  category: editorial
  role: primary
  intent: read
  interest: editorial
subscriber_email: reader@example.com
unsubscribe_url: "[unsubscribe]"
```

**Example 3**

```yaml
unsubscribe_url: "[unsubscribe]"
newsletter_name: newsletter name
curator_url:
  href: https://example.com/story
  label: Story
  category: editorial
  role: primary
  intent: read
  interest: editorial
curator_name: curator name
about_text: about text
why_received_url: https://example.com/story
preferences_url:
  href: https://example.com/story
  label: Story
  category: editorial
  role: primary
  intent: read
  interest: editorial
company_name: company name
address_line1: address line1
address_line2: address line2
city_state_zip: city state zip
country: country
publisher_name: publisher name
publisher_url:
  href: https://example.com/story
  label: Story
  category: editorial
  role: primary
  intent: read
  interest: editorial
subscriber_email: reader@example.com
```

**Example 4**

```yaml
unsubscribe_url: "[unsubscribe]"
preferences_url: https://example.com/story
```

**Example 5**

```yaml
unsubscribe_url: "[unsubscribe]"
publisher_url: https://example.com/story
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `title` | Required | string | — |
| `preheader` | Optional | string | — |
| `issueNumber` | Legacy | string | Legacy sample field. Use the current component inputs for new drafts. |
| `sections` | Legacy | array | Legacy sample field. Use the current component inputs for new drafts. |
| `header` | Legacy | object | Legacy sample field. Use the current component inputs for new drafts. |
| `footer` | Legacy | object | Legacy sample field. Use the current component inputs for new drafts. |
| `articleItems` | Legacy | array | Legacy sample field. Use the current component inputs for new drafts. |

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
