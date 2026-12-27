# popup-jobs-mail authoring guide

<!-- section-reference:start -->

## Section reference and examples

Each entry includes the fields for its input shape and at least three YAML examples. Copy one section entry into your existing `sections:` array. Copy frontmatter examples at the top level and nested payload examples at the indicated path.

Replace example copy, image URLs, and destinations with the issue’s material. Use approved logo artwork and check inventory references before a production build. The [canonical JSON Schema](newsletter.schema.json) defines validation, including conditions and shared definitions. Required fields inside an optional object apply when you supply that object.

- [`Job mail payload`](#job-mail-payload)
- [`Issue settings`](#issue-settings)
- [`Popup job section (html)`](#popup-job-section-html)
- [`Popup job section (list)`](#popup-job-section-list)

### Job mail payload

Configure job mail payload in the top-level fields shown below. The template supplies its position in the email.

**YAML location** `Frontmatter`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `jobPopupMail` | Required | object | The schema allows additional keys. Use only keys the template or builder supports. |
| `jobPopupMail.rendererKey` | Required | `"ableton"`, `"anthropic"`, `"appleish"`, `"atlassian"`, `"comfyui"`, `"ey"`, `"gartner"`, `"googledeepmindish"`, `"kohler"`, `"mcdonalds"`, `"netflix"`, `"openai"`, `"thenewyorkerish"`, `"x"` | — |
| `jobPopupMail.targetUrl` | Required | string | — |
| `jobPopupMail.company` | Required | string | — |
| `jobPopupMail.title` | Required | string | — |
| `jobPopupMail.metaLine` | Optional | string | — |
| `jobPopupMail.brand` | Required | object | — |
| `jobPopupMail.brand.kicker` | Optional | string | — |
| `jobPopupMail.brand.masthead` | Required | object | — |
| `jobPopupMail.brand.masthead.mode` | Required | `"image"`, `"text"` | — |
| `jobPopupMail.brand.masthead.imageUrl` | Optional | string | Format `uri`. |
| `jobPopupMail.brand.masthead.altText` | Optional | string | — |
| `jobPopupMail.brand.masthead.imageWidth` | Optional | integer | — |
| `jobPopupMail.brand.masthead.text` | Optional | string | — |
| `jobPopupMail.brand.masthead.backgroundColor` | Optional | string | — |
| `jobPopupMail.brand.masthead.textColor` | Optional | string | — |
| `jobPopupMail.brand.masthead.align` | Optional | `"left"`, `"center"`, `"right"` | — |
| `jobPopupMail.brand.masthead.fontFamily` | Optional | string | — |
| `jobPopupMail.brand.masthead.fontWeight` | Optional | string | — |
| `jobPopupMail.brand.masthead.fontSize` | Optional | string | — |
| `jobPopupMail.brand.masthead.padding` | Optional | string | — |
| `jobPopupMail.brand.masthead.letterSpacing` | Optional | string | — |
| `jobPopupMail.brand.masthead.textTransform` | Optional | `"none"`, `"uppercase"`, `"capitalize"` | — |
| `jobPopupMail.brand.theme` | Required | object | — |
| `jobPopupMail.brand.theme.pageBackgroundColor` | Optional | string | — |
| `jobPopupMail.brand.theme.surfaceColor` | Optional | string | — |
| `jobPopupMail.brand.theme.surfaceAltColor` | Optional | string | — |
| `jobPopupMail.brand.theme.borderColor` | Optional | string | — |
| `jobPopupMail.brand.theme.textColor` | Optional | string | — |
| `jobPopupMail.brand.theme.mutedColor` | Optional | string | — |
| `jobPopupMail.brand.theme.ctaPrimaryBackground` | Optional | string | — |
| `jobPopupMail.brand.theme.ctaPrimaryText` | Optional | string | — |
| `jobPopupMail.brand.theme.ctaPrimaryBorder` | Optional | string | — |
| `jobPopupMail.brand.theme.ctaSecondaryBackground` | Optional | string | — |
| `jobPopupMail.brand.theme.ctaSecondaryText` | Optional | string | — |
| `jobPopupMail.brand.theme.ctaSecondaryBorder` | Optional | string | — |
| `jobPopupMail.brand.theme.titleFontFamily` | Optional | string | — |
| `jobPopupMail.brand.theme.bodyFontFamily` | Optional | string | — |
| `jobPopupMail.brand.theme.metaFontFamily` | Optional | string | — |
| `jobPopupMail.brand.partnerMark` | Optional | object | — |
| `jobPopupMail.brand.partnerMark.src` | Required | string | Format `uri`. |
| `jobPopupMail.brand.partnerMark.alt` | Required | string | — |
| `jobPopupMail.brand.banner` | Optional | object | — |
| `jobPopupMail.brand.banner.imageUrl` | Required | string | Format `uri`. |
| `jobPopupMail.brand.banner.altText` | Optional | string | — |
| `jobPopupMail.brand.banner.backgroundColor` | Optional | string | — |
| `jobPopupMail.sections` | Required | array | — |
| `jobPopupMail.sections[]` | Array item | see alternatives / object | — |
| `jobPopupMail.sections[].kind` | Required | `"html"` / `"list"` | — |
| `jobPopupMail.sections[].title` | Required | string | — |
| `jobPopupMail.sections[].backgroundColor` | Optional | string | — |
| `jobPopupMail.sections[].html` | Required | string | — |
| `jobPopupMail.sections[].itemsHtml` | Required | array | — |
| `jobPopupMail.sections[].itemsHtml[]` | Array item | string | — |
| `jobPopupMail.explainerHtml` | Optional | string | — |
| `jobPopupMail.primaryAction` | Optional | object | — |
| `jobPopupMail.primaryAction.label` | Required | string | — |
| `jobPopupMail.primaryAction.url` | Required | string | Format `uri`. |
| `jobPopupMail.secondaryAction` | Optional | object | — |
| `jobPopupMail.secondaryAction.label` | Required | string | — |
| `jobPopupMail.secondaryAction.url` | Required | string | Format `uri`. |
| `jobPopupMail.footerCta` | Optional | object | — |
| `jobPopupMail.footerCta.eyebrow` | Optional | string | — |
| `jobPopupMail.footerCta.textHtml` | Optional | string | — |

**Example 1**

```yaml
jobPopupMail:
  company: Example Research
  title: Field Researcher
  targetUrl: https://example.com/jobs/field-researcher
  brand:
    theme: {}
    masthead:
      mode: image
      imageUrl: https://example.com/company-mark.png
  rendererKey: appleish
  sections:
    - kind: html
      title: About this role
      html: <p>Work with the field research team.</p>
    - kind: list
      title: Responsibilities
      itemsHtml:
        - Maintain the test bench.
        - Document field trials.
```

**Example 2**

```yaml
jobPopupMail:
  company: Example Research
  title: Field Researcher
  targetUrl: https://example.com/jobs/field-researcher
  brand:
    theme: {}
    masthead:
      mode: image
      imageUrl: https://example.com/company-mark.png
  rendererKey: atlassian
  sections:
    - kind: html
      title: About this role
      html: <p>Work with the field research team.</p>
    - kind: list
      title: Responsibilities
      itemsHtml:
        - Maintain the test bench.
        - Document field trials.
```

**Example 3**

```yaml
jobPopupMail:
  company: Example Research
  title: Field Researcher
  targetUrl: https://example.com/jobs/field-researcher
  brand:
    theme: {}
    masthead:
      mode: image
      imageUrl: https://example.com/company-mark.png
  rendererKey: comfyui
  sections:
    - kind: html
      title: About this role
      html: <p>Work with the field research team.</p>
    - kind: list
      title: Responsibilities
      itemsHtml:
        - Maintain the test bench.
        - Document field trials.
```

**Example 4 with background color, second action, typography**

```yaml
jobPopupMail:
  rendererKey: ableton
  targetUrl: https://nearfuturelaboratory.com
  company: Example Company
  title: Field Notes
  metaLine: Example Meta line
  brand:
    kicker: Careers
    masthead:
      altText: A drafting table beside an open studio window.
      imageWidth: 180
      text: Example Research
      backgroundColor: "#e6f1ff"
      textColor: "#e6f1ff"
      align: left
      fontFamily: Georgia, serif
      fontWeight: "700"
      fontSize: 20px
      padding: 24px 28px
      letterSpacing: 0.08em
      textTransform: none
    theme:
      pageBackgroundColor: "#e6f1ff"
      surfaceColor: "#e6f1ff"
      surfaceAltColor: "#e6f1ff"
      borderColor: "#e6f1ff"
      textColor: "#e6f1ff"
      mutedColor: "#e6f1ff"
      ctaPrimaryBackground: "#e6f1ff"
      ctaPrimaryText: "#e6f1ff"
      ctaPrimaryBorder: "#e6f1ff"
      ctaSecondaryBackground: "#e6f1ff"
      ctaSecondaryText: "#e6f1ff"
      ctaSecondaryBorder: "#e6f1ff"
      titleFontFamily: Georgia, serif
      bodyFontFamily: Georgia, serif
      metaFontFamily: Georgia, serif
    partnerMark:
      src: https://example.com/studio.jpg
      alt: A drafting table beside an open studio window.
    banner:
      imageUrl: https://example.com/studio.jpg
      altText: A drafting table beside an open studio window.
      backgroundColor: "#e6f1ff"
  sections:
    - {}
    - {}
    - backgroundColor: "#e6f1ff"
  explainerHtml: Read the notes from the first field trial.
  primaryAction:
    label: Read the field notes
    url: https://example.com/field-notes
  secondaryAction:
    label: Read the field notes
    url: https://example.com/field-notes
  footerCta:
    eyebrow: Field Notes
    textHtml: <p>Read the complete job description.</p>
```

**Example 5**

```yaml
jobPopupMail:
  rendererKey: Example Renderer key
  targetUrl: https://nearfuturelaboratory.com
  company: Example Company
  title: Field Notes
  brand: {}
  sections:
    - Example Sections
```

**Example 6**

```yaml
jobPopupMail:
  rendererKey: anthropic
  targetUrl: https://nearfuturelaboratory.com
  company: Example Company
  title: Field Notes
  brand: {}
  sections:
    - {}
    - {}
    - {}
```

**Example 7**

```yaml
jobPopupMail:
  rendererKey: ey
  targetUrl: https://nearfuturelaboratory.com
  company: Example Company
  title: Field Notes
  brand: {}
  sections:
    - {}
    - {}
    - {}
```

**Example 8**

```yaml
jobPopupMail:
  rendererKey: gartner
  targetUrl: https://nearfuturelaboratory.com
  company: Example Company
  title: Field Notes
  brand: {}
  sections:
    - {}
    - {}
    - {}
```

**Example 9**

```yaml
jobPopupMail:
  rendererKey: googledeepmindish
  targetUrl: https://nearfuturelaboratory.com
  company: Example Company
  title: Field Notes
  brand: {}
  sections:
    - {}
    - {}
    - {}
```

**Example 10**

```yaml
jobPopupMail:
  rendererKey: kohler
  targetUrl: https://nearfuturelaboratory.com
  company: Example Company
  title: Field Notes
  brand: {}
  sections:
    - {}
    - {}
    - {}
```

**Example 11**

```yaml
jobPopupMail:
  rendererKey: mcdonalds
  targetUrl: https://nearfuturelaboratory.com
  company: Example Company
  title: Field Notes
  brand: {}
  sections:
    - {}
    - {}
    - {}
```

**Example 12**

```yaml
jobPopupMail:
  rendererKey: netflix
  targetUrl: https://nearfuturelaboratory.com
  company: Example Company
  title: Field Notes
  brand: {}
  sections:
    - {}
    - {}
    - {}
```

**Example 13**

```yaml
jobPopupMail:
  rendererKey: openai
  targetUrl: https://nearfuturelaboratory.com
  company: Example Company
  title: Field Notes
  brand: {}
  sections:
    - {}
    - {}
    - {}
```

**Example 14**

```yaml
jobPopupMail:
  rendererKey: thenewyorkerish
  targetUrl: https://nearfuturelaboratory.com
  company: Example Company
  title: Field Notes
  brand: {}
  sections:
    - {}
    - {}
    - {}
```

**Example 15**

```yaml
jobPopupMail:
  rendererKey: x
  targetUrl: https://nearfuturelaboratory.com
  company: Example Company
  title: Field Notes
  brand: {}
  sections:
    - {}
    - {}
    - {}
```

**Example 16**

```yaml
jobPopupMail:
  rendererKey: ableton
  targetUrl: https://nearfuturelaboratory.com
  company: Example Company
  title: Field Notes
  brand:
    masthead:
      mode: text
  sections:
    - {}
    - {}
    - {}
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
preheader: Short preview text that appears in email clients
```

**Weekly review issue**

```yaml
title: Weekly Review
```

### Popup job section (html)

Use this block for paragraphs in the job posting.

**YAML location** `jobPopupMail.sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `kind` | Required | `"html"` | — |
| `title` | Required | string | — |
| `html` | Required | string | — |
| `backgroundColor` | Optional | string | — |

**Example 1**

```yaml
jobPopupMail:
  sections:
    - kind: html
      title: About this role
      html: <p>Work with the field research team.</p>
```

**Example 2**

```yaml
jobPopupMail:
  sections:
    - kind: html
      title: Field Notes
      html: <p>Work with the field research team.</p>
```

**Example 3 with background color**

```yaml
jobPopupMail:
  sections:
    - kind: html
      title: About this role
      html: <p>Work with the field research team.</p>
      backgroundColor: "#e6f1ff"
```

### Popup job section (list)

Use this block for responsibilities, benefits, or qualifications in a list.

**YAML location** `jobPopupMail.sections[]`.

| YAML path | Use | Value | Notes |
| --- | --- | --- | --- |
| `kind` | Required | `"list"` | — |
| `title` | Required | string | — |
| `itemsHtml` | Required | array | — |
| `itemsHtml[]` | Array item | string | — |
| `backgroundColor` | Optional | string | — |

**Example 1**

```yaml
jobPopupMail:
  sections:
    - kind: list
      title: Responsibilities
      itemsHtml:
        - Maintain the test bench.
        - Document field trials.
```

**Example 2**

```yaml
jobPopupMail:
  sections:
    - kind: list
      title: Field Notes
      itemsHtml:
        - Maintain the test bench.
        - Document field trials.
```

**Example 3 with background color**

```yaml
jobPopupMail:
  sections:
    - kind: list
      title: Responsibilities
      itemsHtml:
        - Maintain the test bench.
        - Document field trials.
      backgroundColor: "#e6f1ff"
```

<!-- section-reference:end -->
