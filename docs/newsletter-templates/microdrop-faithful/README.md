---
checks:
  - "Tensor Dosimeter"
  - "816 gNIT"
  - "124 μIEM"
  - "18 μIEM"
selectors:
  - "[data-section='infra-product'] img"
  - "[data-section='infra-exposure']"
---
# Faithful Microdrop

An email edition of a Microdrop product or culture page. The source controls section order and the hosted artwork. Template ID `microdrop-faithful`.

## Features

- Product sections support multiple views, configuration values, measured readings, compatibility, and legal details.
- Culture sections support a menu, methods, a gallery, a shop, and location information.
- The assembler prepares editable Markdown from an Editorial source packet.

## Example

The *Tensor Dosimeter* excerpt puts the front and reverse views above its configuration and exposure readings. The example displays a current reading of 124 μIEM and a session peak of 18 μIEM.

[Open the rendered email](example.html) · [Sample source][sample]

[Authoring guide](../../../templates/microdrop-faithful/README.md) · [Focused tests](../../../tests/microdrop-faithful/assembly.test.mjs)

[sample]: ../../../templates/microdrop-faithful/catalog-example.md
