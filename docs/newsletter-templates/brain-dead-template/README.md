---
checks:
  - "The Four Design Fiction Books"
  - "Shop the four-book set"
  - "Inside the set"
selectors:
  - "a[href*='shop.nearfuturelaboratory.com'] img"
---
# Brain Dead

A shop or editorial campaign with a large opening image, monospaced type, and a direct purchase action. Template ID `brain-dead-template`.

## Features

- A linked hero can carry a headline, body copy, image, and button. Items can span the column or pair copy with an image.
- Optional sections include a closing offer, inline calls to action, catalog ads, Short Takes, and calendar events.
- The campaign footer supports an unsubscribe link and a configurable logo. A separate hero test currently fails its black-text container assertion.

## Example

*The Four Design Fiction Books* shows the book covers above “Shop the four-book set.” A full-width “Inside the set” section follows.

[Open the rendered email](example.html) · [Sample source][sample]

[Authoring guide](../../../docs/brain-dead-template-author-reference.md) · [Focused tests](../../../tests/newsletter-core/brain-dead-footer-logo.test.mjs)

[sample]: ../../../../nfl-backoffice/email-campaigns/four-books-campaign-email.md
