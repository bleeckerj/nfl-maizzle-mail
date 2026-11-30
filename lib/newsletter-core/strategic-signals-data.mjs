// Shared presentation data for the Signals HTML and text renderers. Author
// order and prose are kept intact, and operational links stay build-owned.
export const STRATEGIC_SIGNALS_TEMPLATE = 'nfl-strategic-signals';

const publisher = 'Near Future Laboratory';
const name = 'Strategic Signals';
const coverageDates = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC',
});
const signalDates = new Intl.DateTimeFormat('en-US', {
  month: 'short', day: 'numeric', timeZone: 'UTC',
});
const SHARE_DRAFT_COPY = 'The issue link will be available when this issue is published.';

function strategicSignalsDate(value) {
  // Authored dates are Pacific calendar dates. Format the date itself without
  // shifting it through the time zone of the computer running the build.
  return new Date(`${value}T00:00:00Z`);
}

function paragraphs(value) {
  return value.trim().split(/\n\s*\n/).map((paragraph) => paragraph.replace(/\s+/g, ' ').trim());
}

function labeledParagraphs(value, label) {
  return paragraphs(value).map((text, index) => ({ label: index === 0 ? label : '', text }));
}

export function prepareStrategicSignalsData(newsletterData) {
  const { issueId, issueNumber, coverageStart, coverageEnd, sections } = newsletterData;
  if (coverageStart > coverageEnd) {
    throw new Error('Strategic Signals coverageEnd must be on or after coverageStart.');
  }
  if (sections[0].type !== 'signal' || sections.at(-1).type !== 'email_footer') {
    throw new Error('Strategic Signals must open with a signal and end with the email_footer section.');
  }
  for (const type of ['share_this', 'community', 'email_footer']) {
    if (sections.filter((section) => section.type === type).length !== 1) {
      throw new Error(`Strategic Signals requires exactly one ${type} section.`);
    }
  }

  newsletterData.strategicSignals = {
    publisher,
    name,
    logo: { image: 'https://imagedelivery.net/gaLGizR3kCgx5yRLtiRIOw/f6918220-7209-42cb-1f35-3207cc1c6b00/public' },
    issueLine: `Issue ${String(issueNumber).padStart(2, '0')}`,
    coverageLine: `${coverageDates.formatRange(strategicSignalsDate(coverageStart), strategicSignalsDate(coverageEnd))} · Pacific`,
    adLabel: 'Advertisement',
    sectionRules: sections.map((_, index) => sections[index - 1]?.show_bottom_rule !== false),
  };

  for (const section of sections) {
    switch (section.type) {
      case 'signal':
        section.signalPresentation = {
          metadata: [
            section.category,
            section.signalDate && signalDates.format(strategicSignalsDate(section.signalDate)),
          ].filter(Boolean).join(' · '),
          report: paragraphs(section.whatChanged),
          commentary: [
            ...labeledParagraphs(section.whyItMatters, 'Why it matters'),
            ...(section.caveat ? labeledParagraphs(section.caveat, 'Watch for') : []),
          ],
        };
        break;
      case 'share_this':
        // Only the publication resolver can supply the reader-facing actions.
        delete section.shareUrl;
        delete section.emailHref;
        section.sharePresentation = {
          title: 'Share this issue',
          copy: SHARE_DRAFT_COPY,
          emailLabel: 'Share by email',
          onlineLabel: 'Open online',
        };
        break;
      case 'community':
        section.communityPresentation = {
          title: 'Near Future Laboratory community',
          copy: 'Join the discussion in the private Near Future Laboratory Discord through Patreon.',
          linkText: 'Join Patreon and get Discord access',
        };
        section.link = {
          href: 'https://patreon.com/nearfuturelaboratory',
          label: `${issueId} | Join Patreon and get Discord access`,
          category: 'community',
        };
        break;
      case 'email_footer':
        section.footerPresentation = {
          address: `${publisher} · Venice Beach, California`,
          unsubscribeLabel: 'Unsubscribe',
          unsubscribeHref: '[unsubscribe]',
        };
        break;
    }
  }
}
