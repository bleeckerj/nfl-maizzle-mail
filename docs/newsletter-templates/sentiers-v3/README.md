---
checks:
  - "Hail the maintainers"
  - "Miscellany"
  - "Tokyo as Slowdown City"
selectors:
  - "a[href*='aeon.co/essays/']"
---
# Sentiers v3

A link-letter prototype built from a numbered header, article commentary, and a short list of additional reading. Template ID `sentiers-v3`.

## Features

- Article sections accept a linked headline, commentary, and an optional quotation.
- Link-list sections have their own heading. Items carry a linked title and optional description.
- This excerpt builds from Markdown. The older gallery JSON still fails during CSS inlining.

At a 390-pixel browser setting, the vertical scrollbar left 375 pixels for content. The email’s outer table measured 380 pixels, allowing five pixels of horizontal scrolling.

## Example

The No. 123 excerpt leads with “Hail the maintainers.” Its Miscellany list links to “Agnotology and Epistemological Fragmentation” and “Tokyo as Slowdown City.”

[Open the rendered email](example.html) · [Sample source][sample]

[Template schema](../../../templates/sentiers-v3/newsletter.schema.json) · [HTML renderer](../../../templates/sentiers-v3/newsletter.html)

[sample]: ../../../templates/sentiers-v3/catalog-example.md
