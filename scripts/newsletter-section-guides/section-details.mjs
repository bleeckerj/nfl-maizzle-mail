// Keep renderer-specific input names and placement advice beside the schema
// inventory. The Microdrop and popup schemas intentionally allow open objects;
// the field shapes here describe the inputs their linked renderers consume.
const string = { type: 'string' };
const url = { type: 'string', format: 'uri' };
const prose = { type: 'string', examples: ['Read the notes from the first field trial.'] };
const object = (properties, required = []) => ({ type: 'object', properties, required });
const list = items => ({ type: 'array', items });
const text = keys => Object.fromEntries(keys.split(' ').filter(Boolean).map(key => [key, /body|copy|Note|Print|dek|text|detail/.test(key) ? prose : string]));
const image = object({ src: url, alt: string, width: { type: 'integer', examples: [600] }, height: { type: 'integer', examples: [400] } }, ['src', 'alt']);

const microdrop = {
  'infra-product': ['headline dek eyebrow breadcrumb price priceNote regionalContainment panelNote', { views: list(object({ ...image.properties, ...text('label detail') }, image.required)), configuration: list(object(text('label value'))) }],
  'infra-image-heading': ['eyebrow heading body', { image }],
  'infra-copy': ['eyebrow heading body microcopy', { image }],
  'infra-subscribe': ['eyebrow title text finePrint', {}],
  'infra-exposure': ['eyebrow heading body caption captionEyebrow ledgerHeading', { image, metrics: list(object(text('label value unit note'))), ledger: list(object(text('label value'))) }],
  'infra-definition': ['eyebrow heading body', { image, definitions: list(object(text('label body'))) }],
  'infra-pairing': ['eyebrow heading', { cards: list(object({ ...text('eyebrow heading body'), images: list(image) })) }],
  'infra-compatibility': ['eyebrow heading body', { items: list(object(text('label value body'))) }],
  'infra-legal': ['eyebrow heading fineprint', { items: list(object(text('heading body'))) }],
  'infra-about': ['eyebrow heading', { columns: list(prose) }],
  'culture-hero': ['brand headline dek ctaLabel', { image, canonicalUrl: url }],
  'culture-menu': ['heading body', { products: list(object(text('name price copy'))), canonicalUrl: url }],
  'culture-methods': ['heading body', { items: list(object(text('value label body'))) }],
  'culture-copy': ['eyebrow heading meta body', { paragraphs: list(prose) }],
  'culture-feature': ['eyebrow heading body', { image }],
  'culture-gallery': ['eyebrow heading body', { images: list(object({ ...image.properties, caption: string }, image.required)) }],
  'culture-shop': ['heading body', { items: list(object({ ...text('label body'), image })) }],
  'culture-find': ['heading body', { image }],
};

export function rendererFields(template, type) {
  if (template !== 'microdrop-faithful') return {};
  const [keys, fields] = microdrop[type];
  return { ...text(keys), ...fields };
}

export const popupSections = [
  { kind: 'html', title: 'About this role', html: '<p>Work with the field research team.</p>' },
  { kind: 'list', title: 'Responsibilities', itemsHtml: ['Maintain the test bench.', 'Document field trials.'] },
];

