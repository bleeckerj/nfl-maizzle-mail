# new-yorker-sample authoring guide

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`masthead`](#masthead)
- [`section_header`](#section_header)
- [`editorial_intro`](#editorial_intro)
- [`article_card_pair`](#article_card_pair)
- [`archive_cta_banner`](#archive_cta_banner)
- [`classifieds`](#classifieds)
- [`colophon`](#colophon)
- [`Issue settings`](#issue-settings)

### `masthead`

Place the publication masthead at the start of the issue. Use approved artwork and its descriptive alt text.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"masthead"` | — |
| `eyebrow_text` | Optional | string | Small italic text displayed above the logo, often a promotional line |
| `logo_href` | Optional | string | URL the logo links to |
| `logo_src` | Optional | string | Logo image source URL |
| `logo_alt` | Optional | string | Logo image alt text |
| `logo_width` | Optional | string | Logo image width |
| `logo_height` | Optional | string | Logo image height |

**Example 1**

```yaml
sections:
  - type: masthead
    eyebrow_text: Small italic text displayed above the logo, often a promotional line
```

**Example 2**

```yaml
sections:
  - type: masthead
    eyebrow_text: Small italic text displayed above the logo, often a promotional line
    logo_href: https://nearfuturelaboratory.com
    logo_src: https://fpoimg.com/200x50?text=Logo%20src&bg_color=e6e6e6&text_color=4FAAAA
    logo_alt: Image description for accessibility
    logo_width: "200"
    logo_height: "50"
```

**Example 3**

```yaml
sections:
  - type: masthead
```

### `section_header`

Place a named grouping and its optional explanatory line ahead of the group’s articles.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"section_header"` | — |
| `section_title` | Optional | string | Large red linked title text |
| `section_title_href` | Optional | string | URL for the section title link |
| `section_dek` | Optional | string | Subtitle/dek linked text below the title |
| `section_dek_href` | Optional | string | URL for the dek link |

**Example 1**

```yaml
sections:
  - type: section_header
    section_title: Large red linked title text
```

**Example 2**

```yaml
sections:
  - type: section_header
    section_title: Large red linked title text
    section_title_href: https://nearfuturelaboratory.com
    section_dek: Subtitle/dek linked text below the title
    section_dek_href: https://nearfuturelaboratory.com
```

**Example 3**

```yaml
sections:
  - type: section_header
```

### `editorial_intro`

Use this opening copy before the main cards. Supply the editorial HTML in the one body field.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"editorial_intro"` | — |
| `body_html` | Optional | string | Full body HTML including inline links and emphasis tags (HTML allowed) |

**Example 1**

```yaml
sections:
  - type: editorial_intro
    body_html: <p>Example Body content.</p>
```

**Example 2**

```yaml
sections:
  - type: editorial_intro
    body_html: <p>Read the notes from the first field trial.</p>
```

**Example 3**

```yaml
sections:
  - type: editorial_intro
```

### `article_card_pair`

Place two cards side by side on wide screens. Keep each image, headline, byline, and CTA on its own side.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"article_card_pair"` | — |
| `left_section_label` | Optional | string | Red all-caps section/rubric label for left card |
| `left_image_href` | Optional | string | Link URL wrapping the left card image |
| `left_image_src` | Optional | string | Left card image source URL |
| `left_image_alt` | Optional | string | Left card image alt text |
| `left_issue_date` | Optional | string | Issue date text for left card |
| `left_title` | Optional | string | Left card article title text |
| `left_title_href` | Optional | string | Left card article title link URL |
| `left_dek` | Optional | string | Left card article dek/description text |
| `left_byline` | Optional | string | Left card byline (e.g. 'By Author Name') |
| `left_cta_href` | Optional | string | Left card CTA button link URL |
| `left_cta_label` | Optional | string | Left card CTA button label text |
| `right_section_label` | Optional | string | Red all-caps section/rubric label for right card |
| `right_image_href` | Optional | string | Link URL wrapping the right card image |
| `right_image_src` | Optional | string | Right card image source URL |
| `right_image_alt` | Optional | string | Right card image alt text |
| `right_issue_date` | Optional | string | Issue date text for right card |
| `right_title` | Optional | string | Right card article title text |
| `right_title_href` | Optional | string | Right card article title link URL |
| `right_dek` | Optional | string | Right card article dek/description text |
| `right_byline` | Optional | string | Right card byline (e.g. 'By Author Name') |
| `right_cta_href` | Optional | string | Right card CTA button link URL |
| `right_cta_label` | Optional | string | Right card CTA button label text |

**Example 1**

```yaml
sections:
  - type: article_card_pair
    left_section_label: Red all-caps section/rubric label for left card
```

**Example 2**

```yaml
sections:
  - type: article_card_pair
    left_section_label: Red all-caps section/rubric label for left card
    left_image_href: https://nearfuturelaboratory.com
    left_image_src: https://fpoimg.com/800x600?text=Left%20image%20src&bg_color=e6e6e6&text_color=4FAAAA
    left_image_alt: Image description for accessibility
    left_issue_date: 2026-01-01
    left_title: Left card article title text
    left_title_href: https://nearfuturelaboratory.com
    left_dek: Left card article dek/description text
    left_byline: Left card byline (e.g. 'By Author Name')
    left_cta_href: https://nearfuturelaboratory.com
    left_cta_label: Read more
    right_section_label: Red all-caps section/rubric label for right card
    right_image_href: https://nearfuturelaboratory.com
    right_image_src: https://fpoimg.com/800x600?text=Right%20image%20src&bg_color=e6e6e6&text_color=4FAAAA
    right_image_alt: Image description for accessibility
    right_issue_date: 2026-01-01
    right_title: Right card article title text
    right_title_href: https://nearfuturelaboratory.com
    right_dek: Right card article dek/description text
    right_byline: Right card byline (e.g. 'By Author Name')
    right_cta_href: https://nearfuturelaboratory.com
    right_cta_label: Read more
```

**Example 3**

```yaml
sections:
  - type: article_card_pair
```

### `archive_cta_banner`

Offer an archive link after the editorial cards. Give the button a label that identifies its destination.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"archive_cta_banner"` | — |
| `prompt_text` | Optional | string | Centered prose prompt above the button |
| `cta_href` | Optional | string | CTA button link URL |
| `cta_label` | Optional | string | CTA button label text |

**Example 1**

```yaml
sections:
  - type: archive_cta_banner
    prompt_text: Centered prose prompt above the button
```

**Example 2**

```yaml
sections:
  - type: archive_cta_banner
    prompt_text: Centered prose prompt above the button
    cta_href: https://nearfuturelaboratory.com
    cta_label: Read more
```

**Example 3**

```yaml
sections:
  - type: archive_cta_banner
```

### `classifieds`

Group classified listings under a heading, with a booking action where supported. Give every listing its own link.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"classifieds"` | — |
| `title` | Optional | string | — |
| `description` | Optional | string | — |
| `containerStyles` | Optional | object | — |
| `containerStyles.*` | Map value | string or number or boolean or null | — |
| `contentStyles` | Optional | object | — |
| `contentStyles.*` | Map value | string or number or boolean or null | — |
| `items` | Optional | array | — |
| `items[]` | Array item | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `items[].title` | Optional | string or null | — |
| `items[].content` | Optional | string or null | — |
| `items[].link` | Optional | see alternatives / string or null / object | — |
| `items[].link.href` | Required | string | — |
| `items[].link.label` | Optional | string | — |
| `items[].link.category` | Optional | string | — |
| `items[].link.intent` | Optional | string | — |
| `items[].link.role` | Optional | string | — |
| `items[].link.interest` | Optional | string | — |
| `items[].link.interests` | Optional | array | — |
| `items[].link.interests[]` | Array item | string | — |
| `items[].linkText` | Optional | string or null | — |

**Example 1 with tracked link**

```yaml
sections:
  - type: classifieds
    title: Field Notes
    description: <p>Example Description content.</p>
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        content: <p>Example Content content.</p>
        linkText: Read more →
    containerStyles: {}
    contentStyles: {}
```

**Example 2 with tracked link**

```yaml
sections:
  - type: classifieds
    title: Field Notes
    description: <p>Example Description content.</p>
    containerStyles:
      color: "#17365d"
    contentStyles:
      color: "#17365d"
    items:
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        content: <p>Example Content content.</p>
        linkText: Read more →
      - title: null
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        content: <p>Example Content content.</p>
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        content: null
        linkText: Read more →
      - title: Field Notes
        link: https://nearfuturelaboratory.com
        content: <p>Example Content content.</p>
        linkText: Read more →
      - title: Field Notes
        link:
          href: https://nearfuturelaboratory.com
          label: Read more
          category: editorial
          intent: read
          role: primary
          interest: design
          interests:
            - design
        content: <p>Example Content content.</p>
        linkText: null
```

**Example 3**

```yaml
sections:
  - type: classifieds
```

### `colophon`

Place publication, account, and legal links at the end of the newsletter. Keep the existing unsubscribe destination.

**YAML location** `sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `type` | Required | `"colophon"` | — |
| `view_in_browser_href` | Optional | string | View in browser link URL |
| `view_in_browser_label` | Optional | string | View in browser link text |
| `publication_name` | Optional | string | Name of the publication (italicised in source) |
| `customer_care_href` | Optional | string | Customer Care link URL |
| `privacy_policy_href` | Optional | string | Privacy Policy link URL |
| `unsubscribe_href` | Optional | string | Unsubscribe link URL |
| `sender_address` | Optional | string | Physical mailing address of the sender |
| `copyright_line` | Optional | string | Copyright notice text |

**Example 1**

```yaml
sections:
  - type: colophon
    view_in_browser_href: https://nearfuturelaboratory.com
```

**Example 2**

```yaml
sections:
  - type: colophon
    view_in_browser_href: https://nearfuturelaboratory.com
    view_in_browser_label: View in browser link text
    publication_name: Name of the publication (italicised in source)
    customer_care_href: https://nearfuturelaboratory.com
    privacy_policy_href: https://nearfuturelaboratory.com
    unsubscribe_href: "[unsubscribe]"
    sender_address: Physical mailing address of the sender
    copyright_line: Copyright notice text
```

**Example 3**

```yaml
sections:
  - type: colophon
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
