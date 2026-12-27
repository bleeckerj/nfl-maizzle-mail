# wirecutter-v2

Deprecated legacy product-review baseline.

Use `templates/adjacency-product-review` for current Adjacency / nfl-editorial speculative product reviews. This template remains in the repository only as historical/reference material unless an operator explicitly asks to revive or update it.

Mobile ad typography is still defensively locked here so old tests or legacy renders do not inherit oversized editorial mobile copy styling.

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`Masthead`](#masthead)
- [`Featured article`](#featured-article)
- [`Article`](#article)
- [`Product showcase`](#product-showcase)
- [`Footer`](#footer)
- [`Issue settings`](#issue-settings)

### Masthead

Configure masthead in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `header` | Required | object | — |
| `header.logoImage` | Required | string | Length 1–unlimited. |
| `header.logoImageMobile` | Required | string | Length 1–unlimited. |
| `header.homepageLink` | Required | see alternatives / string / object | Length 1–unlimited. |
| `header.homepageLink.href` | Optional | string | Length 1–unlimited. |
| `header.homepageLink.url` | Optional | string | Length 1–unlimited. |
| `header.homepageLink.label` | Optional | string | Length 1–unlimited. |
| `header.homepageLink.category` | Optional | string | Length 1–unlimited. |
| `header.homepageLink.role` | Optional | string | Length 1–unlimited. |
| `header.homepageLink.interest` | Optional | string | Length 1–unlimited. |
| `header.homepageLink.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `header.homepageLink.interests[]` | Array item | string | Length 1–unlimited. |
| `header.homepageLink.intent` | Optional | string | Length 1–unlimited. |
| `date` | Optional | string | — |

**Example 1**

```yaml
header:
  logoImage: https://fpoimg.com/200x50?text=Logo%20image&bg_color=e6e6e6&text_color=4FAAAA
  logoImageMobile: https://fpoimg.com/200x50?text=Logo%20image%20mobile&bg_color=e6e6e6&text_color=4FAAAA
  homepageLink: https://nearfuturelaboratory.com
date: 2026-01-01
```

**Example 2**

```yaml
header:
  logoImage: https://fpoimg.com/200x50?text=Logo%20image&bg_color=e6e6e6&text_color=4FAAAA
  logoImageMobile: https://fpoimg.com/200x50?text=Logo%20image%20mobile&bg_color=e6e6e6&text_color=4FAAAA
  homepageLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest: Example Interest
    interests: Example Interests
    intent: Example Intent
date: 2026-01-01
```

**Example 3**

```yaml
header:
  logoImage: https://fpoimg.com/200x50?text=Logo%20image&bg_color=e6e6e6&text_color=4FAAAA
  logoImageMobile: https://fpoimg.com/200x50?text=Logo%20image%20mobile&bg_color=e6e6e6&text_color=4FAAAA
  homepageLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest: Example Interest
    interests:
      - Example Interests
    intent: Example Intent
date: 2026-01-01
```

### Featured article

Configure featured article in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `featuredArticle` | Required | object | — |
| `featuredArticle.headline` | Required | string | Length 1–unlimited. |
| `featuredArticle.heroImage` | Required | string | Length 1–unlimited. |
| `featuredArticle.heroImageAlt` | Required | string | — |
| `featuredArticle.photoCredit` | Optional | string | — |
| `featuredArticle.description` | Required | string | Length 1–unlimited. |
| `featuredArticle.ctaLink` | Required | see alternatives / string / object | Length 1–unlimited. |
| `featuredArticle.ctaLink.href` | Optional | string | Length 1–unlimited. |
| `featuredArticle.ctaLink.url` | Optional | string | Length 1–unlimited. |
| `featuredArticle.ctaLink.label` | Optional | string | Length 1–unlimited. |
| `featuredArticle.ctaLink.category` | Optional | string | Length 1–unlimited. |
| `featuredArticle.ctaLink.role` | Optional | string | Length 1–unlimited. |
| `featuredArticle.ctaLink.interest` | Optional | string | Length 1–unlimited. |
| `featuredArticle.ctaLink.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `featuredArticle.ctaLink.interests[]` | Array item | string | Length 1–unlimited. |
| `featuredArticle.ctaLink.intent` | Optional | string | Length 1–unlimited. |
| `featuredArticle.content` | Optional | object | — |
| `featuredArticle.content.id` | Optional | string | Length 1–unlimited. |
| `featuredArticle.content.label` | Optional | string | Length 1–unlimited. |
| `featuredArticle.content.category` | Optional | string | Length 1–unlimited. |
| `featuredArticle.content.tags` | Optional | array | — |
| `featuredArticle.content.tags[]` | Array item | string | Length 1–unlimited. |
| `featuredArticle.disclaimer` | Optional | string | — |

**Example 1**

```yaml
featuredArticle:
  headline: Field Notes
  heroImage: https://fpoimg.com/800x600?text=Hero%20image&bg_color=e6e6e6&text_color=4FAAAA
  heroImageAlt: Image description for accessibility
  description: <p>Example Description content.</p>
  ctaLink: https://nearfuturelaboratory.com
  photoCredit: Example Photo credit
  content:
    id: example-id
    label: Read the field notes
    category: Example Category
    tags:
      - Example Tags
  disclaimer: Example Disclaimer
```

**Example 2**

```yaml
featuredArticle:
  headline: Field Notes
  heroImage: https://fpoimg.com/800x600?text=Hero%20image&bg_color=e6e6e6&text_color=4FAAAA
  heroImageAlt: Image description for accessibility
  photoCredit: Example Photo credit
  description: <p>Example Description content.</p>
  ctaLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest: Example Interest
    interests: Example Interests
    intent: Example Intent
  content:
    id: example-id
    label: Read the field notes
    category: Example Category
    tags:
      - Example Tags
  disclaimer: Example Disclaimer
```

**Example 3**

```yaml
featuredArticle:
  headline: Field Notes
  heroImage: https://fpoimg.com/800x600?text=Hero%20image&bg_color=e6e6e6&text_color=4FAAAA
  heroImageAlt: Image description for accessibility
  photoCredit: Example Photo credit
  description: <p>Example Description content.</p>
  ctaLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest: Example Interest
    interests:
      - Example Interests
    intent: Example Intent
  content:
    id: example-id
    label: Read the field notes
    category: Example Category
    tags:
      - Example Tags
  disclaimer: Example Disclaimer
```

### Article

Configure article in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `article` | Required | object | — |
| `article.title` | Required | string | Length 1–unlimited. |
| `article.image` | Required | string | Length 1–unlimited. |
| `article.imageAlt` | Required | string | — |
| `article.photoCredit` | Optional | string | — |
| `article.content` | Required | string | Length 1–unlimited. |
| `article.link` | Required | see alternatives / string / object | Length 1–unlimited. |
| `article.link.href` | Optional | string | Length 1–unlimited. |
| `article.link.url` | Optional | string | Length 1–unlimited. |
| `article.link.label` | Optional | string | Length 1–unlimited. |
| `article.link.category` | Optional | string | Length 1–unlimited. |
| `article.link.role` | Optional | string | Length 1–unlimited. |
| `article.link.interest` | Optional | string | Length 1–unlimited. |
| `article.link.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `article.link.interests[]` | Array item | string | Length 1–unlimited. |
| `article.link.intent` | Optional | string | Length 1–unlimited. |
| `article.contentMetadata` | Optional | object | — |
| `article.contentMetadata.id` | Optional | string | Length 1–unlimited. |
| `article.contentMetadata.label` | Optional | string | Length 1–unlimited. |
| `article.contentMetadata.category` | Optional | string | Length 1–unlimited. |
| `article.contentMetadata.tags` | Optional | array | — |
| `article.contentMetadata.tags[]` | Array item | string | Length 1–unlimited. |

**Example 1**

```yaml
article:
  title: Field Notes
  image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
  imageAlt: Image description for accessibility
  content: <p>Example Content content.</p>
  link: https://nearfuturelaboratory.com
  photoCredit: Example Photo credit
  contentMetadata:
    id: example-id
    label: Read the field notes
    category: Example Category
    tags:
      - Example Tags
```

**Example 2 with tracked link**

```yaml
article:
  title: Field Notes
  image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
  imageAlt: Image description for accessibility
  photoCredit: Example Photo credit
  content: <p>Example Content content.</p>
  link:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest: Example Interest
    interests: Example Interests
    intent: Example Intent
  contentMetadata:
    id: example-id
    label: Read the field notes
    category: Example Category
    tags:
      - Example Tags
```

**Example 3 with tracked link**

```yaml
article:
  title: Field Notes
  image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
  imageAlt: Image description for accessibility
  photoCredit: Example Photo credit
  content: <p>Example Content content.</p>
  link:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest: Example Interest
    interests:
      - Example Interests
    intent: Example Intent
  contentMetadata:
    id: example-id
    label: Read the field notes
    category: Example Category
    tags:
      - Example Tags
```

### Product showcase

Configure product showcase in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `productShowcase` | Required | object | — |
| `productShowcase.sectionTitle` | Required | string | Length 1–unlimited. |
| `productShowcase.sectionLink` | Required | see alternatives / string / object | Length 1–unlimited. |
| `productShowcase.sectionLink.href` | Optional | string | Length 1–unlimited. |
| `productShowcase.sectionLink.url` | Optional | string | Length 1–unlimited. |
| `productShowcase.sectionLink.label` | Optional | string | Length 1–unlimited. |
| `productShowcase.sectionLink.category` | Optional | string | Length 1–unlimited. |
| `productShowcase.sectionLink.role` | Optional | string | Length 1–unlimited. |
| `productShowcase.sectionLink.interest` | Optional | string | Length 1–unlimited. |
| `productShowcase.sectionLink.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `productShowcase.sectionLink.interests[]` | Array item | string | Length 1–unlimited. |
| `productShowcase.sectionLink.intent` | Optional | string | Length 1–unlimited. |
| `productShowcase.items` | Required | array | Items 1–unlimited. |
| `productShowcase.items[]` | Array item | object | — |
| `productShowcase.items[].title` | Required | string | Length 1–unlimited. |
| `productShowcase.items[].image` | Required | string | Length 1–unlimited. |
| `productShowcase.items[].imageAlt` | Required | string | — |
| `productShowcase.items[].description` | Required | string | Length 1–unlimited. |
| `productShowcase.items[].link` | Required | see alternatives / string / object | Length 1–unlimited. |
| `productShowcase.items[].link.href` | Optional | string | Length 1–unlimited. |
| `productShowcase.items[].link.url` | Optional | string | Length 1–unlimited. |
| `productShowcase.items[].link.label` | Optional | string | Length 1–unlimited. |
| `productShowcase.items[].link.category` | Optional | string | Length 1–unlimited. |
| `productShowcase.items[].link.role` | Optional | string | Length 1–unlimited. |
| `productShowcase.items[].link.interest` | Optional | string | Length 1–unlimited. |
| `productShowcase.items[].link.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `productShowcase.items[].link.interests[]` | Array item | string | Length 1–unlimited. |
| `productShowcase.items[].link.intent` | Optional | string | Length 1–unlimited. |
| `productShowcase.items[].content` | Optional | object | — |
| `productShowcase.items[].content.id` | Optional | string | Length 1–unlimited. |
| `productShowcase.items[].content.label` | Optional | string | Length 1–unlimited. |
| `productShowcase.items[].content.category` | Optional | string | Length 1–unlimited. |
| `productShowcase.items[].content.tags` | Optional | array | — |
| `productShowcase.items[].content.tags[]` | Array item | string | Length 1–unlimited. |

**Example 1 with tracked link**

```yaml
productShowcase:
  sectionTitle: Example Section title
  sectionLink: https://nearfuturelaboratory.com
  items:
    - title: Field Notes
      image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
      imageAlt: Image description for accessibility
      description: <p>Example Description content.</p>
      link:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
      content:
        id: example-id
        label: Read the field notes
        category: Example Category
        tags:
          - Example Tags
```

**Example 2 with tracked link**

```yaml
productShowcase:
  sectionTitle: Example Section title
  sectionLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest: Example Interest
    interests: Example Interests
    intent: Example Intent
  items:
    - title: Field Notes
      image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
      imageAlt: Image description for accessibility
      description: <p>Example Description content.</p>
      link:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
      content:
        id: example-id
        label: Read the field notes
        category: Example Category
        tags:
          - Example Tags
```

**Example 3 with tracked link**

```yaml
productShowcase:
  sectionTitle: Example Section title
  sectionLink:
    href: https://nearfuturelaboratory.com
    url: https://nearfuturelaboratory.com
    label: Read the field notes
    category: Example Category
    role: Example Role
    interest: Example Interest
    interests:
      - Example Interests
    intent: Example Intent
  items:
    - title: Field Notes
      image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
      imageAlt: Image description for accessibility
      description: <p>Example Description content.</p>
      link:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests:
          - Example Interests
        intent: Example Intent
      content:
        id: example-id
        label: Read the field notes
        category: Example Category
        tags:
          - Example Tags
    - title: Field Notes
      image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
      imageAlt: Image description for accessibility
      description: <p>Example Description content.</p>
      link:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
      content:
        id: example-id
        label: Read the field notes
        category: Example Category
        tags:
          - Example Tags
    - title: Field Notes
      image: https://fpoimg.com/800x600?text=Image&bg_color=e6e6e6&text_color=4FAAAA
      imageAlt: Image description for accessibility
      description: <p>Example Description content.</p>
      link: https://nearfuturelaboratory.com
      content:
        id: example-id
        label: Read the field notes
        category: Example Category
        tags:
          - Example Tags
```

### Footer

Configure footer in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `footer` | Required | object | — |
| `footer.companyLogo` | Required | string | Length 1–unlimited. |
| `footer.unsubscribeText` | Required | string | Length 1–unlimited. |
| `footer.companyAddress` | Required | string | Length 1–unlimited. |
| `footer.legalLinks` | Required | array | — |
| `footer.legalLinks[]` | Array item | object | — |
| `footer.legalLinks[].text` | Required | string | Length 1–unlimited. |
| `footer.legalLinks[].url` | Required | see alternatives / string / object | Length 1–unlimited. |
| `footer.legalLinks[].url.href` | Optional | string | Length 1–unlimited. |
| `footer.legalLinks[].url.url` | Optional | string | Length 1–unlimited. |
| `footer.legalLinks[].url.label` | Optional | string | Length 1–unlimited. |
| `footer.legalLinks[].url.category` | Optional | string | Length 1–unlimited. |
| `footer.legalLinks[].url.role` | Optional | string | Length 1–unlimited. |
| `footer.legalLinks[].url.interest` | Optional | string | Length 1–unlimited. |
| `footer.legalLinks[].url.interests` | Optional | see alternatives / string / array | Length 1–unlimited. |
| `footer.legalLinks[].url.interests[]` | Array item | string | Length 1–unlimited. |
| `footer.legalLinks[].url.intent` | Optional | string | Length 1–unlimited. |

**Example 1**

```yaml
footer:
  companyLogo: Field Notes
  unsubscribeText: Example Unsubscribe text
  companyAddress: Example Company address
  legalLinks:
    - text: Example Text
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
footer:
  companyLogo: https://fpoimg.com/200x50?text=Company%20logo&bg_color=e6e6e6&text_color=4FAAAA
  unsubscribeText: Example Unsubscribe text
  companyAddress: Example Company address
  legalLinks:
    - text: Example Text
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
footer:
  companyLogo: https://fpoimg.com/200x50?text=Company%20logo&bg_color=e6e6e6&text_color=4FAAAA
  unsubscribeText: Example Unsubscribe text
  companyAddress: Example Company address
  legalLinks:
    - text: Example Text
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests:
          - Example Interests
        intent: Example Intent
    - text: Example Text
      url:
        href: https://nearfuturelaboratory.com
        url: https://nearfuturelaboratory.com
        label: Read the field notes
        category: Example Category
        role: Example Role
        interest: Example Interest
        interests: Example Interests
        intent: Example Intent
    - text: Example Text
      url: https://nearfuturelaboratory.com
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `title` | Required | string | Length 1–unlimited. |
| `preheader` | Optional | string | — |
| `markdownContent` | Optional | string | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
title: Field Notes
```

**Dispatch issue**

```yaml
title: Dispatch
preheader: Short preview text that appears in email clients
markdownContent: Example Markdown content
```

**Weekly review issue**

```yaml
title: Weekly Review
```

<!-- section-reference:end -->