export function popupJobFields(rendererKeys) {
  const action = object({ label: string, url }, ['label', 'url']);
  const color = { type: 'string', examples: ['#e6f1ff'] };
  const fonts = { type: 'string', examples: ['Georgia, serif'] };
  const section = (seed, body) => object({ kind: { const: seed.kind }, title: string, backgroundColor: color, ...body }, ['kind', 'title', ...Object.keys(body)]);
  return {
    rendererKey: { type: 'string', enum: rendererKeys, examples: ['appleish'] },
    explainerHtml: prose, primaryAction: action, secondaryAction: action,
    footerCta: object({ eyebrow: string, textHtml: { type: 'string', examples: ['<p>Read the complete job description.</p>'] } }),
    brand: object({
      kicker: { type: 'string', examples: ['Careers'] },
      masthead: object({
        mode: { enum: ['image', 'text'] }, imageUrl: url, altText: string, imageWidth: { type: 'integer', examples: [180] },
        text: { type: 'string', examples: ['Example Research'] }, backgroundColor: color, textColor: color,
        align: { enum: ['left', 'center', 'right'] }, fontFamily: fonts,
        fontWeight: { type: 'string', examples: ['700'] }, fontSize: { type: 'string', examples: ['20px'] },
        padding: { type: 'string', examples: ['24px 28px'] }, letterSpacing: { type: 'string', examples: ['0.08em'] },
        textTransform: { enum: ['none', 'uppercase', 'capitalize'] },
      }, ['mode']),
      theme: object({
        ...Object.fromEntries('pageBackgroundColor surfaceColor surfaceAltColor borderColor textColor mutedColor ctaPrimaryBackground ctaPrimaryText ctaPrimaryBorder ctaSecondaryBackground ctaSecondaryText ctaSecondaryBorder'.split(' ').map(key => [key, color])),
        titleFontFamily: fonts, bodyFontFamily: fonts, metaFontFamily: fonts,
      }),
      partnerMark: object({ src: url, alt: string }, ['src', 'alt']),
      banner: object({ imageUrl: url, altText: string, backgroundColor: color }, ['imageUrl']),
    }, ['masthead', 'theme']),
    sections: list({ oneOf: [section(popupSections[0], { html: { type: 'string', examples: [popupSections[0].html] } }), section(popupSections[1], { itemsHtml: list(prose) })] }),
  };
}

// A group uses exactly the named root fields. Root fields not named in any
// group are still documented, under Issue settings or Legacy inputs.
export const rootGroups = {
  'adjacency-product-review': { Header: 'header', 'Featured review': 'featuredReview', 'Review picks': 'reviewPicks', 'Editorial body': 'bodyHtml', 'Footer action': 'footerCta', Footer: 'footer' },
  'atlantic-complete': { Masthead: 'headerLogo date preheaderText', 'Issue title': 'title subtitle', 'Story and poem': 'mainContent', Footer: 'footer' },
  'coda-email': { Header: 'header', 'Welcome introduction': 'intro', 'Feature explanation': 'features', Action: 'cta', Footer: 'footer' },
  'new-yorker': { Header: 'header', Hero: 'hero', 'Collection introduction': 'intro', 'Article pairs': 'articlePairs', 'Archive action': 'cta', Footer: 'footer' },
  'palm-report-v2': { Header: 'header', 'Animated hero': 'hero', 'Issue header': 'issue', Editorial: 'editorial', 'Link list': 'links', 'Category cards': 'categories', 'Brand directory': 'brands', 'Social action': 'social', Footer: 'footer', 'Global appearance': 'globalStyles' },
  'popup-jobs-mail': { 'Job mail payload': 'jobPopupMail' },
  'sentiers-claude-test': {
    Masthead: 'logo_image logo_alt issue_number view_online_url', 'Issue introduction': 'this_week_summary year_ago_link year_ago_text membership_prompt',
    'Lead article': 'url commentary quotes', 'Membership action': 'message button_url button_text', 'Reading list': 'section_title links',
    Footer: 'newsletter_name curator_url curator_name about_text why_received_url preferences_url company_name address_line1 address_line2 city_state_zip country publisher_name publisher_url subscriber_email unsubscribe_url',
  },
  wirecutter: { Masthead: 'logo', 'Hero story': 'hero', 'Featured recommendation': 'feature', 'Product groups': 'moreBlocks', Footer: 'footer' },
  'wirecutter-v2': { Masthead: 'header date', 'Featured article': 'featuredArticle', Article: 'article', 'Product showcase': 'productShowcase', Footer: 'footer' },
};

