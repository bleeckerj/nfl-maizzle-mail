import { renderAdEndorsementEmail } from 'nfl-native-lockups/ad-endorsement';
import { addAdCardStyles } from './ad-card-typography.mjs';
import { renderCommerceBands } from './render-commerce-bands.mjs';
import { getNewsletterSectionEntries } from './section-entries.mjs';

// Expand the shared ad templates' placeholders from hydrated catalog data
// before Maizzle inlines CSS. The email retains selectable text and the source image.
export function renderNewsletterAdCards(html, newsletterData) {
  const endorsements = new Map();
  const headerAd = newsletterData?.header?.ad;
  if (headerAd?.endorsement) endorsements.set(headerAd.adId, headerAd.endorsement);
  for (const { section } of getNewsletterSectionEntries(newsletterData)) {
    if (section?.type !== 'ad-block') continue;
    for (const item of section.items ?? []) {
      if (item.endorsement) endorsements.set(item.adId, item.endorsement);
    }
  }

  return renderCommerceBands(addAdCardStyles(html), newsletterData).replace(
    /<div\b[^>]*data-ad-endorsement-id="([^"]+)"[^>]*>\s*<\/div>/g,
    (_, adId) => {
      const endorsement = endorsements.get(adId);
      if (!endorsement) throw new Error(`Ad endorsement has no hydrated inventory data: ${adId}`);
      return renderAdEndorsementEmail(endorsement);
    },
  );
}
