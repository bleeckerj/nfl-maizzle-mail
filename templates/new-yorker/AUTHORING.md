# new-yorker authoring guide

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`Header`](#header)
- [`Hero`](#hero)
- [`Collection introduction`](#collection-introduction)
- [`Article pairs`](#article-pairs)
- [`Archive action`](#archive-action)
- [`Footer`](#footer)
- [`Issue settings`](#issue-settings)

### Header

Configure header in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `header` | Required | object | — |
| `header.logoUrl` | Required | see alternatives / string / object | Format `uri`. |
| `header.logoUrl.href` | Required | string | Format `uri`. |
| `header.logoUrl.label` | Required | string | — |
| `header.logoUrl.category` | Required | string | — |
| `header.logoUrl.role` | Optional | string | — |
| `header.logoUrl.intent` | Optional | string | — |
| `header.logoUrl.interest` | Optional | string | — |
| `header.logoImage` | Required | string | Format `uri`. |

**Example 1**

```yaml
header:
  logoUrl: https://example.com/story
  logoImage: https://fpoimg.com/600x400?text=Image
```

**Example 2**

```yaml
header:
  logoUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  logoImage: https://fpoimg.com/600x400?text=Image
```

**Example 3**

```yaml
header:
  logoUrl: https://example.com/field-notes
  logoImage: https://fpoimg.com/600x400?text=Image
```

### Hero

Configure hero in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `hero` | Required | object | — |
| `hero.title` | Required | string | — |
| `hero.subtitle` | Required | string | — |
| `hero.titleUrl` | Required | see alternatives / string / object | Format `uri`. |
| `hero.titleUrl.href` | Required | string | Format `uri`. |
| `hero.titleUrl.label` | Required | string | — |
| `hero.titleUrl.category` | Required | string | — |
| `hero.titleUrl.role` | Optional | string | — |
| `hero.titleUrl.intent` | Optional | string | — |
| `hero.titleUrl.interest` | Optional | string | — |

**Example 1**

```yaml
hero:
  title: Article title
  subtitle: Field Notes
  titleUrl: https://example.com/story
```

**Example 2**

```yaml
hero:
  title: Article title
  subtitle: Field Notes
  titleUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
```

**Example 3**

```yaml
hero:
  title: Field Notes
  subtitle: Field Notes
  titleUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
```

### Collection introduction

Configure collection introduction in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `intro` | Required | object | — |
| `intro.content` | Required | string | — |

**Example 1**

```yaml
intro:
  content: Field Notes
```

**Example 2**

```yaml
intro:
  content: <p>Write your text here.</p>
```

**Example 3**

```yaml
intro:
  content: Studio Notes
```

### Article pairs

Configure article pairs in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `articlePairs` | Required | array | Items 1–unlimited. |
| `articlePairs[]` | Array item | object | — |
| `articlePairs[].leftArticle` | Required | object | — |
| `articlePairs[].leftArticle.category` | Required | string | — |
| `articlePairs[].leftArticle.issueDate` | Required | string | — |
| `articlePairs[].leftArticle.title` | Required | string | — |
| `articlePairs[].leftArticle.description` | Required | string | — |
| `articlePairs[].leftArticle.author` | Required | string | — |
| `articlePairs[].leftArticle.image` | Required | string | Format `uri`. |
| `articlePairs[].leftArticle.imageAlt` | Required | string | — |
| `articlePairs[].leftArticle.articleUrl` | Required | see alternatives / string / object | Format `uri`. |
| `articlePairs[].leftArticle.articleUrl.href` | Required | string | Format `uri`. |
| `articlePairs[].leftArticle.articleUrl.label` | Required | string | — |
| `articlePairs[].leftArticle.articleUrl.category` | Required | string | — |
| `articlePairs[].leftArticle.articleUrl.role` | Optional | string | — |
| `articlePairs[].leftArticle.articleUrl.intent` | Optional | string | — |
| `articlePairs[].leftArticle.articleUrl.interest` | Optional | string | — |
| `articlePairs[].rightArticle` | Required | object | — |
| `articlePairs[].rightArticle.category` | Required | string | — |
| `articlePairs[].rightArticle.issueDate` | Required | string | — |
| `articlePairs[].rightArticle.title` | Required | string | — |
| `articlePairs[].rightArticle.description` | Required | string | — |
| `articlePairs[].rightArticle.author` | Required | string | — |
| `articlePairs[].rightArticle.image` | Required | string | Format `uri`. |
| `articlePairs[].rightArticle.imageAlt` | Required | string | — |
| `articlePairs[].rightArticle.articleUrl` | Required | see alternatives / string / object | Format `uri`. |
| `articlePairs[].rightArticle.articleUrl.href` | Required | string | Format `uri`. |
| `articlePairs[].rightArticle.articleUrl.label` | Required | string | — |
| `articlePairs[].rightArticle.articleUrl.category` | Required | string | — |
| `articlePairs[].rightArticle.articleUrl.role` | Optional | string | — |
| `articlePairs[].rightArticle.articleUrl.intent` | Optional | string | — |
| `articlePairs[].rightArticle.articleUrl.interest` | Optional | string | — |

**Example 1**

```yaml
articlePairs:
  - leftArticle:
      category: category
      issueDate: issue Date
      title: Article title
      description: The first field trial begins in June.
      author: author
      image: https://fpoimg.com/600x400?text=Image
      imageAlt: Image description
      articleUrl: https://example.com/story
    rightArticle:
      category: category
      issueDate: issue Date
      title: Article title
      description: The first field trial begins in June.
      author: author
      image: https://fpoimg.com/600x400?text=Image
      imageAlt: Image description
      articleUrl:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
```

**Example 2**

```yaml
articlePairs:
  - leftArticle:
      category: category
      issueDate: issue Date
      title: Article title
      description: The first field trial begins in June.
      author: author
      image: https://fpoimg.com/600x400?text=Image
      imageAlt: Image description
      articleUrl:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
    rightArticle:
      category: category
      issueDate: issue Date
      title: Article title
      description: The first field trial begins in June.
      author: author
      image: https://fpoimg.com/600x400?text=Image
      imageAlt: Image description
      articleUrl:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
```

**Example 3**

```yaml
articlePairs:
  - leftArticle:
      category: category
      issueDate: issue Date
      title: Article title
      description: The first field trial begins in June.
      author: author
      image: https://fpoimg.com/600x400?text=Image
      imageAlt: Image description
      articleUrl:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
    rightArticle:
      category: category
      issueDate: issue Date
      title: Article title
      description: The first field trial begins in June.
      author: author
      image: https://fpoimg.com/600x400?text=Image
      imageAlt: Image description
      articleUrl:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
  - leftArticle:
      category: category
      issueDate: issue Date
      title: Article title
      description: The first field trial begins in June.
      author: author
      image: https://fpoimg.com/600x400?text=Image
      imageAlt: Image description
      articleUrl: https://example.com/story
    rightArticle:
      category: category
      issueDate: issue Date
      title: Article title
      description: The first field trial begins in June.
      author: author
      image: https://fpoimg.com/600x400?text=Image
      imageAlt: Image description
      articleUrl:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
  - leftArticle:
      category: category
      issueDate: issue Date
      title: Article title
      description: The first field trial begins in June.
      author: author
      image: https://fpoimg.com/600x400?text=Image
      imageAlt: Image description
      articleUrl:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
    rightArticle:
      category: category
      issueDate: issue Date
      title: Article title
      description: The first field trial begins in June.
      author: author
      image: https://fpoimg.com/600x400?text=Image
      imageAlt: Image description
      articleUrl: https://example.com/story
```

### Archive action

Configure archive action in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `cta` | Required | object | — |
| `cta.text` | Required | string | — |
| `cta.buttonText` | Required | string | — |
| `cta.url` | Required | see alternatives / string / object | Format `uri`. |
| `cta.url.href` | Required | string | Format `uri`. |
| `cta.url.label` | Required | string | — |
| `cta.url.category` | Required | string | — |
| `cta.url.role` | Optional | string | — |
| `cta.url.intent` | Optional | string | — |
| `cta.url.interest` | Optional | string | — |

**Example 1**

```yaml
cta:
  text: Write your text here.
  buttonText: Read more
  url: https://example.com/story
```

**Example 2**

```yaml
cta:
  text: Write your text here.
  buttonText: Read more
  url:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
```

**Example 3**

```yaml
cta:
  text: The first field trial begins in June.
  buttonText: Read more
  url:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
```

### Footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footer` | Required | object | — |
| `footer.customerCareUrl` | Required | see alternatives / string / object | Format `uri`. |
| `footer.customerCareUrl.href` | Required | string | Format `uri`. |
| `footer.customerCareUrl.label` | Required | string | — |
| `footer.customerCareUrl.category` | Required | string | — |
| `footer.customerCareUrl.role` | Optional | string | — |
| `footer.customerCareUrl.intent` | Optional | string | — |
| `footer.customerCareUrl.interest` | Optional | string | — |
| `footer.privacyUrl` | Required | see alternatives / string / object | Format `uri`. |
| `footer.privacyUrl.href` | Required | string | Format `uri`. |
| `footer.privacyUrl.label` | Required | string | — |
| `footer.privacyUrl.category` | Required | string | — |
| `footer.privacyUrl.role` | Optional | string | — |
| `footer.privacyUrl.intent` | Optional | string | — |
| `footer.privacyUrl.interest` | Optional | string | — |
| `footer.unsubscribeUrl` | Required | string | Length 1–unlimited. |

**Example 1**

```yaml
footer:
  customerCareUrl: https://example.com/story
  privacyUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  unsubscribeUrl: "[unsubscribe]"
```

**Example 2**

```yaml
footer:
  customerCareUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  privacyUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  unsubscribeUrl: "[unsubscribe]"
```

**Example 3**

```yaml
footer:
  customerCareUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  privacyUrl: https://example.com/story
  unsubscribeUrl: "[unsubscribe]"
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `title` | Required | string | — |
| `preheader` | Optional | string | — |
| `collectionTitle` | Legacy | string | Legacy sample field. Use the current component inputs for new drafts. |
| `collectionSubtitle` | Legacy | string | Legacy sample field. Use the current component inputs for new drafts. |
| `collectionTheme` | Legacy | string | Legacy sample field. Use the current component inputs for new drafts. |
| `archiveCta` | Legacy | object | Legacy sample field. Use the current component inputs for new drafts. |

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
