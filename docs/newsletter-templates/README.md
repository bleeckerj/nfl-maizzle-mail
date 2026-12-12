# Verified newsletter templates

Choose a format by the issue you want to make. Each template page describes its features and links to the editable source. The example column opens the complete rendered email.

## Editorial newsletters and campaigns

| Template | Features | Rendered example |
| --- | --- | --- |
| [Dense Discovery](dense-discovery/README.md) | Editor’s introduction, dispatches, books, links, sponsors, and classifieds | [Observations · W50/Y26](dense-discovery/example.html) |
| [Near Future Lab Daily Headlines](near-future-lab-daily-headlines/README.md) | Newspaper masthead, grouped articles, inline images and ads, and Short Takes | [Tomorrow’s News Today · W45/Y26](near-future-lab-daily-headlines/example.html) |
| [NFL Strategic Signals](nfl-strategic-signals/README.md) | Numbered bulletin with source links, interpretation, and a matching text edition | [Strategic Signals No. 1](nfl-strategic-signals/example.html) |
| [Brain Dead](brain-dead-template/README.md) | Shop campaign with a linked hero, full-width or paired items, and offers | [The Four Design Fiction Books](brain-dead-template/example.html) |
| [Adjacency Product Review](adjacency-product-review/README.md) | Lead verdict, picks, pros and cons, and merchant prices | [The Best Household Inference Appliances](adjacency-product-review/example.html) |
| [Faithful Microdrop](microdrop-faithful/README.md) | Product views, configuration, and readings, or culture features, menus, and galleries | [Tensor Dosimeter](microdrop-faithful/example.html) |

## Job announcements and recruiting campaigns

| Template | Features | Rendered example |
| --- | --- | --- |
| [Adjacency Recruiting](adjacency-recruiting/README.md) | Recruiter’s letter, role facts, qualifications, and follow-up | [FDAA · Platform Counter-Inference Analyst](adjacency-recruiting/example.html) |
| [Google DeepMind Special Projects](gdm-special-projects/README.md) | Employer-specific appointment letter and referral panel, currently a prototype | [Expeditionary Engineering](gdm-special-projects/example.html) |
| [Popup Jobs Mail](popup-jobs-mail/README.md) | Brand-specific layout, job details, and a link to the careers popup | [Northline · Product Designer, Instruments](popup-jobs-mail/example.html) |

## Archive and legacy layouts

| Template | Features | Rendered example |
| --- | --- | --- |
| [New Yorker article pairs](new-yorker-sample/README.md) | Two illustrated stories per row with separate bylines and reading links | [Art, invention, and the OMATA One](new-yorker-sample/example.html) |
| [The Atlantic daily letter](the-atlantic/README.md) | Masthead, byline, feature stories, and reading list | [The OMATA One](the-atlantic/example.html) |
| [Sentiers v3](sentiers-v3/README.md) | Numbered header, linked articles with commentary, and miscellany | [Sentiers No. 123](sentiers-v3/example.html) |
| [Wirecutter v2](wirecutter-v2/README.md) | Retired review layout with a lead article, secondary story, and product showcase | [Instruments and books](wirecutter-v2/example.html) |

## What was verified

On December 12, 2026, each listed source passed the canonical template schema and produced a local HTML preview. Each example has checks for distinctive body text and HTML elements, such as a linked hero image, an article pair, a merchant price, or a sharing action. The catalog also checks for visible missing values and uncompiled template elements. Preview builds can report remote image or link warnings. Inbox delivery, email-client rendering, and publication are separate checks.

All 13 emails opened at 1024 and 390 pixels in the Codex in-app browser. All 73 image elements loaded at both widths. Sentiers v3 had five pixels of horizontal overflow at the narrow width. The catalog index and 13 feature pages passed all 28 page-and-width alignment checks.

The tracking manifests flagged repeated destinations with different metadata. The Patreon link accounts for four warnings in Dense Discovery and two in Daily Headlines. The contact link accounts for one in Adjacency Product Review.

The builder rejected eight installed newsletter directories because they lack a canonical `newsletter.schema.json`. They are `atlantic-complete`, `coda-email`, `new-yorker`, `nfl-mid-week`, `palm-report-v2`, `sentiers-claude-test`, `sentiers-factory-test`, and `wirecutter`.

`standard-correspondence` builds personal letters through its [correspondence workflow](../AUTHORING-CORRESPONDENCE-EMAIL.md). `palm-report` holds an original email and `shared` holds a reusable component. The [development gallery](../../gallery/README.md) covers the full inventory.

Seven checks failed in the broader repository tests. One checks Brain Dead hero text color. Three job-contract tests reference a missing Atlassian fixture, and another expects a different schema diagnostic. Two starter-generation checks stop at the missing `standard-correspondence.adId` example.

## Rebuild the examples

Rebuild the full catalog from the Maizzle repository.

```sh
npm run catalog:build
```

Open `docs/newsletter-templates/index.html` locally, or follow the example links above. On a fresh checkout, run the command first. HTML pages, sample HTML, and read-only source copies are generated locally. Markdown is the editable catalog.

To rebuild one entry, pass its template ID, for example `npm run catalog:build -- dense-discovery`. Keep the sibling `nfl-backoffice` and `nfl-editorial` checkouts available for authored issues, recruiting sources, shared components, ads, and Short Takes. Each build writes its log and manifests under `build_template_gallery/verified-newsletters/<template-name>/`.

From the HTTP preview, [run the catalog layout check](layout-check.html) to measure the page and table edges at 1024 and 390 pixels, including focused links.

To add an entry, give it a folder named for its canonical template. Follow an existing page’s `[sample]` source reference and text and selector checks. Add one row to the index, rebuild the example, and inspect the rendered email.