const descriptions = {
  'ad-block': 'Insert a standalone ad from Editorial inventory. Supply an existing `adId`; the build supplies the artwork, destination, and available copy.',
  'ad-slot': 'Reserve a position for the next inventory ad. Place it where the hydrated ad belongs in the edition.',
  'adjacency-editorial-remarks': 'Place a short editorial note between cards. Use the body for the note and the footer action only when it has a destination.',
  'adjacency-feature': 'Lead with a feature article, its hero image, byline, and body. Keep the excerpt and follow-up action with the story.',
  'adjacency-help-wanted': 'Present a set of help-wanted listings with a shared heading. Give each listing its own content and destination.',
  'adjacency-job-posting': 'Present the full job notice, its employer identity, role details, and application action. Put the application destination on the role.',
  'adjacency-todays-mix': 'Present a set of editorial picks under one heading. Supply a destination and descriptive text for each pick.',
  'animated-image': 'Place animated artwork in the issue. Supply alt text that still makes sense when the client shows a static frame.',
  'apps-sites': 'Group app and website recommendations in the template’s compact recommendation layout. Keep each link with its recommendation.',
  'apps-sites-single-column': 'Stack app and site recommendations for entries that need more room for an image or description.',
  'article': 'Render an article entry with its own headline, commentary, and source link. Add it in reading order.',
  'article_card_pair': 'Place two cards side by side on wide screens. Keep each image, headline, byline, and CTA on its own side.',
  'archive_cta_banner': 'Offer an archive link after the editorial cards. Give the button a label that identifies its destination.',
  'articles': 'Document the legacy article-group shape. The Atlantic Complete renderer uses `mainContent` for the visible lead story.',
  'author_byline': 'Show the author name, headshot, biography, and optional author link near the top of the issue.',
  'books-accessories': 'Group book and accessory recommendations. Supply each cover and source link with the item it describes.',
  'calendar_event': 'Show an event card with its time, location, and calendar or RSVP action. Use a UTC offset and the actual event time zone where supported.',
  'callout': 'Add a small standalone callout between editorial groups. Give the reader the relevant text and destination.',
  'classifieds': 'Group classified listings under a heading, with a booking action where supported. Give every listing its own link.',
  'colophon': 'Place publication, account, and legal links at the end of the newsletter. Keep the existing unsubscribe destination.',
  'community': 'Place the build-supplied community callout after the editorial signals and before the legal footer.',
  'dispatch': 'Present a dispatch with its own heading, source, and follow-up link where supported.',
  'dual-column': 'Place a pair of cards in the two-column area. Put each image, label, and destination on its card.',
  'editorial_intro': 'Use this opening copy before the main cards. Supply the editorial HTML in the one body field.',
  'email_footer': 'Place the legal and service footer at the end of the issue. In Strategic Signals, the build supplies the copy and links.',
  'feature': 'Use this layout for a featured editorial or sponsored card. Keep the image and its alt text together.',
  'feature_story': 'Place the long feature with its heading, image markup, and body markup. Keep markup in the named HTML fields.',
  'food-for-thought': 'Group reading or viewing recommendations. Give each item a short explanation and its source link.',
  'footer': 'Close the issue with its publication and service information. Use the existing approved service links.',
  'image': 'Place a standalone image or group of images. Add a caption for context and keep alt text in its separate field.',
  'aesthetically-pleasing': 'Place an image-led interstitial or closing image. Use a caption for visible context and alt text for the image description.',
  'image_with_intro': 'Combine a lead image and its attribution with the introductory copy for the story that follows.',
  'indie-mag': 'Group independent publication picks in the standard card layout. Include cover art and a source link for each pick.',
  'indie-mag-single-column': 'Use the legacy single-column name for stacked independent publication picks.',
  'inline_ad_block': 'Place a legacy inline ad with separate label, desktop artwork, and mobile artwork. Use the inventory-driven `ad-block` for an inventory ad.',
  'inline_cta': 'Place a callout with a primary action between sections. Add a secondary action, artwork, or button styling only where this template exposes it.',
  'intro_paragraph': 'Open the issue with a block of introductory copy. Use the HTML field for the paragraphs.',
  'intro_statement': 'Place the editor’s opening note below the masthead. Use ordered body blocks for an intro that mixes text, images, and inventory ads.',
  'issue_date': 'Place the issue date below the publication masthead. Use the display date intended for this edition.',
  'link-list': 'Group reading links in order. Add commentary to the item it describes.',
  'masthead': 'Place the publication masthead at the start of the issue. Use approved artwork and its descriptive alt text.',
  'masthead_ad_bar': 'Place the banner ad above the masthead with its sponsor destination, mobile artwork, and View in browser link.',
  'masthead_logo': 'Place the publication’s official logo at the beginning of the issue. Use the approved artwork URL.',
  'microdrop-institution-service': 'Present an institution or service with its hero, eligibility, process, intake, and service action.',
  'microdrop-product-launch': 'Present a product launch with its hero, product cards, protocol, and final action.',
  'newsletter_masthead': 'Place the publication and newsletter artwork above the issue’s dateline. The public issue build supplies the registered View Online destination.',
  'popular_link_list': 'Place a list of popular stories after the main feature. Use linked list markup in the list field.',
  'quote': 'Place a quotation and its attribution together. Use the source link for the original publication when available.',
  'recruiting-image': 'Place an image alongside the recruitment copy. Keep the URL, alt text, dimensions, and optional visible caption together.',
  'recruiting-list': 'Group responsibilities, requirements, or benefits under a single heading. Use separate list items for each point.',
  'section_article_group': 'Group linked stories beneath an editorial heading. Give each article its own headline, image and caption, source link, and optional continuation.',
  'section_header': 'Place a named grouping and its optional explanatory line ahead of the group’s articles.',
  'section_more_link': 'Place this legacy standalone follow-up link immediately after its article group. For a new group, set `more_link` on the article group itself.',
  'share_this': 'Place the sharing callout after editorial content. A managed public issue uses its registered View Online destination.',
  'short-take': 'Render a Short Take from its inventory reference. Keep overrides next to the item that names the `shortTakeId`.',
  'short-take-slot': 'Reserve a position for the next inventory Short Take in the edition.',
  'signal': 'Describe a reported change, why it matters, and the source. Keep supporting details and any caveat with that signal.',
  'signals-adjacent-now': 'Group signal-oriented reading picks with links and a shared editorial description.',
  'single-column': 'Stack items in one column. Place the heading, image, description, and destination on the relevant item where supported.',
  'speculative-job': 'Add a job card by its `company/role` source reference. The build resolves the live URL and card content.',
  'sponsor': 'Show a sponsor feature with its card, link, and available label. Use the approved sponsor imagery.',
  'subscription_promo': 'Place a subscription house promotion after the editorial content. Include the visible action label and destination.',
  'tracking_pixel_row': 'Keep this legacy hidden pixel row only where the edition requires it. Use the authorized pixel markup.',
  'visual_dingbat': 'Place a centered illustration between sections. Give the image descriptive alt text and add a caption where supported.',
};

