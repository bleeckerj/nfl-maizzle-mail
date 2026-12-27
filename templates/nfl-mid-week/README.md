(# Dense Discovery — Template Notes)

💛 Gratitude

This email template is a tuned up fork within this repo, a Markdown-JSON-Python-Maizzle based production workflow. It's a work-in-progress building on a refactor of the <a href="https://densediscovery.com">Dense Discovery</a> newsletter's look and vibe, created by <a href="https://www.brizk.com">Kai Brach</a>. I have been a paid ‘friend of Dense Discovery’ for, well… I'm not sure how many years now. It's a great newsletter and I would encourage you to subscribe and become a paid member.

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`sponsor`](#sponsor)
- [`dispatch`](#dispatch)
- [`apps-sites`](#apps-sites)
- [`apps-sites-single-column`](#apps-sites-single-column)
- [`quote`](#quote)
- [`indie-mag`](#indie-mag)
- [`indie-mag-single-column`](#indie-mag-single-column)
- [`books-accessories`](#books-accessories)
- [`food-for-thought`](#food-for-thought)
- [`aesthetically-pleasing`](#aesthetically-pleasing)
- [`classifieds`](#classifieds)
- [`animated-image`](#animated-image)
- [`header`](#header)
- [`intro`](#intro)
- [`footer`](#footer)
- [`themeColors`](#themecolors)
- [`Issue settings`](#issue-settings)

### `sponsor`

Show a sponsor feature with its card, link, and available label. Use the approved sponsor imagery.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"sponsor"` | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].title` | Required | string | — |
| `items[].link` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].link.href` | Required | string | Format `uri`. |
| `items[].link.label` | Required | string | — |
| `items[].link.category` | Required | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].subtitle` | Optional | string | — |
| `items[].image` | Optional | string | Format `uri`. |
| `items[].description` | Optional | string | — |
| `items[].readMoreText` | Optional | string | — |
| `containerStyles` | Optional | object | — |
| `containerStyles.backgroundColor` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |
| `containerStyles.borderRadius` | Optional | string | — |
| `sponsorLink` | Optional | see alternatives / string / object | Format `uri`. |
| `sponsorLink.href` | Required | string | Format `uri`. |
| `sponsorLink.label` | Required | string | — |
| `sponsorLink.category` | Required | string | — |
| `sponsorLink.role` | Optional | string | — |
| `sponsorLink.intent` | Optional | string | — |
| `sponsorLink.interest` | Optional | string | — |
| `sponsorLabel` | Optional | string | — |

**Example 1 with background color, tracked link**

```yaml
sections:
  - type: sponsor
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreText: read More Text
    containerStyles:
      backgroundColor: "#ffffff"
      borderRadius: 0px
    sponsorLink:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    sponsorLabel: sponsor Label
```

**Example 2 with background color, tracked link**

```yaml
sections:
  - type: sponsor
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreText: read More Text
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreText: read More Text
      - title: Article title
    containerStyles:
      backgroundColor: "#ffffff"
      borderRadius: 0px
    sponsorLink:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    sponsorLabel: sponsor Label
```

**Example 3 with background color, tracked link**

```yaml
sections:
  - type: sponsor
    items:
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreText: read More Text
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreText: read More Text
      - title: Article title
    title: Article title
    containerStyles:
      backgroundColor: "#ffffff"
      borderRadius: 0px
    sponsorLink: https://example.com/story
    sponsorLabel: sponsor Label
```

### `dispatch`

Present a dispatch with its own heading, source, and follow-up link where supported.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"dispatch"` | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].title` | Required | string | — |
| `items[].link` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].link.href` | Required | string | Format `uri`. |
| `items[].link.label` | Required | string | — |
| `items[].link.category` | Required | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].subtitle` | Optional | string | — |
| `items[].image` | Optional | string | Format `uri`. |
| `items[].description` | Optional | string | — |
| `items[].readMoreText` | Optional | string | — |
| `containerStyles` | Optional | object | — |
| `containerStyles.backgroundColor` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |
| `containerStyles.borderRadius` | Optional | string | — |
| `dispatchLink` | Optional | see alternatives / string / object | Format `uri`. |
| `dispatchLink.href` | Required | string | Format `uri`. |
| `dispatchLink.label` | Required | string | — |
| `dispatchLink.category` | Required | string | — |
| `dispatchLink.role` | Optional | string | — |
| `dispatchLink.intent` | Optional | string | — |
| `dispatchLink.interest` | Optional | string | — |
| `dispatchLabel` | Optional | string | — |
| `tags` | Optional | array | Items 0–unlimited. |
| `tags[]` | Array item | string | — |
| `signalsLabel` | Optional | string | — |

**Example 1 with background color, tracked link**

```yaml
sections:
  - type: dispatch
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreText: read More Text
    containerStyles:
      backgroundColor: "#ffffff"
      borderRadius: 0px
    dispatchLink:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    dispatchLabel: dispatch Label
    tags:
      - News
    signalsLabel: signals Label
```

**Example 2 with background color, tracked link**

```yaml
sections:
  - type: dispatch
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreText: read More Text
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreText: read More Text
      - title: Article title
    containerStyles:
      backgroundColor: "#ffffff"
      borderRadius: 0px
    dispatchLink:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    dispatchLabel: dispatch Label
    tags:
      - News
    signalsLabel: signals Label
```

**Example 3 with background color, tracked link**

```yaml
sections:
  - type: dispatch
    items:
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreText: read More Text
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreText: read More Text
      - title: Article title
    title: Article title
    containerStyles:
      backgroundColor: "#ffffff"
      borderRadius: 0px
    dispatchLink: https://example.com/story
    dispatchLabel: dispatch Label
    tags:
      - News
    signalsLabel: signals Label
```

### `apps-sites`

Group app and website recommendations in the template’s compact recommendation layout. Keep each link with its recommendation.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"apps-sites"` | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].image` | Optional | string | Format `uri`. |
| `items[].title` | Required | string | — |
| `items[].link` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].link.href` | Required | string | Format `uri`. |
| `items[].link.label` | Required | string | — |
| `items[].link.category` | Required | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].subtitle` | Optional | string | — |
| `items[].description` | Optional | string | — |
| `items[].readMoreLink` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].readMoreLink.href` | Required | string | Format `uri`. |
| `items[].readMoreLink.label` | Required | string | — |
| `items[].readMoreLink.category` | Required | string | — |
| `items[].readMoreLink.role` | Optional | string | — |
| `items[].readMoreLink.intent` | Optional | string | — |
| `items[].readMoreLink.interest` | Optional | string | — |
| `items[].readMoreText` | Optional | string | — |
| `containerStyles` | Optional | object | — |
| `containerStyles.backgroundColor` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |
| `containerStyles.borderRadius` | Optional | string | — |
| `itemSpacing` | Optional | string | — |

**Example 1 with background color, tracked link**

```yaml
sections:
  - type: apps-sites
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        readMoreText: read More Text
    containerStyles:
      backgroundColor: "#ffffff"
      borderRadius: 0px
    itemSpacing: 16px
```

**Example 2 with background color, tracked link**

```yaml
sections:
  - type: apps-sites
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        readMoreText: read More Text
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        readMoreText: read More Text
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreLink: https://example.com/story
        readMoreText: read More Text
    containerStyles:
      backgroundColor: "#ffffff"
      borderRadius: 0px
    itemSpacing: 16px
```

**Example 3 with tracked link**

```yaml
sections:
  - type: apps-sites
    items:
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        readMoreText: read More Text
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        readMoreText: read More Text
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreLink: https://example.com/story
        readMoreText: read More Text
```

### `apps-sites-single-column`

Stack app and site recommendations for entries that need more room for an image or description.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"apps-sites-single-column"` | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].image` | Optional | string | Format `uri`. |
| `items[].title` | Required | string | — |
| `items[].link` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].link.href` | Required | string | Format `uri`. |
| `items[].link.label` | Required | string | — |
| `items[].link.category` | Required | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].subtitle` | Optional | string | — |
| `items[].description` | Optional | string | — |
| `items[].readMoreLink` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].readMoreLink.href` | Required | string | Format `uri`. |
| `items[].readMoreLink.label` | Required | string | — |
| `items[].readMoreLink.category` | Required | string | — |
| `items[].readMoreLink.role` | Optional | string | — |
| `items[].readMoreLink.intent` | Optional | string | — |
| `items[].readMoreLink.interest` | Optional | string | — |
| `items[].readMoreText` | Optional | string | — |

**Example 1 with tracked link**

```yaml
sections:
  - type: apps-sites-single-column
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        readMoreText: read More Text
```

**Example 2 with tracked link**

```yaml
sections:
  - type: apps-sites-single-column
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        readMoreText: read More Text
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        readMoreText: read More Text
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreLink: https://example.com/story
        readMoreText: read More Text
```

**Example 3 with tracked link**

```yaml
sections:
  - type: apps-sites-single-column
    items:
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        readMoreText: read More Text
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        readMoreText: read More Text
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        readMoreLink: https://example.com/story
        readMoreText: read More Text
```

### `quote`

Place a quotation and its attribution together. Use the source link for the original publication when available.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"quote"` | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].quote` | Required | string | — |
| `items[].author` | Optional | string | — |
| `items[].authorLink` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].authorLink.href` | Required | string | Format `uri`. |
| `items[].authorLink.label` | Required | string | — |
| `items[].authorLink.category` | Required | string | — |
| `items[].authorLink.role` | Optional | string | — |
| `items[].authorLink.intent` | Optional | string | — |
| `items[].authorLink.interest` | Optional | string | — |

**Example 1**

```yaml
sections:
  - type: quote
    title: Article title
    items:
      - quote: quote
        author: author
        authorLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
```

**Example 2**

```yaml
sections:
  - type: quote
    title: Article title
    items:
      - quote: quote
        author: author
        authorLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
      - quote: quote
        author: author
        authorLink: https://example.com/story
      - quote: quote
```

**Example 3**

```yaml
sections:
  - type: quote
    items:
      - quote: quote
        author: author
        authorLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
      - quote: quote
        author: author
        authorLink: https://example.com/story
      - quote: quote
```

### `indie-mag`

Group independent publication picks in the standard card layout. Include cover art and a source link for each pick.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"indie-mag"` | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].image` | Optional | string | Format `uri`. |
| `items[].link` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].link.href` | Required | string | Format `uri`. |
| `items[].link.label` | Required | string | — |
| `items[].link.category` | Required | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].title` | Required | string | — |
| `items[].description` | Optional | string | — |
| `items[].details` | Optional | string | — |
| `items[].note` | Optional | string | — |

**Example 1 with tracked link**

```yaml
sections:
  - type: indie-mag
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        details: details
        note: note
```

**Example 2 with tracked link**

```yaml
sections:
  - type: indie-mag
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        details: details
        note: note
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        details: details
        note: note
      - title: Article title
```

**Example 3 with tracked link**

```yaml
sections:
  - type: indie-mag
    items:
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        details: details
        note: note
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        details: details
        note: note
      - title: Article title
```

### `indie-mag-single-column`

Use the legacy single-column name for stacked independent publication picks.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"indie-mag-single-column"` | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].image` | Optional | string | Format `uri`. |
| `items[].link` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].link.href` | Required | string | Format `uri`. |
| `items[].link.label` | Required | string | — |
| `items[].link.category` | Required | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].title` | Required | string | — |
| `items[].description` | Optional | string | — |
| `items[].details` | Optional | string | — |
| `items[].note` | Optional | string | — |

**Example 1 with tracked link**

```yaml
sections:
  - type: indie-mag-single-column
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        details: details
        note: note
```

**Example 2 with tracked link**

```yaml
sections:
  - type: indie-mag-single-column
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        details: details
        note: note
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        details: details
        note: note
      - title: Article title
```

**Example 3 with tracked link**

```yaml
sections:
  - type: indie-mag-single-column
    items:
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        details: details
        note: note
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        details: details
        note: note
      - title: Article title
```

### `books-accessories`

Group book and accessory recommendations. Supply each cover and source link with the item it describes.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"books-accessories"` | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].image` | Optional | string | Format `uri`. |
| `items[].title` | Required | string | — |
| `items[].link` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].link.href` | Required | string | Format `uri`. |
| `items[].link.label` | Required | string | — |
| `items[].link.category` | Required | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].subtitle` | Optional | string | — |
| `items[].authorName` | Optional | string | — |
| `items[].authorLabel` | Optional | string | — |
| `items[].authorLink` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].authorLink.href` | Required | string | Format `uri`. |
| `items[].authorLink.label` | Required | string | — |
| `items[].authorLink.category` | Required | string | — |
| `items[].authorLink.role` | Optional | string | — |
| `items[].authorLink.intent` | Optional | string | — |
| `items[].authorLink.interest` | Optional | string | — |
| `items[].isbn` | Optional | string | — |
| `items[].description` | Optional | string | — |
| `items[].linkText` | Optional | string | — |
| `byline` | Optional | string | — |
| `bylineLink` | Optional | see alternatives / string / object | Format `uri`. |
| `bylineLink.href` | Required | string | Format `uri`. |
| `bylineLink.label` | Required | string | — |
| `bylineLink.category` | Required | string | — |
| `bylineLink.role` | Optional | string | — |
| `bylineLink.intent` | Optional | string | — |
| `bylineLink.interest` | Optional | string | — |
| `authorLabel` | Optional | string | — |

**Example 1 with tracked link**

```yaml
sections:
  - type: books-accessories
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        authorName: author Name
        authorLabel: author Label
        authorLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        isbn: isbn
        linkText: link Text
    byline: byline
    bylineLink:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    authorLabel: author Label
```

**Example 2 with tracked link**

```yaml
sections:
  - type: books-accessories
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        authorName: author Name
        authorLabel: author Label
        authorLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        isbn: isbn
        linkText: link Text
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        authorName: author Name
        authorLabel: author Label
        authorLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        isbn: isbn
        linkText: link Text
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        authorName: author Name
        authorLabel: author Label
        authorLink: https://example.com/story
        isbn: isbn
        linkText: link Text
    byline: byline
    bylineLink:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    authorLabel: author Label
```

**Example 3 with tracked link**

```yaml
sections:
  - type: books-accessories
    items:
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        authorName: author Name
        authorLabel: author Label
        authorLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        isbn: isbn
        linkText: link Text
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        authorName: author Name
        authorLabel: author Label
        authorLink:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        isbn: isbn
        linkText: link Text
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        subtitle: Field Notes
        authorName: author Name
        authorLabel: author Label
        authorLink: https://example.com/story
        isbn: isbn
        linkText: link Text
    title: Article title
    byline: byline
    bylineLink: https://example.com/story
    authorLabel: author Label
```

### `food-for-thought`

Group reading or viewing recommendations. Give each item a short explanation and its source link.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"food-for-thought"` | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].image` | Optional | string | Format `uri`. |
| `items[].link` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].link.href` | Required | string | Format `uri`. |
| `items[].link.label` | Required | string | — |
| `items[].link.category` | Required | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].title` | Required | string | — |
| `items[].channel` | Optional | string | — |
| `items[].category` | Optional | string | — |
| `items[].sharedBy` | Optional | string | — |
| `items[].description` | Optional | string | — |

**Example 1 with tracked link**

```yaml
sections:
  - type: food-for-thought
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        channel: channel
        category: category
        sharedBy: shared By
```

**Example 2 with tracked link**

```yaml
sections:
  - type: food-for-thought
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        channel: channel
        category: category
        sharedBy: shared By
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        channel: channel
        category: category
        sharedBy: shared By
      - title: Article title
```

**Example 3 with tracked link**

```yaml
sections:
  - type: food-for-thought
    items:
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        channel: channel
        category: category
        sharedBy: shared By
      - title: Article title
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        channel: channel
        category: category
        sharedBy: shared By
      - title: Article title
```

### `aesthetically-pleasing`

Place an image-led interstitial or closing image. Use a caption for visible context and alt text for the image description.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"aesthetically-pleasing"` | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].image` | Required | string | Format `uri`. |
| `items[].link` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].link.href` | Required | string | Format `uri`. |
| `items[].link.label` | Required | string | — |
| `items[].link.category` | Required | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].title` | Optional | string | — |
| `items[].description` | Optional | string | — |
| `items[].linkText` | Optional | string | — |
| `description` | Optional | string | — |

**Example 1 with tracked link**

```yaml
sections:
  - type: aesthetically-pleasing
    title: Article title
    description: The first field trial begins in June.
    items:
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        linkText: link Text
```

**Example 2 with tracked link**

```yaml
sections:
  - type: aesthetically-pleasing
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
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        linkText: link Text
      - image: https://fpoimg.com/600x400?text=Image
        title: Article title
        link: https://example.com/story
        description: The first field trial begins in June.
        linkText: link Text
      - image: https://fpoimg.com/600x400?text=Image
    description: The first field trial begins in June.
```

**Example 3 with tracked link**

```yaml
sections:
  - type: aesthetically-pleasing
    items:
      - title: Article title
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
        linkText: link Text
      - image: https://fpoimg.com/600x400?text=Image
        title: Article title
        link: https://example.com/story
        description: The first field trial begins in June.
        linkText: link Text
      - image: https://fpoimg.com/600x400?text=Image
```

### `classifieds`

Group classified listings under a heading, with a booking action where supported. Give every listing its own link.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"classifieds"` | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].content` | Required | string | — |
| `items[].link` | Optional | see alternatives / string / object | Format `uri`. |
| `items[].link.href` | Required | string | Format `uri`. |
| `items[].link.label` | Required | string | — |
| `items[].link.category` | Required | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].linkText` | Optional | string | — |
| `description` | Optional | string | — |
| `bookingLink` | Optional | see alternatives / string / object | Format `uri`. |
| `bookingLink.href` | Required | string | Format `uri`. |
| `bookingLink.label` | Required | string | — |
| `bookingLink.category` | Required | string | — |
| `bookingLink.role` | Optional | string | — |
| `bookingLink.intent` | Optional | string | — |
| `bookingLink.interest` | Optional | string | — |
| `bookingText` | Optional | string | — |

**Example 1 with tracked link**

```yaml
sections:
  - type: classifieds
    items:
      - link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        content: content
        linkText: link Text
      - content: content
        link: https://example.com/story
        linkText: link Text
      - content: content
    title: Article title
    description: The first field trial begins in June.
    bookingLink: https://example.com/story
    bookingText: booking Text
```

**Example 2 with tracked link**

```yaml
sections:
  - type: classifieds
    title: Article title
    description: The first field trial begins in June.
    items:
      - link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        content: content
        linkText: link Text
    bookingLink:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    bookingText: booking Text
```

**Example 3 with tracked link**

```yaml
sections:
  - type: classifieds
    title: Article title
    items:
      - link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        content: content
        linkText: link Text
      - content: content
        link: https://example.com/story
        linkText: link Text
      - content: content
    description: The first field trial begins in June.
    bookingLink:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    bookingText: booking Text
```

### `animated-image`

Place animated artwork in the issue. Supply alt text that still makes sense when the client shows a static frame.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"animated-image"` | — |
| `title` | Optional | string | — |
| `items` | Required | array | Items 1–unlimited. |
| `items[]` | Array item | object | — |
| `items[].image` | Required | string | Format `uri`. |
| `items[].description` | Optional | string | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
sections:
  - type: animated-image
    items:
      - image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
title: Field Notes
```

**Dispatch issue**

```yaml
sections:
  - type: animated-image
    title: Article title
    items:
      - image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
title: Dispatch
```

**Weekly review issue**

```yaml
sections:
  - type: animated-image
    items:
      - image: https://fpoimg.com/600x400?text=Image
        description: The first field trial begins in June.
title: Weekly Review
```

### header

Configure header in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `header` | Required | object | — |
| `header.containerStyles` | Optional | object | — |
| `header.containerStyles.backgroundColor` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |
| `header.logoTop` | Optional | string | Format `uri`. |
| `header.logoBottom` | Optional | string | Format `uri`. |
| `header.logoLink` | Optional | see alternatives / string / object | Format `uri`. |
| `header.logoLink.href` | Required | string | Format `uri`. |
| `header.logoLink.label` | Required | string | — |
| `header.logoLink.category` | Required | string | — |
| `header.logoLink.role` | Optional | string | — |
| `header.logoLink.intent` | Optional | string | — |
| `header.logoLink.interest` | Optional | string | — |
| `header.featuredImage` | Optional | string | Format `uri`. |
| `header.featuredArtist` | Optional | object | — |
| `header.featuredArtist.name` | Required | string | — |
| `header.featuredArtist.link` | Required | see alternatives / string / object | Format `uri`. |
| `header.featuredArtist.link.href` | Required | string | Format `uri`. |
| `header.featuredArtist.link.label` | Required | string | — |
| `header.featuredArtist.link.category` | Required | string | — |
| `header.featuredArtist.link.role` | Optional | string | — |
| `header.featuredArtist.link.intent` | Optional | string | — |
| `header.featuredArtist.link.interest` | Optional | string | — |
| `header.author` | Optional | string | — |
| `header.quote` | Optional | string | — |

**Example 1 with background color, tracked link**

```yaml
header:
  containerStyles:
    backgroundColor: "#ffffff"
  logoTop: https://fpoimg.com/600x400?text=Image
  logoBottom: https://fpoimg.com/600x400?text=Image
  logoLink: https://example.com/story
  featuredImage: https://fpoimg.com/600x400?text=Image
  featuredArtist:
    name: Artist
    link:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
  author: Author
  quote: Quotation
```

**Example 2 with background color, tracked link**

```yaml
header:
  containerStyles:
    backgroundColor: "#ffffff"
  logoTop: https://fpoimg.com/600x400?text=Image
  logoBottom: https://fpoimg.com/600x400?text=Image
  logoLink:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  featuredImage: https://fpoimg.com/600x400?text=Image
  featuredArtist:
    name: Artist
    link:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
  author: Author
  quote: Quotation
```

**Example 3 with background color**

```yaml
header:
  containerStyles:
    backgroundColor: "#ffffff"
  logoTop: https://fpoimg.com/600x400?text=Image
  logoBottom: https://fpoimg.com/600x400?text=Image
  logoLink:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  featuredImage: https://fpoimg.com/600x400?text=Image
  featuredArtist:
    name: Artist
    link: https://example.com/story
  author: Author
  quote: Quotation
```

### intro

Configure intro in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `intro` | Required | object | — |
| `intro.title` | Optional | string | — |
| `intro.content` | Required | string | — |
| `intro.viewOnlineLink` | Optional | string | Format `uri`. |

**Example 1**

```yaml
intro:
  content: <p>Write your text here.</p>
```

**Example 2**

```yaml
intro:
  title: Article title
  content: <p>Write your text here.</p>
```

**Example 3**

```yaml
intro:
  title: Article title
  content: <p>Write your text here.</p>
  viewOnlineLink: https://example.com/story
```

### footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footer` | Required | object | — |
| `footer.containerStyles` | Optional | object | — |
| `footer.containerStyles.backgroundColor` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |
| `footer.logo` | Optional | string | Format `uri`. |
| `footer.logoLink` | Optional | see alternatives / string / object | Format `uri`. |
| `footer.logoLink.href` | Required | string | Format `uri`. |
| `footer.logoLink.label` | Required | string | — |
| `footer.logoLink.category` | Required | string | — |
| `footer.logoLink.role` | Optional | string | — |
| `footer.logoLink.intent` | Optional | string | — |
| `footer.logoLink.interest` | Optional | string | — |
| `footer.unsubscribeLink` | Required | string | Length 1–unlimited. |
| `footer.archiveUrl` | Optional | see alternatives / string / object | Format `uri`. |
| `footer.archiveUrl.href` | Required | string | Format `uri`. |
| `footer.archiveUrl.label` | Required | string | — |
| `footer.archiveUrl.category` | Required | string | — |
| `footer.archiveUrl.role` | Optional | string | — |
| `footer.archiveUrl.intent` | Optional | string | — |
| `footer.archiveUrl.interest` | Optional | string | — |
| `footer.shareUrl` | Optional | see alternatives / string / object | Format `uri`. |
| `footer.shareUrl.href` | Required | string | Format `uri`. |
| `footer.shareUrl.label` | Required | string | — |
| `footer.shareUrl.category` | Required | string | — |
| `footer.shareUrl.role` | Optional | string | — |
| `footer.shareUrl.intent` | Optional | string | — |
| `footer.shareUrl.interest` | Optional | string | — |
| `footer.emailShare` | Optional | see alternatives / string / object | Format `uri`. |
| `footer.emailShare.href` | Required | string | Format `uri`. |
| `footer.emailShare.label` | Required | string | — |
| `footer.emailShare.category` | Required | string | — |
| `footer.emailShare.role` | Optional | string | — |
| `footer.emailShare.intent` | Optional | string | — |
| `footer.emailShare.interest` | Optional | string | — |
| `footer.linkedInFollowUrl` | Optional | see alternatives / string / object | Format `uri`. |
| `footer.linkedInFollowUrl.href` | Required | string | Format `uri`. |
| `footer.linkedInFollowUrl.label` | Required | string | — |
| `footer.linkedInFollowUrl.category` | Required | string | — |
| `footer.linkedInFollowUrl.role` | Optional | string | — |
| `footer.linkedInFollowUrl.intent` | Optional | string | — |
| `footer.linkedInFollowUrl.interest` | Optional | string | — |
| `footer.address` | Optional | string | — |
| `footer.colophon` | Optional | string | — |
| `footer.gratitude` | Optional | string | — |
| `footer.gratitudeHtml` | Optional | string | — |
| `footer.socialLinks` | Optional | object | — |
| `footer.socialLinks.applepodcasts` | Optional | array | Items 0–unlimited. |
| `footer.socialLinks.applepodcasts[]` | Array item | object | — |
| `footer.socialLinks.applepodcasts[].title` | Optional | string | — |
| `footer.socialLinks.applepodcasts[].url` | Required | see alternatives / string / object | Format `uri`. |
| `footer.socialLinks.applepodcasts[].url.href` | Required | string | Format `uri`. |
| `footer.socialLinks.applepodcasts[].url.label` | Required | string | — |
| `footer.socialLinks.applepodcasts[].url.category` | Required | string | — |
| `footer.socialLinks.applepodcasts[].url.role` | Optional | string | — |
| `footer.socialLinks.applepodcasts[].url.intent` | Optional | string | — |
| `footer.socialLinks.applepodcasts[].url.interest` | Optional | string | — |
| `footer.socialLinks.discord` | Optional | array | Items 0–unlimited. |
| `footer.socialLinks.discord[]` | Array item | object | — |
| `footer.socialLinks.discord[].title` | Optional | string | — |
| `footer.socialLinks.discord[].url` | Required | see alternatives / string / object | Format `uri`. |
| `footer.socialLinks.discord[].url.href` | Required | string | Format `uri`. |
| `footer.socialLinks.discord[].url.label` | Required | string | — |
| `footer.socialLinks.discord[].url.category` | Required | string | — |
| `footer.socialLinks.discord[].url.role` | Optional | string | — |
| `footer.socialLinks.discord[].url.intent` | Optional | string | — |
| `footer.socialLinks.discord[].url.interest` | Optional | string | — |
| `footer.socialLinks.github` | Optional | array | Items 0–unlimited. |
| `footer.socialLinks.github[]` | Array item | object | — |
| `footer.socialLinks.github[].title` | Optional | string | — |
| `footer.socialLinks.github[].url` | Required | see alternatives / string / object | Format `uri`. |
| `footer.socialLinks.github[].url.href` | Required | string | Format `uri`. |
| `footer.socialLinks.github[].url.label` | Required | string | — |
| `footer.socialLinks.github[].url.category` | Required | string | — |
| `footer.socialLinks.github[].url.role` | Optional | string | — |
| `footer.socialLinks.github[].url.intent` | Optional | string | — |
| `footer.socialLinks.github[].url.interest` | Optional | string | — |
| `footer.socialLinks.instagram` | Optional | array | Items 0–unlimited. |
| `footer.socialLinks.instagram[]` | Array item | object | — |
| `footer.socialLinks.instagram[].title` | Optional | string | — |
| `footer.socialLinks.instagram[].url` | Required | see alternatives / string / object | Format `uri`. |
| `footer.socialLinks.instagram[].url.href` | Required | string | Format `uri`. |
| `footer.socialLinks.instagram[].url.label` | Required | string | — |
| `footer.socialLinks.instagram[].url.category` | Required | string | — |
| `footer.socialLinks.instagram[].url.role` | Optional | string | — |
| `footer.socialLinks.instagram[].url.intent` | Optional | string | — |
| `footer.socialLinks.instagram[].url.interest` | Optional | string | — |
| `footer.socialLinks.linkedin` | Optional | array | Items 0–unlimited. |
| `footer.socialLinks.linkedin[]` | Array item | object | — |
| `footer.socialLinks.linkedin[].title` | Optional | string | — |
| `footer.socialLinks.linkedin[].url` | Required | see alternatives / string / object | Format `uri`. |
| `footer.socialLinks.linkedin[].url.href` | Required | string | Format `uri`. |
| `footer.socialLinks.linkedin[].url.label` | Required | string | — |
| `footer.socialLinks.linkedin[].url.category` | Required | string | — |
| `footer.socialLinks.linkedin[].url.role` | Optional | string | — |
| `footer.socialLinks.linkedin[].url.intent` | Optional | string | — |
| `footer.socialLinks.linkedin[].url.interest` | Optional | string | — |
| `footer.socialLinks.patreon` | Optional | array | Items 0–unlimited. |
| `footer.socialLinks.patreon[]` | Array item | object | — |
| `footer.socialLinks.patreon[].title` | Optional | string | — |
| `footer.socialLinks.patreon[].url` | Required | see alternatives / string / object | Format `uri`. |
| `footer.socialLinks.patreon[].url.href` | Required | string | Format `uri`. |
| `footer.socialLinks.patreon[].url.label` | Required | string | — |
| `footer.socialLinks.patreon[].url.category` | Required | string | — |
| `footer.socialLinks.patreon[].url.role` | Optional | string | — |
| `footer.socialLinks.patreon[].url.intent` | Optional | string | — |
| `footer.socialLinks.patreon[].url.interest` | Optional | string | — |
| `footer.socialLinks.spotify` | Optional | array | Items 0–unlimited. |
| `footer.socialLinks.spotify[]` | Array item | object | — |
| `footer.socialLinks.spotify[].title` | Optional | string | — |
| `footer.socialLinks.spotify[].url` | Required | see alternatives / string / object | Format `uri`. |
| `footer.socialLinks.spotify[].url.href` | Required | string | Format `uri`. |
| `footer.socialLinks.spotify[].url.label` | Required | string | — |
| `footer.socialLinks.spotify[].url.category` | Required | string | — |
| `footer.socialLinks.spotify[].url.role` | Optional | string | — |
| `footer.socialLinks.spotify[].url.intent` | Optional | string | — |
| `footer.socialLinks.spotify[].url.interest` | Optional | string | — |
| `footer.socialLinks.substack` | Optional | array | Items 0–unlimited. |
| `footer.socialLinks.substack[]` | Array item | object | — |
| `footer.socialLinks.substack[].title` | Optional | string | — |
| `footer.socialLinks.substack[].url` | Required | see alternatives / string / object | Format `uri`. |
| `footer.socialLinks.substack[].url.href` | Required | string | Format `uri`. |
| `footer.socialLinks.substack[].url.label` | Required | string | — |
| `footer.socialLinks.substack[].url.category` | Required | string | — |
| `footer.socialLinks.substack[].url.role` | Optional | string | — |
| `footer.socialLinks.substack[].url.intent` | Optional | string | — |
| `footer.socialLinks.substack[].url.interest` | Optional | string | — |
| `footer.socialLinks.youtube` | Optional | array | Items 0–unlimited. |
| `footer.socialLinks.youtube[]` | Array item | object | — |
| `footer.socialLinks.youtube[].title` | Optional | string | — |
| `footer.socialLinks.youtube[].url` | Required | see alternatives / string / object | Format `uri`. |
| `footer.socialLinks.youtube[].url.href` | Required | string | Format `uri`. |
| `footer.socialLinks.youtube[].url.label` | Required | string | — |
| `footer.socialLinks.youtube[].url.category` | Required | string | — |
| `footer.socialLinks.youtube[].url.role` | Optional | string | — |
| `footer.socialLinks.youtube[].url.intent` | Optional | string | — |
| `footer.socialLinks.youtube[].url.interest` | Optional | string | — |
| `footer.footerCta` | Optional | object | — |
| `footer.footerCta.enabled` | Required | boolean | Default `false`. |
| `footer.footerCta.eyebrow` | Optional | string | — |
| `footer.footerCta.text` | Optional | string | — |
| `footer.footerCta.primaryAction` | Optional | object | — |
| `footer.footerCta.primaryAction.label` | Required | string | — |
| `footer.footerCta.primaryAction.url` | Required | see alternatives / string / object | Format `uri`. |
| `footer.footerCta.primaryAction.url.href` | Required | string | Format `uri`. |
| `footer.footerCta.primaryAction.url.label` | Required | string | — |
| `footer.footerCta.primaryAction.url.category` | Required | string | — |
| `footer.footerCta.primaryAction.url.role` | Optional | string | — |
| `footer.footerCta.primaryAction.url.intent` | Optional | string | — |
| `footer.footerCta.primaryAction.url.interest` | Optional | string | — |
| `footer.footerCta.secondaryAction` | Optional | object | — |
| `footer.footerCta.secondaryAction.label` | Required | string | — |
| `footer.footerCta.secondaryAction.url` | Required | see alternatives / string / object | Format `uri`. |
| `footer.footerCta.secondaryAction.url.href` | Required | string | Format `uri`. |
| `footer.footerCta.secondaryAction.url.label` | Required | string | — |
| `footer.footerCta.secondaryAction.url.category` | Required | string | — |
| `footer.footerCta.secondaryAction.url.role` | Optional | string | — |
| `footer.footerCta.secondaryAction.url.intent` | Optional | string | — |
| `footer.footerCta.secondaryAction.url.interest` | Optional | string | — |

**Example 1 with background color, second action**

```yaml
footer:
  unsubscribeLink: "[unsubscribe]"
  containerStyles:
    backgroundColor: "#ffffff"
  logo: https://fpoimg.com/600x400?text=Image
  logoLink: https://example.com/story
  archiveUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  shareUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  emailShare:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  linkedInFollowUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  address: <p>Write your text here.</p>
  colophon: <p>Write your text here.</p>
  gratitude: Write your text here.
  gratitudeHtml: <p>Write your text here.</p>
  socialLinks:
    applepodcasts:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    discord:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    github:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    instagram:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    linkedin:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    patreon:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    spotify:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    substack:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    youtube:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
  footerCta:
    enabled: false
    eyebrow: More
    text: Write your text here.
    primaryAction:
      label: Read more
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
    secondaryAction:
      label: Read more
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
```

**Example 2 with background color, second action**

```yaml
footer:
  containerStyles:
    backgroundColor: "#ffffff"
  logo: https://fpoimg.com/600x400?text=Image
  logoLink:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  unsubscribeLink: "[unsubscribe]"
  archiveUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  shareUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  emailShare:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  linkedInFollowUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  address: <p>Write your text here.</p>
  colophon: <p>Write your text here.</p>
  gratitude: Write your text here.
  gratitudeHtml: <p>Write your text here.</p>
  socialLinks:
    applepodcasts:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    discord:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    github:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    instagram:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    linkedin:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    patreon:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    spotify:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    substack:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    youtube:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
  footerCta:
    enabled: false
    eyebrow: More
    text: Write your text here.
    primaryAction:
      label: Read more
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
    secondaryAction:
      label: Read more
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
```

**Example 3 with background color, second action**

```yaml
footer:
  unsubscribeLink: "[unsubscribe]"
  containerStyles:
    backgroundColor: "#ffffff"
  logo: https://fpoimg.com/600x400?text=Image
  logoLink:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  archiveUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  shareUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  emailShare:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  linkedInFollowUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  address: <p>Write your text here.</p>
  colophon: <p>Write your text here.</p>
  gratitude: Write your text here.
  gratitudeHtml: <p>Write your text here.</p>
  socialLinks:
    applepodcasts:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
      - url: https://example.com/story
        title: Article title
      - url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    discord:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
      - url: https://example.com/story
        title: Article title
      - url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    github:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
      - url: https://example.com/story
        title: Article title
      - url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    instagram:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
      - url: https://example.com/story
        title: Article title
      - url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    linkedin:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
      - url: https://example.com/story
        title: Article title
      - url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    patreon:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
      - url: https://example.com/story
        title: Article title
      - url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    spotify:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
      - url: https://example.com/story
        title: Article title
      - url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    substack:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
      - url: https://example.com/story
        title: Article title
      - url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
    youtube:
      - title: Article title
        url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
      - url: https://example.com/story
        title: Article title
      - url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
  footerCta:
    enabled: true
    eyebrow: More
    text: Write your text here.
    primaryAction:
      label: Read more
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
    secondaryAction:
      label: Read more
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
```

**Example 4**

```yaml
footer:
  unsubscribeLink: "[unsubscribe]"
  archiveUrl: https://example.com/story
```

**Example 5**

```yaml
footer:
  unsubscribeLink: "[unsubscribe]"
  shareUrl: https://example.com/story
```

**Example 6**

```yaml
footer:
  unsubscribeLink: "[unsubscribe]"
  emailShare: https://example.com/story
```

**Example 7**

```yaml
footer:
  unsubscribeLink: "[unsubscribe]"
  linkedInFollowUrl: https://example.com/story
```

**Example 8**

```yaml
footer:
  unsubscribeLink: "[unsubscribe]"
  footerCta:
    enabled: false
    primaryAction:
      label: Read more
      url: https://example.com/story
```

**Example 9 with second action**

```yaml
footer:
  unsubscribeLink: "[unsubscribe]"
  footerCta:
    enabled: false
    secondaryAction:
      label: Read more
      url: https://example.com/story
```

### themeColors

Configure themecolors in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `themeColors` | Optional | object | Override individual colors from the selected theme. Omitted values inherit the template palette. |
| `themeColors.header` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |
| `themeColors.footer` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |
| `themeColors.linkAccent` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |
| `themeColors.sponsor` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |
| `themeColors.animatedImage` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |
| `themeColors.classifieds` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |
| `themeColors.dispatch` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |
| `themeColors.quote` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |
| `themeColors.apps-sites` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |

**Example 1**

```yaml
themeColors:
  header: "#ffffff"
  footer: "#ffffff"
  linkAccent: "#333333"
  sponsor: "#ffffff"
  animatedImage: "#ffffff"
  classifieds: "#ffffff"
  dispatch: "#ffffff"
  quote: "#ffffff"
  apps-sites: "#ffffff"
```

**Example 2**

```yaml
themeColors: {}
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
| `title` | Required | string | — |
| `preheader` | Optional | string | — |
| `colorTheme` | Optional | string | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
title: Field Notes
```

**Dispatch issue**

```yaml
title: Dispatch
preheader: Inbox preview
colorTheme: current
```

**Weekly review issue**

```yaml
title: Weekly Review
```

<!-- section-reference:end -->
