---
checks:
  - "Product Designer, Instruments"
  - "Your work"
  - "Open popup version"
selectors:
  - "a[href='https://example.com/careers']"
---
# Popup Jobs Mail

A compact job announcement adapted from a careers popup. A renderer key selects the employer’s layout. Template ID `popup-jobs-mail`.

## Features

- A masthead, job title, and metadata line precede the authored sections.
- Brand settings control type, colors, borders, and the primary button. Each renderer has its own HTML partial.
- The catalog example covers one renderer. Its target is the fixture’s example careers URL.

## Example

Northline’s *Product Designer, Instruments* uses the `appleish` renderer. The email displays the location and employment type, followed by “The role,” “Your work,” and a link to the popup.

[Open the rendered email](example.html) · [Sample source][sample]

[Template schema](../../../templates/popup-jobs-mail/newsletter.schema.json) · [Focused tests](../../../tests/newsletter-core/build-external-input.test.mjs)

[sample]: ../../../gallery/samples/popup-jobs-mail.json
