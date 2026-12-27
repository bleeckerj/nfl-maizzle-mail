# coda-email authoring guide

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`Header`](#header)
- [`Welcome introduction`](#welcome-introduction)
- [`Feature explanation`](#feature-explanation)
- [`Action`](#action)
- [`Footer`](#footer)
- [`Issue settings`](#issue-settings)

### Header

Configure header in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `header` | Required | object | — |
| `header.logoLink` | Required | see alternatives / string / object | Format `uri`. |
| `header.logoLink.href` | Required | string | Format `uri`. |
| `header.logoLink.label` | Required | string | — |
| `header.logoLink.category` | Required | string | — |
| `header.logoLink.role` | Optional | string | — |
| `header.logoLink.intent` | Optional | string | — |
| `header.logoLink.interest` | Optional | string | — |
| `header.logoUrl` | Required | string | Format `uri`. |

**Example 1**

```yaml
header:
  logoLink: https://example.com/story
  logoUrl: https://fpoimg.com/600x400?text=Image
```

**Example 2**

```yaml
header:
  logoLink:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  logoUrl: https://fpoimg.com/600x400?text=Image
```

**Example 3**

```yaml
header:
  logoLink: https://example.com/field-notes
  logoUrl: https://fpoimg.com/600x400?text=Image
```

### Welcome introduction

Configure welcome introduction in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `intro` | Required | object | — |
| `intro.welcomeTitle` | Required | string | — |
| `intro.subtitle` | Required | string | — |
| `intro.welcomeMessage` | Required | string | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
intro:
  welcomeTitle: Field Notes
  subtitle: Field Notes
  welcomeMessage: The first field trial begins in June.
title: Field Notes
```

**Dispatch issue**

```yaml
intro:
  welcomeTitle: Studio Notes
  subtitle: Field Notes
  welcomeMessage: The first field trial begins in June.
title: Dispatch
```

**Weekly review issue**

```yaml
intro:
  welcomeTitle: Field Notes
  subtitle: Field Notes
  welcomeMessage: The first field trial begins in June.
title: Weekly Review
```

### Feature explanation

Configure feature explanation in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `features` | Required | object | — |
| `features.items` | Required | array | Items 1–unlimited. |
| `features.items[]` | Array item | object | — |
| `features.items[].title` | Required | string | — |
| `features.items[].description` | Required | string | — |
| `features.items[].image` | Optional | string | Format `uri`. |
| `features.items[].buttonText` | Optional | string | — |
| `features.items[].buttonUrl` | Optional | see alternatives / string / object | Format `uri`. |
| `features.items[].buttonUrl.href` | Required | string | Format `uri`. |
| `features.items[].buttonUrl.label` | Required | string | — |
| `features.items[].buttonUrl.category` | Required | string | — |
| `features.items[].buttonUrl.role` | Optional | string | — |
| `features.items[].buttonUrl.intent` | Optional | string | — |
| `features.items[].buttonUrl.interest` | Optional | string | — |
| `features.items[].backgroundColor` | Optional | string | Pattern `^#[0-9a-fA-F]{6}$`. |
| `features.items[].layoutDirection` | Required | `"stacked"`, `"image-right"`, `"image-left"` | — |

**Example 1 with background color**

```yaml
features:
  items:
    - title: Article title
      description: <p>Write your text here.</p>
      layoutDirection: stacked
      image: https://fpoimg.com/600x400?text=Image
      buttonText: Read more
      buttonUrl: https://example.com/story
      backgroundColor: "#ffffff"
```

**Example 2 with background color**

```yaml
features:
  items:
    - title: Article title
      description: <p>Write your text here.</p>
      image: https://fpoimg.com/600x400?text=Image
      buttonText: Read more
      buttonUrl:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
      backgroundColor: "#ffffff"
      layoutDirection: stacked
```

**Example 3 with background color**

```yaml
features:
  items:
    - title: Article title
      description: <p>Write your text here.</p>
      image: https://fpoimg.com/600x400?text=Image
      buttonText: Read more
      buttonUrl:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
      backgroundColor: "#ffffff"
      layoutDirection: stacked
    - title: Article title
      description: <p>Write your text here.</p>
      layoutDirection: stacked
      image: https://fpoimg.com/600x400?text=Image
      buttonText: Read more
      buttonUrl: https://example.com/story
      backgroundColor: "#ffffff"
    - title: Article title
      description: <p>Write your text here.</p>
      layoutDirection: stacked
```

### Action

Configure action in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `cta` | Required | object | — |
| `cta.iconImage` | Required | string | Format `uri`. |
| `cta.ctaText` | Required | string | — |
| `cta.buttonText` | Required | string | — |
| `cta.buttonUrl` | Required | see alternatives / string / object | Format `uri`. |
| `cta.buttonUrl.href` | Required | string | Format `uri`. |
| `cta.buttonUrl.label` | Required | string | — |
| `cta.buttonUrl.category` | Required | string | — |
| `cta.buttonUrl.role` | Optional | string | — |
| `cta.buttonUrl.intent` | Optional | string | — |
| `cta.buttonUrl.interest` | Optional | string | — |

**Example 1**

```yaml
cta:
  iconImage: https://fpoimg.com/600x400?text=Image
  ctaText: Write your text here.
  buttonText: Read more
  buttonUrl: https://example.com/story
```

**Example 2**

```yaml
cta:
  iconImage: https://fpoimg.com/600x400?text=Image
  ctaText: Write your text here.
  buttonText: Read more
  buttonUrl:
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
  iconImage: https://example.com/field-notes
  ctaText: Write your text here.
  buttonText: Read more
  buttonUrl:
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
| `footer.logoUrl` | Required | string | Format `uri`. |
| `footer.mobileLogoUrl` | Required | string | Format `uri`. |
| `footer.logoLink` | Required | see alternatives / string / object | Format `uri`. |
| `footer.logoLink.href` | Required | string | Format `uri`. |
| `footer.logoLink.label` | Required | string | — |
| `footer.logoLink.category` | Required | string | — |
| `footer.logoLink.role` | Optional | string | — |
| `footer.logoLink.intent` | Optional | string | — |
| `footer.logoLink.interest` | Optional | string | — |
| `footer.logoAlt` | Required | string | — |
| `footer.socialLinks` | Required | array | Items 0–unlimited. |
| `footer.socialLinks[]` | Array item | object | — |
| `footer.socialLinks[].name` | Required | string | — |
| `footer.socialLinks[].url` | Required | see alternatives / string / object | Format `uri`. |
| `footer.socialLinks[].url.href` | Required | string | Format `uri`. |
| `footer.socialLinks[].url.label` | Required | string | — |
| `footer.socialLinks[].url.category` | Required | string | — |
| `footer.socialLinks[].url.role` | Optional | string | — |
| `footer.socialLinks[].url.intent` | Optional | string | — |
| `footer.socialLinks[].url.interest` | Optional | string | — |
| `footer.socialLinks[].icon` | Required | string | Format `uri`. |
| `footer.companyAddress` | Required | string | — |
| `footer.addressLink` | Required | see alternatives / string / object | Format `uri`. |
| `footer.addressLink.href` | Required | string | Format `uri`. |
| `footer.addressLink.label` | Required | string | — |
| `footer.addressLink.category` | Required | string | — |
| `footer.addressLink.role` | Optional | string | — |
| `footer.addressLink.intent` | Optional | string | — |
| `footer.addressLink.interest` | Optional | string | — |
| `footer.unsubscribeLink` | Required | string | Length 1–unlimited. |

**Example 1**

```yaml
footer:
  logoUrl: https://fpoimg.com/600x400?text=Image
  mobileLogoUrl: https://fpoimg.com/600x400?text=Image
  logoLink: https://example.com/story
  logoAlt: Image description
  socialLinks:
    - name: Social
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
      icon: https://fpoimg.com/600x400?text=Image
  companyAddress: Write your text here.
  addressLink:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  unsubscribeLink: "[unsubscribe]"
```

**Example 2**

```yaml
footer:
  logoUrl: https://fpoimg.com/600x400?text=Image
  mobileLogoUrl: https://fpoimg.com/600x400?text=Image
  logoLink:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  logoAlt: Image description
  socialLinks:
    - name: Social
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
      icon: https://fpoimg.com/600x400?text=Image
  companyAddress: Write your text here.
  addressLink:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  unsubscribeLink: "[unsubscribe]"
```

**Example 3**

```yaml
footer:
  logoUrl: https://fpoimg.com/600x400?text=Image
  mobileLogoUrl: https://fpoimg.com/600x400?text=Image
  logoLink:
    href: https://example.com/story
    label: Story
    category: editorial
    role: primary
    intent: read
    interest: editorial
  logoAlt: Image description
  socialLinks:
    - name: Social
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
      icon: https://fpoimg.com/600x400?text=Image
    - name: Social
      url: https://example.com/story
      icon: https://fpoimg.com/600x400?text=Image
    - name: Field Notes
      url:
        href: https://example.com/story
        label: Story
        category: editorial
        role: primary
        intent: read
        interest: editorial
      icon: https://fpoimg.com/600x400?text=Image
  companyAddress: Write your text here.
  addressLink: https://example.com/story
  unsubscribeLink: "[unsubscribe]"
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `title` | Required | string | — |
| `preheader` | Optional | string | — |
| `userName` | Legacy | string | — |
| `sections` | Legacy | array | Items 0–unlimited. |
| `sections[]` | Compatibility | object | — |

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
