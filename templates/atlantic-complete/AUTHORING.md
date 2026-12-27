# atlantic-complete authoring guide

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`articles`](#articles)
- [`Masthead`](#masthead)
- [`Issue title`](#issue-title)
- [`Story and poem`](#story-and-poem)
- [`Footer`](#footer)
- [`Issue settings`](#issue-settings)

### `articles`

Document the legacy article-group shape. The Atlantic Complete renderer uses `mainContent` for the visible lead story.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Optional | `"articles"` | — |
| `title` | Required | string | — |
| `articles` | Required | array | Items 1–unlimited. |
| `articles[]` | Array item | object | — |
| `articles[].title` | Required | string | — |
| `articles[].description` | Required | string | — |
| `articles[].link` | Required | see alternatives / string / object | Format `uri`. |
| `articles[].link.href` | Required | string | Format `uri`. |
| `articles[].link.label` | Required | string | — |
| `articles[].link.category` | Required | string | — |
| `articles[].link.role` | Optional | string | — |
| `articles[].link.intent` | Optional | string | — |
| `articles[].link.interest` | Optional | string | — |
| `articles[].image` | Optional | string | Format `uri`. |

**Example 1 with tracked link**

```yaml
sections:
  - type: articles
    title: Field Notes
    articles:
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
```

**Example 2 with tracked link**

```yaml
sections:
  - type: articles
    title: Article title
    articles:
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
```

**Example 3 with tracked link**

```yaml
sections:
  - type: articles
    title: Article title
    articles:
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
      - title: Article title
        description: The first field trial begins in June.
        link: https://example.com/story
        image: https://fpoimg.com/600x400?text=Image
      - title: Article title
        description: The first field trial begins in June.
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
```

### Masthead

Configure masthead in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `headerLogo` | Required | string | Format `uri`. |
| `date` | Required | string | — |
| `preheaderText` | Required | string | — |

**Example 1**

```yaml
headerLogo: https://example.com/field-notes
date: January 1, 2026
preheaderText: preheader Text
```

**Example 2**

```yaml
headerLogo: https://fpoimg.com/600x400?text=Image
date: January 1, 2026
preheaderText: preheader Text
```

**Example 3**

```yaml
headerLogo: https://fpoimg.com/600x400?text=Image
date: 2026-06-12
preheaderText: preheader Text
```

### Issue title

Configure issue title in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `title` | Required | string | — |
| `subtitle` | Optional | string | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
title: Field Notes
```

**Dispatch issue**

```yaml
title: Dispatch
subtitle: Field Notes
```

**Weekly review issue**

```yaml
title: Weekly Review
```

### Story and poem

Configure story and poem in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `mainContent` | Required | object | — |
| `mainContent.title` | Required | string | — |
| `mainContent.link` | Optional | see alternatives / string / object | Format `uri`. |
| `mainContent.link.href` | Required | string | Format `uri`. |
| `mainContent.link.label` | Required | string | — |
| `mainContent.link.category` | Required | string | — |
| `mainContent.link.role` | Optional | string | — |
| `mainContent.link.intent` | Optional | string | — |
| `mainContent.link.interest` | Optional | string | — |
| `mainContent.image` | Optional | string | Format `uri`. |
| `mainContent.imageCaption` | Optional | string | — |
| `mainContent.intro` | Required | string | — |
| `mainContent.poem` | Optional | object | — |
| `mainContent.poem.title` | Required | string | — |
| `mainContent.poem.author` | Required | string | — |
| `mainContent.poem.excerpt` | Required | string | — |
| `mainContent.poem.link` | Optional | see alternatives / string / object | Format `uri`. |
| `mainContent.poem.link.href` | Required | string | Format `uri`. |
| `mainContent.poem.link.label` | Required | string | — |
| `mainContent.poem.link.category` | Required | string | — |
| `mainContent.poem.link.role` | Optional | string | — |
| `mainContent.poem.link.intent` | Optional | string | — |
| `mainContent.poem.link.interest` | Optional | string | — |
| `mainContent.poem.image` | Optional | string | Format `uri`. |

**Example 1 with caption, tracked link**

```yaml
mainContent:
  title: Article title
  intro: <p>Write your text here.</p>
  link: https://example.com/story
  image: https://fpoimg.com/600x400?text=Image
  imageCaption: Write your text here.
  poem:
    title: Article title
    author: author
    excerpt: excerpt
    link:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    image: https://fpoimg.com/600x400?text=Image
```

**Example 2 with caption, tracked link**

```yaml
mainContent:
  title: Article title
  link:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  image: https://fpoimg.com/600x400?text=Image
  imageCaption: Write your text here.
  intro: <p>Write your text here.</p>
  poem:
    title: Article title
    author: author
    excerpt: excerpt
    link:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    image: https://fpoimg.com/600x400?text=Image
```

**Example 3 with caption, tracked link**

```yaml
mainContent:
  title: Article title
  intro: <p>Write your text here.</p>
  link:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  image: https://fpoimg.com/600x400?text=Image
  imageCaption: Write your text here.
  poem:
    title: Article title
    author: author
    excerpt: excerpt
    link: https://example.com/story
    image: https://fpoimg.com/600x400?text=Image
```

### Footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footer` | Required | object | — |
| `footer.nfl` | Optional | object | — |
| `footer.nfl.link` | Required | see alternatives / string / object | Format `uri`. |
| `footer.nfl.link.href` | Required | string | Format `uri`. |
| `footer.nfl.link.label` | Required | string | — |
| `footer.nfl.link.category` | Required | string | — |
| `footer.nfl.link.role` | Optional | string | — |
| `footer.nfl.link.intent` | Optional | string | — |
| `footer.nfl.link.interest` | Optional | string | — |
| `footer.nfl.year` | Required | string | — |
| `footer.nfl.buildTime` | Required | string | — |
| `footer.atlanticLogo` | Legacy | string | Format `uri`. |
| `footer.unsubscribeLink` | Legacy | string | Length 1–unlimited. |
| `footer.managePreferencesLink` | Legacy | see alternatives / string / object | Format `uri`. |
| `footer.managePreferencesLink.href` | Compatibility | string | Format `uri`. |
| `footer.managePreferencesLink.label` | Compatibility | string | — |
| `footer.managePreferencesLink.category` | Compatibility | string | — |
| `footer.managePreferencesLink.role` | Compatibility | string | — |
| `footer.managePreferencesLink.intent` | Compatibility | string | — |
| `footer.managePreferencesLink.interest` | Compatibility | string | — |
| `footer.address` | Legacy | string | — |

**Example 1**

```yaml
footer:
  nfl:
    link: https://example.com/story
    year: "2026"
    buildTime: 12:00
```

**Example 2 with tracked link**

```yaml
footer:
  nfl:
    link:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    year: "2026"
    buildTime: 12:00
```

**Example 3**

```yaml
footer: {}
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `preheader` | Optional | string | — |
| `emailType` | Legacy | string | — |
| `author` | Legacy | object | — |
| `author.name` | Compatibility | string | — |
| `author.bio` | Compatibility | string | — |
| `author.image` | Compatibility | string | Format `uri`. |
| `author.link` | Compatibility | see alternatives / string / object | Format `uri`. |
| `author.link.href` | Compatibility | string | Format `uri`. |
| `author.link.label` | Compatibility | string | — |
| `author.link.category` | Compatibility | string | — |
| `author.link.role` | Compatibility | string | — |
| `author.link.intent` | Compatibility | string | — |
| `author.link.interest` | Compatibility | string | — |
| `adventureReads` | Legacy | array | Items 1–unlimited. |
| `adventureReads[]` | Compatibility | object | — |
| `adventureReads[].title` | Compatibility | string | — |
| `adventureReads[].description` | Compatibility | string | — |
| `adventureReads[].link` | Compatibility | see alternatives / string / object | Format `uri`. |
| `adventureReads[].link.href` | Compatibility | string | Format `uri`. |
| `adventureReads[].link.label` | Compatibility | string | — |
| `adventureReads[].link.category` | Compatibility | string | — |
| `adventureReads[].link.role` | Compatibility | string | — |
| `adventureReads[].link.intent` | Compatibility | string | — |
| `adventureReads[].link.interest` | Compatibility | string | — |
| `adventureReads[].image` | Compatibility | string | Format `uri`. |
| `textArticles` | Legacy | array | Legacy sample field. Use the current component inputs for new drafts. |

**Example 1**

```yaml
preheader: Field Notes
```

**Example 2**

```yaml
preheader: Inbox preview
```

**Example 3**

```yaml
{}
```

<!-- section-reference:end -->
