# palm-report-v2 authoring guide

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`Header`](#header)
- [`Animated hero`](#animated-hero)
- [`Issue header`](#issue-header)
- [`Editorial`](#editorial)
- [`Link list`](#link-list)
- [`Category cards`](#category-cards)
- [`Brand directory`](#brand-directory)
- [`Social action`](#social-action)
- [`Footer`](#footer)
- [`Global appearance`](#global-appearance)
- [`Issue settings`](#issue-settings)

### Header

Configure header in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `header` | Required | object | — |
| `header.logoImage` | Required | string | Format `uri`. |
| `header.logoLink` | Optional | see alternatives / string / object | Format `uri`. |
| `header.logoLink.href` | Required | string | Format `uri`. |
| `header.logoLink.label` | Required | string | — |
| `header.logoLink.category` | Required | string | — |
| `header.logoLink.role` | Optional | string | — |
| `header.logoLink.intent` | Optional | string | — |
| `header.logoLink.interest` | Optional | string | — |

**Example 1**

```yaml
header:
  logoImage: https://fpoimg.com/600x400?text=Image
```

**Example 2**

```yaml
header:
  logoImage: https://fpoimg.com/600x400?text=Image
  logoLink:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
```

**Example 3**

```yaml
header:
  logoImage: https://fpoimg.com/600x400?text=Image
  logoLink: https://example.com/story
```

### Animated hero

Configure animated hero in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `hero` | Required | object | — |
| `hero.gifUrl` | Required | string | Format `uri`. |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
hero:
  gifUrl: https://example.com/field-notes
title: Field Notes
```

**Dispatch issue**

```yaml
hero:
  gifUrl: https://fpoimg.com/600x400?text=Image
title: Dispatch
```

**Weekly review issue**

```yaml
hero:
  gifUrl: https://example.com/field-notes
title: Weekly Review
```

### Issue header

Configure issue header in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `issue` | Required | object | — |
| `issue.number` | Required | string | — |

**Example 1**

```yaml
issue:
  number: "001"
```

**Example 2**

```yaml
issue:
  number: Field Notes
```

**Example 3**

```yaml
issue:
  number: Studio Notes
```

### Editorial

Configure editorial in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `editorial` | Required | object | — |
| `editorial.content` | Required | string | — |

**Example 1**

```yaml
editorial:
  content: Field Notes
```

**Example 2**

```yaml
editorial:
  content: <p>Write your text here.</p>
```

**Example 3**

```yaml
editorial:
  content: Studio Notes
```

### Link list

Configure link list in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `links` | Required | object | — |
| `links.items` | Required | array | Items 1–unlimited. |
| `links.items[]` | Array item | object | — |
| `links.items[].title` | Required | string | — |
| `links.items[].url` | Required | see alternatives / string / object | Format `uri`. |
| `links.items[].url.href` | Required | string | Format `uri`. |
| `links.items[].url.label` | Required | string | — |
| `links.items[].url.category` | Required | string | — |
| `links.items[].url.role` | Optional | string | — |
| `links.items[].url.intent` | Optional | string | — |
| `links.items[].url.interest` | Optional | string | — |

**Example 1**

```yaml
links:
  items:
    - title: Article title
      url: https://example.com/story
```

**Example 2**

```yaml
links:
  items:
    - title: Article title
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
links:
  items:
    - title: Article title
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
    - title: Article title
      url: https://example.com/story
    - title: Field Notes
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
```

### Category cards

Configure category cards in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `categories` | Required | array | Items 1–unlimited. |
| `categories[]` | Array item | object | — |
| `categories[].title` | Required | string | — |
| `categories[].featuredImage` | Optional | string | Format `uri`. |
| `categories[].featuredImageLink` | Optional | see alternatives / string / object | Format `uri`. |
| `categories[].featuredImageLink.href` | Required | string | Format `uri`. |
| `categories[].featuredImageLink.label` | Required | string | — |
| `categories[].featuredImageLink.category` | Required | string | — |
| `categories[].featuredImageLink.role` | Optional | string | — |
| `categories[].featuredImageLink.intent` | Optional | string | — |
| `categories[].featuredImageLink.interest` | Optional | string | — |
| `categories[].description` | Optional | string | — |
| `categories[].additionalImages` | Optional | array | Items 0–unlimited. |
| `categories[].additionalImages[]` | Array item | object | — |
| `categories[].additionalImages[].url` | Required | string | Format `uri`. |
| `categories[].additionalImages[].link` | Required | see alternatives / string / object | Format `uri`. |
| `categories[].additionalImages[].link.href` | Required | string | Format `uri`. |
| `categories[].additionalImages[].link.label` | Required | string | — |
| `categories[].additionalImages[].link.category` | Required | string | — |
| `categories[].additionalImages[].link.role` | Optional | string | — |
| `categories[].additionalImages[].link.intent` | Optional | string | — |
| `categories[].additionalImages[].link.interest` | Optional | string | — |

**Example 1 with tracked link**

```yaml
categories:
  - title: Article title
    featuredImage: https://fpoimg.com/600x400?text=Image
    featuredImageLink:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    description: The first field trial begins in June.
    additionalImages:
      - url: https://fpoimg.com/600x400?text=Image
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
```

**Example 2 with tracked link**

```yaml
categories:
  - title: Article title
    featuredImage: https://fpoimg.com/600x400?text=Image
    featuredImageLink:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    description: The first field trial begins in June.
    additionalImages:
      - url: https://fpoimg.com/600x400?text=Image
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
      - url: https://fpoimg.com/600x400?text=Image
        link: https://example.com/story
      - url: https://example.com/field-notes
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
  - title: Article title
    featuredImage: https://fpoimg.com/600x400?text=Image
    featuredImageLink: https://example.com/story
    description: The first field trial begins in June.
    additionalImages:
      - url: https://fpoimg.com/600x400?text=Image
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
  - title: Article title
    featuredImage: https://fpoimg.com/600x400?text=Image
    featuredImageLink:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    description: The first field trial begins in June.
    additionalImages:
      - url: https://fpoimg.com/600x400?text=Image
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
categories:
  - title: Article title
    featuredImage: https://fpoimg.com/600x400?text=Image
    featuredImageLink:
      href: https://example.com/story
      label: Story
      category: editorial
      role: primary
      intent: read
      interest: editorial
    description: The first field trial begins in June.
    additionalImages:
      - url: https://fpoimg.com/600x400?text=Image
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
      - url: https://fpoimg.com/600x400?text=Image
        link: https://example.com/story
      - url: https://example.com/field-notes
        link:
          href: https://example.com/story
          label: Story
          category: editorial
          role: primary
          intent: read
          interest: editorial
```

### Brand directory

Configure brand directory in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `brands` | Required | object | — |
| `brands.headerImage` | Required | string | Format `uri`. |
| `brands.introText` | Required | string | — |
| `brands.brandList` | Required | array | Items 1–unlimited. |
| `brands.brandList[]` | Array item | object | — |
| `brands.brandList[].url` | Required | see alternatives / string / object | Format `uri`. |
| `brands.brandList[].url.href` | Required | string | Format `uri`. |
| `brands.brandList[].url.label` | Required | string | — |
| `brands.brandList[].url.category` | Required | string | — |
| `brands.brandList[].url.role` | Optional | string | — |
| `brands.brandList[].url.intent` | Optional | string | — |
| `brands.brandList[].url.interest` | Optional | string | — |
| `brands.brandList[].name` | Required | string | — |
| `brands.brandList[].description` | Required | string | — |

**Example 1**

```yaml
brands:
  headerImage: https://example.com/field-notes
  introText: Write your text here.
  brandList:
    - url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
      name: Brand
      description: The first field trial begins in June.
```

**Example 2**

```yaml
brands:
  headerImage: https://fpoimg.com/600x400?text=Image
  introText: Write your text here.
  brandList:
    - url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
      name: Brand
      description: The first field trial begins in June.
```

**Example 3**

```yaml
brands:
  headerImage: https://fpoimg.com/600x400?text=Image
  introText: Write your text here.
  brandList:
    - url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
      name: Brand
      description: The first field trial begins in June.
    - url: https://example.com/story
      name: Brand
      description: The first field trial begins in June.
    - url: https://example.com/field-notes
      name: Brand
      description: The first field trial begins in June.
```

### Social action

Configure social action in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `social` | Required | object | — |
| `social.linkUrl` | Required | see alternatives / string / object | Format `uri`. |
| `social.linkUrl.href` | Required | string | Format `uri`. |
| `social.linkUrl.label` | Required | string | — |
| `social.linkUrl.category` | Required | string | — |
| `social.linkUrl.role` | Optional | string | — |
| `social.linkUrl.intent` | Optional | string | — |
| `social.linkUrl.interest` | Optional | string | — |
| `social.handle` | Required | string | — |

**Example 1**

```yaml
social:
  linkUrl: https://example.com/story
  handle: "@name"
```

**Example 2**

```yaml
social:
  linkUrl:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  handle: "@name"
```

**Example 3**

```yaml
social:
  linkUrl: https://example.com/field-notes
  handle: "@name"
```

### Footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footer` | Required | object | — |
| `footer.socialLinks` | Required | array | Items 0–unlimited. |
| `footer.socialLinks[]` | Array item | object | — |
| `footer.socialLinks[].platform` | Required | string | — |
| `footer.socialLinks[].url` | Required | see alternatives / string / object | Format `uri`. |
| `footer.socialLinks[].url.href` | Required | string | Format `uri`. |
| `footer.socialLinks[].url.label` | Required | string | — |
| `footer.socialLinks[].url.category` | Required | string | — |
| `footer.socialLinks[].url.role` | Optional | string | — |
| `footer.socialLinks[].url.intent` | Optional | string | — |
| `footer.socialLinks[].url.interest` | Optional | string | — |
| `footer.socialLinks[].icon` | Required | string | Format `uri`. |
| `footer.companyInfo` | Required | string | — |
| `footer.subscriptionInfo` | Required | string | — |
| `footer.unsubscribeLink` | Required | string | Length 1–unlimited. |

**Example 1**

```yaml
footer:
  socialLinks:
    - platform: Social
      url: https://example.com/story
      icon: https://fpoimg.com/600x400?text=Image
  companyInfo: Write your text here.
  subscriptionInfo: Write your text here.
  unsubscribeLink: "[unsubscribe]"
```

**Example 2**

```yaml
footer:
  socialLinks:
    - platform: Social
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
      icon: https://fpoimg.com/600x400?text=Image
  companyInfo: Write your text here.
  subscriptionInfo: Write your text here.
  unsubscribeLink: "[unsubscribe]"
```

**Example 3**

```yaml
footer:
  socialLinks:
    - platform: Social
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
      icon: https://fpoimg.com/600x400?text=Image
    - platform: Social
      url: https://example.com/story
      icon: https://fpoimg.com/600x400?text=Image
    - platform: Field Notes
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
      icon: https://fpoimg.com/600x400?text=Image
  companyInfo: Write your text here.
  subscriptionInfo: Write your text here.
  unsubscribeLink: "[unsubscribe]"
```

### Global appearance

Configure global appearance in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `globalStyles` | Optional | object | — |
| `globalStyles.embedded` | Required | string | — |

**Example 1**

```yaml
{}
```

**Example 2**

```yaml
globalStyles:
  embedded: "body { color: #333333 }"
```

**Example 3**

```yaml
globalStyles:
  embedded: Field Notes
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `title` | Required | string | — |
| `preheader` | Optional | string | — |
| `issueNumber` | Legacy | string | Legacy sample field. Use the current component inputs for new drafts. |
| `date` | Legacy | string | Legacy sample field. Use the current component inputs for new drafts. |
| `sections` | Legacy | array | Legacy sample field. Use the current component inputs for new drafts. |
| `intro` | Legacy | object | Legacy sample field. Use the current component inputs for new drafts. |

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
