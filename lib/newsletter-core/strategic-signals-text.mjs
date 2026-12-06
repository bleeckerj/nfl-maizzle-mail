import { htmlToText } from '../correspondence-email/plain-text.mjs';

// Wrap at spaces so paragraphs and list indent remain readable and links remain
// usable. A single long word or URL may extend past the soft column limit.
function wrap(text, prefix = '') {
  const lines = [];
  let line = prefix;
  for (const word of text.trim().split(/\s+/)) {
    const candidate = line === prefix ? line + word : `${line} ${word}`;
    if (line.trim().length > prefix.trim().length && candidate.length > 74) {
      lines.push(line);
      line = ' '.repeat(prefix.length) + word;
    } else {
      line = candidate;
    }
  }
  return [...lines, line].join('\n');
}

function signalText(section) {
  const { report, commentary, metadata } = section.signalPresentation;
  return [
    [metadata, wrap(section.title)].filter(Boolean).join('\n'),
    ...report.map((paragraph) => wrap(paragraph)),
    section.details?.map((detail) => wrap(detail, '- ')).join('\n'),
    ...commentary.map(({ label, text }) => [label, wrap(text)].filter(Boolean).join('\n')),
    `${wrap(section.linkText)}\n${section.link}`,
  ].filter(Boolean).join('\n\n');
}

function adText(section, adLabel) {
  return [adLabel, ...section.items.map((item) => {
    const title = item.title || section.title || item.imageAlt || item.sponsor;
    const description = item.description && htmlToText(item.description);
    const destination = item.readMoreLink || item.link;
    const endorsement = item.endorsement?.text;
    if (!title && !endorsement) {
      throw new Error(`Strategic Signals ad "${item.adId}" needs an inventory title, image alt text, sponsor, or endorsement for plain text.`);
    }
    return [
      endorsement && wrap(endorsement),
      title && wrap(title),
      description && description.split('\n\n').map((paragraph) => paragraph.split('\n').map((line) => line.startsWith('- ')
        ? wrap(line.slice(2), '- ') : wrap(line)).join('\n')).join('\n\n'),
      item.commerce?.priceText,
      [item.readMoreText && wrap(item.readMoreText), destination].filter(Boolean).join('\n'),
    ].filter(Boolean).join('\n\n');
  })].join('\n\n');
}

function shareText(section) {
  const { title, copy, emailLabel, onlineLabel } = section.sharePresentation;
  const lines = [title, wrap(copy)];
  if (section.shareUrl) lines.push(`${emailLabel}\n${section.emailHref}`, `${onlineLabel}\n${section.shareUrl}`);
  return lines.join('\n\n');
}

function communityText(section) {
  const { title, copy, linkText } = section.communityPresentation;
  return `${title}\n\n${wrap(copy)}\n\n${linkText}\n${section.link}`;
}

function footerText(section) {
  const { address, unsubscribeHref, unsubscribeLabel } = section.footerPresentation;
  return `${address}\n${unsubscribeLabel}\n${unsubscribeHref}`;
}

// Input is the validated, hydrated newsletter after tracked links have been
// normalized to URLs. This formatter does not read the compiled HTML.
export function renderStrategicSignalsText(newsletterData) {
  const { publisher, issueLine, coverageLine, adLabel } = newsletterData.strategicSignals;
  const sections = newsletterData.sections.map((section) => {
    switch (section.type) {
      case 'signal': return signalText(section);
      case 'ad-block': return adText(section, adLabel);
      case 'share_this': return shareText(section);
      case 'community': return communityText(section);
      case 'email_footer': return footerText(section);
    }
  });
  return [
    [publisher, wrap(newsletterData.title), `${issueLine} · ${coverageLine}`].join('\n'),
    ...sections,
  ].join('\n\n----------------------------------------\n\n') + '\n';
}