const microdropDescriptions = {
  'infra-product': 'Lead with a product headline, labeled views, price, and configuration details.',
  'infra-image-heading': 'Introduce a detail with a large photograph, heading, and accompanying text.',
  'infra-copy': 'Place a text-led section with optional image and microcopy between product panels.',
  'infra-subscribe': 'Place a compact subscription message and fine print between panels.',
  'infra-exposure': 'Show an exposure image and caption with measured values and an explanatory ledger.',
  'infra-definition': 'Pair a photograph and introductory copy with a list of terms and their definitions.',
  'infra-pairing': 'Show groups of related images in cards with their own headings and descriptions.',
  'infra-compatibility': 'List compatible products or configurations and explain each relationship.',
  'infra-legal': 'Place product notices and fine print near the end of the issue.',
  'infra-about': 'Close with the product or organization background. Supply the paragraphs as `columns`.',
  'culture-hero': 'Open with the collection artwork, headline, description, and main destination.',
  'culture-menu': 'List products and prices together. Use the shared canonical destination for the menu.',
  'culture-methods': 'Explain a set of methods with a label, value, and description per item.',
  'culture-copy': 'Place editorial text between cards. Use `paragraphs` to supply several paragraphs or `body` for a single passage.',
  'culture-feature': 'Place an image and short feature in the middle of the issue.',
  'culture-gallery': 'Show a sequence of photographs. Keep the caption beside the alt text for its own photograph.',
  'culture-shop': 'Present a set of shop items with an image, label, and description for each.',
  'culture-find': 'Close with a photograph and text describing where to find the collection.',
};

export function describeEntry(template, type, schemaDescription) {
  if (template === 'near-future-lab-daily-headlines' && ['image', 'aesthetically-pleasing'].includes(type)) {
    return 'Use this standalone image section between articles or before the footer. `image` and `aesthetically-pleasing` share a renderer.\n\nSet `items[].image.caption` for visible copy and `items[].image.alt` for alternative text.';
  }
  return microdropDescriptions[type] ?? descriptions[type] ?? schemaDescription;
}
