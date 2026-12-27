# the-atlantic authoring guide

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`masthead_logo`](#masthead_logo)
- [`issue_date`](#issue_date)
- [`author_byline`](#author_byline)
- [`intro_paragraph`](#intro_paragraph)
- [`feature_story`](#feature_story)
- [`image_with_intro`](#image_with_intro)
- [`popular_link_list`](#popular_link_list)
- [`subscription_promo`](#subscription_promo)
- [`footer`](#footer)
- [`Issue settings`](#issue-settings)

### `masthead_logo`

Place the publication’s official logo at the beginning of the issue. Use the approved artwork URL.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"masthead_logo"` | — |
| `logo_src` | Optional | string | Masthead image URL |
| `logo_alt` | Optional | string | Masthead image alt text |

**Example 1**

```yaml
sections:
  - type: masthead_logo
    logo_src: https://fpoimg.com/200x50?text=Logo%20src&bg_color=e6e6e6&text_color=4FAAAA
```

**Example 2**

```yaml
sections:
  - type: masthead_logo
    logo_src: https://fpoimg.com/200x50?text=Logo%20src&bg_color=e6e6e6&text_color=4FAAAA
    logo_alt: Image description for accessibility
```

**Example 3**

```yaml
sections:
  - type: masthead_logo
```

### `issue_date`

Place the issue date below the publication masthead. Use the display date intended for this edition.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"issue_date"` | — |
| `date` | Optional | string | Issue date text |

**Example 1**

```yaml
sections:
  - type: issue_date
    date: 2026-01-01
```

**Example 2**

```yaml
sections:
  - type: issue_date
    date: 2026-06-12
```

**Example 3**

```yaml
sections:
  - type: issue_date
```

### `author_byline`

Show the author name, headshot, biography, and optional author link near the top of the issue.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"author_byline"` | — |
| `author_url` | Optional | string | Author profile URL |
| `author_name` | Optional | string | Author display name |
| `headshot_src` | Optional | string | Author headshot URL |
| `headshot_alt` | Optional | string | Author headshot alt text |
| `author_bio` | Optional | string | Author role/bio |

**Example 1**

```yaml
sections:
  - type: author_byline
    author_url: https://nearfuturelaboratory.com
```

**Example 2**

```yaml
sections:
  - type: author_byline
    author_url: https://nearfuturelaboratory.com
    author_name: Author display name
    headshot_src: https://fpoimg.com/800x600?text=Headshot%20src&bg_color=e6e6e6&text_color=4FAAAA
    headshot_alt: Image description for accessibility
    author_bio: Author role/bio
```

**Example 3**

```yaml
sections:
  - type: author_byline
```

### `intro_paragraph`

Open the issue with a block of introductory copy. Use the HTML field for the paragraphs.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"intro_paragraph"` | — |
| `body_html` | Optional | string | Intro paragraph HTML content (HTML allowed) |

**Example 1**

```yaml
sections:
  - type: intro_paragraph
    body_html: <p>Example Body content.</p>
```

**Example 2**

```yaml
sections:
  - type: intro_paragraph
    body_html: <p>Read the notes from the first field trial.</p>
```

**Example 3**

```yaml
sections:
  - type: intro_paragraph
```

### `feature_story`

Place the long feature with its heading, image markup, and body markup. Keep markup in the named HTML fields.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"feature_story"` | — |
| `heading_html` | Optional | string | Section heading (may include <em>) (HTML allowed) |
| `image_block_html` | Optional | string | Optional hero image block with attribution; empty string if no image (HTML allowed) |
| `body_html` | Optional | string | Body HTML: paragraphs, blockquotes, links (HTML allowed) |

**Example 1**

```yaml
sections:
  - type: feature_story
    heading_html: <p>Example Heading content.</p>
```

**Example 2**

```yaml
sections:
  - type: feature_story
    heading_html: <p>Example Heading content.</p>
    image_block_html: <p>Example Image block content.</p>
    body_html: <p>Example Body content.</p>
```

**Example 3**

```yaml
sections:
  - type: feature_story
```

### `image_with_intro`

Combine a lead image and its attribution with the introductory copy for the story that follows.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"image_with_intro"` | — |
| `image_src` | Optional | string | Hero image URL |
| `image_alt` | Optional | string | Hero image alt text |
| `image_attribution` | Optional | string | Image attribution caption |
| `body_html` | Optional | string | Body paragraphs HTML (HTML allowed) |

**Example 1**

```yaml
sections:
  - type: image_with_intro
    image_src: https://fpoimg.com/800x600?text=Image%20src&bg_color=e6e6e6&text_color=4FAAAA
```

**Example 2**

```yaml
sections:
  - type: image_with_intro
    image_src: https://fpoimg.com/800x600?text=Image%20src&bg_color=e6e6e6&text_color=4FAAAA
    image_alt: Image description for accessibility
    image_attribution: Image attribution caption
    body_html: <p>Example Body content.</p>
```

**Example 3**

```yaml
sections:
  - type: image_with_intro
```

### `popular_link_list`

Place a list of popular stories after the main feature. Use linked list markup in the list field.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"popular_link_list"` | — |
| `heading_html` | Optional | string | Section heading HTML (HTML allowed) |
| `items_html` | Optional | string | Concatenated <li> entries with anchors (HTML allowed) |

**Example 1**

```yaml
sections:
  - type: popular_link_list
    heading_html: <p>Example Heading content.</p>
```

**Example 2**

```yaml
sections:
  - type: popular_link_list
    heading_html: <p>Example Heading content.</p>
    items_html: <p>Example Items content.</p>
```

**Example 3**

```yaml
sections:
  - type: popular_link_list
```

### `subscription_promo`

Place a subscription house promotion after the editorial content. Include the visible action label and destination.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"subscription_promo"` | — |
| `title` | Optional | string | Promo headline |
| `image_src` | Optional | string | Promo hero image URL |
| `image_alt` | Optional | string | Promo hero image alt |
| `cta_href` | Optional | string | CTA link URL |
| `cta_label` | Optional | string | CTA button label |
| `dek` | Optional | string | Supporting paragraph |

**Example 1**

```yaml
sections:
  - type: subscription_promo
    title: Field Notes
```

**Example 2**

```yaml
sections:
  - type: subscription_promo
    title: Field Notes
    image_src: https://fpoimg.com/800x600?text=Image%20src&bg_color=e6e6e6&text_color=4FAAAA
    image_alt: Image description for accessibility
    cta_href: https://nearfuturelaboratory.com
    cta_label: Read more
    dek: Supporting paragraph
```

**Example 3**

```yaml
sections:
  - type: subscription_promo
```

### `footer`

Close the issue with its publication and service information. Use the existing approved service links.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"footer"` | — |
| `wordmark_src` | Optional | string | Atlantic wordmark image URL |
| `newsletter_name` | Optional | string | Newsletter name title |
| `info_html` | Optional | string | Info paragraph with see-all newsletters link (HTML allowed) |
| `subscribe_html` | Optional | string | Subscribe + app links paragraph (HTML allowed) |
| `social_html` | Optional | string | Social icons block HTML (HTML allowed) |

**Example 1**

```yaml
sections:
  - type: footer
    wordmark_src: https://fpoimg.com/800x600?text=Wordmark%20src&bg_color=e6e6e6&text_color=4FAAAA
```

**Example 2**

```yaml
sections:
  - type: footer
    wordmark_src: https://fpoimg.com/800x600?text=Wordmark%20src&bg_color=e6e6e6&text_color=4FAAAA
    newsletter_name: Newsletter name title
    info_html: <p>Example Info content.</p>
    subscribe_html: <p>Example Subscribe content.</p>
    social_html: <p>Example Social content.</p>
```

**Example 3**

```yaml
sections:
  - type: footer
```

### Issue settings

Set these issue-wide values at the top level of the frontmatter. Keep the `template` name and ordered `sections` at the same indentation.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `title` | Optional | string | — |

These examples show the slot alongside issue settings. When editing an existing issue, copy the entry at its stated YAML location.

**Field notes issue**

```yaml
title: Field Notes
```

**Dispatch issue**

```yaml
title: Dispatch
```

**Weekly review issue**

```yaml
title: Weekly Review
```

<!-- section-reference:end -->
