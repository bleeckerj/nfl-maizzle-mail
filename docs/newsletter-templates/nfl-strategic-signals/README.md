---
checks:
  - "Google brings Gemini 3 to Search on launch day"
  - "ChatGPT expands group chats"
  - "Unsubscribe"
selectors:
  - "[data-ad-card]"
  - "[data-content-slot='email_footer']"
---
# NFL Strategic Signals

A field bulletin for a sequence of reported changes, each with an interpretation and a source. Template ID `nfl-strategic-signals`.

## Features

- Each signal has a linked source, an account of what changed, and a paragraph on why it matters. Optional fields carry bullets, a category, a date, and a caveat.
- The issue header carries a number and coverage dates. Community and unsubscribe sections close the issue.
- The same source produces HTML and plain text in the same order. Draft sharing depends on the availability of a published issue URL.

## Example

*Strategic Signals No. 1* covers a Cloudflare outage, Gemini 3 in Search, and ChatGPT group chats. The Editorial ad sits between the second and third signals. [Read the plain-text edition](example.txt).

[Open the rendered email](example.html) · [Sample source][sample]

[Authoring guide](../../../templates/nfl-strategic-signals/AUTHORING.md) · [Focused tests](../../../tests/newsletter-core/strategic-signals.test.mjs)

[sample]: ../../../templates/nfl-strategic-signals/signals-w47-y25.md
