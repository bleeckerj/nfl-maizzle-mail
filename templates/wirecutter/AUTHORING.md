# wirecutter authoring guide

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`Masthead`](#masthead)
- [`Hero story`](#hero-story)
- [`Featured recommendation`](#featured-recommendation)
- [`Product groups`](#product-groups)
- [`Footer`](#footer)
- [`Issue settings`](#issue-settings)

### Masthead

Configure masthead in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `logo` | Required | object | — |
| `logo.href` | Required | see alternatives / string / object | Format `uri`. |
| `logo.href.href` | Required | string | Format `uri`. |
| `logo.href.label` | Required | string | — |
| `logo.href.category` | Required | string | — |
| `logo.href.role` | Optional | string | — |
| `logo.href.intent` | Optional | string | — |
| `logo.href.interest` | Optional | string | — |
| `logo.src` | Required | string | Format `uri`. |
| `logo.alt` | Required | string | — |

**Example 1**

```yaml
logo:
  href: https://example.com/story
  src: https://fpoimg.com/600x400?text=Image
  alt: Image description
```

**Example 2**

```yaml
logo:
  href:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  src: https://fpoimg.com/600x400?text=Image
  alt: Image description
```

**Example 3**

```yaml
logo:
  href: https://example.com/field-notes
  src: https://fpoimg.com/600x400?text=Image
  alt: Image description
```

### Hero story

Configure hero story in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `hero` | Required | object | — |
| `hero.url` | Required | see alternatives / string / object | Format `uri`. |
| `hero.url.href` | Required | string | Format `uri`. |
| `hero.url.label` | Required | string | — |
| `hero.url.category` | Required | string | — |
| `hero.url.role` | Optional | string | — |
| `hero.url.intent` | Optional | string | — |
| `hero.url.interest` | Optional | string | — |
| `hero.image` | Required | object | — |
| `hero.image.src` | Required | string | Format `uri`. |
| `hero.image.alt` | Required | string | — |
| `hero.title` | Required | string | — |
| `hero.deck` | Required | string | — |
| `hero.cta` | Required | object | — |
| `hero.cta.href` | Required | see alternatives / string / object | Format `uri`. |
| `hero.cta.href.href` | Required | string | Format `uri`. |
| `hero.cta.href.label` | Required | string | — |
| `hero.cta.href.category` | Required | string | — |
| `hero.cta.href.role` | Optional | string | — |
| `hero.cta.href.intent` | Optional | string | — |
| `hero.cta.href.interest` | Optional | string | — |
| `hero.cta.label` | Required | string | — |

**Example 1**

```yaml
hero:
  url: https://example.com/story
  image:
    src: https://fpoimg.com/600x400?text=Image
    alt: Image description
  title: Article title
  deck: Write your text here.
  cta:
    href:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    label: Read more
```

**Example 2**

```yaml
hero:
  url:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  image:
    src: https://fpoimg.com/600x400?text=Image
    alt: Image description
  title: Article title
  deck: Write your text here.
  cta:
    href:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    label: Read more
```

**Example 3**

```yaml
hero:
  url:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  image:
    src: https://fpoimg.com/600x400?text=Image
    alt: Image description
  title: Article title
  deck: Write your text here.
  cta:
    href: https://example.com/story
    label: Read more
```

### Featured recommendation

Configure featured recommendation in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `feature` | Required | object | — |
| `feature.url` | Required | see alternatives / string / object | Format `uri`. |
| `feature.url.href` | Required | string | Format `uri`. |
| `feature.url.label` | Required | string | — |
| `feature.url.category` | Required | string | — |
| `feature.url.role` | Optional | string | — |
| `feature.url.intent` | Optional | string | — |
| `feature.url.interest` | Optional | string | — |
| `feature.image` | Required | object | — |
| `feature.image.src` | Required | string | Format `uri`. |
| `feature.image.alt` | Required | string | — |
| `feature.title` | Required | string | — |
| `feature.html` | Required | string | — |

**Example 1**

```yaml
feature:
  url: https://example.com/story
  image:
    src: https://fpoimg.com/600x400?text=Image
    alt: Image description
  title: Article title
  html: <p>Write your text here.</p>
```

**Example 2**

```yaml
feature:
  url:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  image:
    src: https://fpoimg.com/600x400?text=Image
    alt: Image description
  title: Article title
  html: <p>Write your text here.</p>
```

**Example 3**

```yaml
feature:
  url: https://example.com/field-notes
  image:
    src: https://fpoimg.com/600x400?text=Image
    alt: Image description
  title: Article title
  html: <p>Write your text here.</p>
```

### Product groups

Configure product groups in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `moreBlocks` | Optional | array | Items 0–unlimited. |
| `moreBlocks[]` | Array item | object | — |
| `moreBlocks[].title` | Required | string | — |
| `moreBlocks[].url` | Required | see alternatives / string / object | Format `uri`. |
| `moreBlocks[].url.href` | Required | string | Format `uri`. |
| `moreBlocks[].url.label` | Required | string | — |
| `moreBlocks[].url.category` | Required | string | — |
| `moreBlocks[].url.role` | Optional | string | — |
| `moreBlocks[].url.intent` | Optional | string | — |
| `moreBlocks[].url.interest` | Optional | string | — |
| `moreBlocks[].items` | Required | array | Items 1–unlimited. |
| `moreBlocks[].items[]` | Array item | object | — |
| `moreBlocks[].items[].url` | Required | see alternatives / string / object | Format `uri`. |
| `moreBlocks[].items[].url.href` | Required | string | Format `uri`. |
| `moreBlocks[].items[].url.label` | Required | string | — |
| `moreBlocks[].items[].url.category` | Required | string | — |
| `moreBlocks[].items[].url.role` | Optional | string | — |
| `moreBlocks[].items[].url.intent` | Optional | string | — |
| `moreBlocks[].items[].url.interest` | Optional | string | — |
| `moreBlocks[].items[].image` | Required | object | — |
| `moreBlocks[].items[].image.src` | Required | string | Format `uri`. |
| `moreBlocks[].items[].image.alt` | Required | string | — |
| `moreBlocks[].items[].title` | Required | string | — |
| `moreBlocks[].items[].copy` | Required | string | — |

**Example 1**

```yaml
moreBlocks:
  - title: Article title
    url:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    items:
      - url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image:
          src: https://fpoimg.com/600x400?text=Image
          alt: Image description
        title: Article title
        copy: Write your text here.
```

**Example 2**

```yaml
moreBlocks:
  - title: Article title
    url:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    items:
      - url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image:
          src: https://fpoimg.com/600x400?text=Image
          alt: Image description
        title: Article title
        copy: Write your text here.
      - url: https://example.com/story
        image:
          src: https://fpoimg.com/600x400?text=Image
          alt: Image description
        title: Article title
        copy: Write your text here.
      - url: https://example.com/field-notes
        image:
          src: https://fpoimg.com/600x400?text=Image
          alt: Image description
        title: Article title
        copy: Write your text here.
  - title: Article title
    url: https://example.com/story
    items:
      - url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image:
          src: https://fpoimg.com/600x400?text=Image
          alt: Image description
        title: Article title
        copy: Write your text here.
  - title: Article title
    url:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    items:
      - url:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
        image:
          src: https://fpoimg.com/600x400?text=Image
          alt: Image description
        title: Article title
        copy: Write your text here.
```

**Example 3**

```yaml
{}
```

### Footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footer` | Required | object | — |
| `footer.lockup` | Required | object | — |
| `footer.lockup.src` | Required | string | Format `uri`. |
| `footer.lockup.alt` | Required | string | — |
| `footer.legal` | Required | string | — |
| `footer.links` | Required | object | — |
| `footer.links.privacy` | Required | see alternatives / string / object | Format `uri`. |
| `footer.links.privacy.href` | Required | string | Format `uri`. |
| `footer.links.privacy.label` | Required | string | — |
| `footer.links.privacy.category` | Required | string | — |
| `footer.links.privacy.role` | Optional | string | — |
| `footer.links.privacy.intent` | Optional | string | — |
| `footer.links.privacy.interest` | Optional | string | — |
| `footer.links.tos` | Required | see alternatives / string / object | Format `uri`. |
| `footer.links.tos.href` | Required | string | Format `uri`. |
| `footer.links.tos.label` | Required | string | — |
| `footer.links.tos.category` | Required | string | — |
| `footer.links.tos.role` | Optional | string | — |
| `footer.links.tos.intent` | Optional | string | — |
| `footer.links.tos.interest` | Optional | string | — |
| `footer.links.contact` | Required | see alternatives / string / object | Format `uri`. |
| `footer.links.contact.href` | Required | string | Format `uri`. |
| `footer.links.contact.label` | Required | string | — |
| `footer.links.contact.category` | Required | string | — |
| `footer.links.contact.role` | Optional | string | — |
| `footer.links.contact.intent` | Optional | string | — |
| `footer.links.contact.interest` | Optional | string | — |

**Example 1**

```yaml
footer:
  lockup:
    src: https://fpoimg.com/600x400?text=Image
    alt: Image description
  legal: Write your text here.
  links:
    privacy: https://example.com/story
    tos:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    contact:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
```

**Example 2**

```yaml
footer:
  lockup:
    src: https://fpoimg.com/600x400?text=Image
    alt: Image description
  legal: Write your text here.
  links:
    privacy:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    tos:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    contact:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
```

**Example 3**

```yaml
footer:
  lockup:
    src: https://fpoimg.com/600x400?text=Image
    alt: Image description
  legal: Write your text here.
  links:
    privacy:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    tos: https://example.com/story
    contact:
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
  lockup:
    src: https://fpoimg.com/600x400?text=Image
    alt: Image description
  legal: Write your text here.
  links:
    privacy:
      href: https://example.com/story
      label: Story
      category: editorial
    tos:
      href: https://example.com/story
      label: Story
      category: editorial
    contact: https://example.com/story
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `title` | Required | string | — |
| `preheader` | Optional | string | — |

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
