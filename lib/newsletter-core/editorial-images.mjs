const flatFields = {
  src: 'image_src',
  alt: 'image_alt',
  caption: 'image_caption',
};

function useNestedImage(item) {
  if (!item || !Object.hasOwn(item, 'image_src')) return;

  item.image = {};
  for (const [key, flatKey] of Object.entries(flatFields)) {
    if (Object.hasOwn(item, flatKey)) item.image[key] = item[flatKey];
    delete item[flatKey];
  }
}

function useFlatImage(item, fields = flatFields) {
  if (!Object.hasOwn(item, 'image')) return;

  for (const [key, flatKey] of Object.entries(fields)) {
    if (Object.hasOwn(item.image, key)) item[flatKey] = item.image[key];
  }
  delete item.image;
}

function normalizeDailyHeadlinesBody(blocks) {
  for (const block of blocks ?? []) {
    if (block.type !== 'image') continue;

    useNestedImage(block);
    useFlatImage(block, { src: 'src', alt: 'alt', caption: 'caption' });
  }
}

/** Convert validated source aliases to each template's existing render fields. */
export function normalizeEditorialImages(newsletter, templateName) {
  if (templateName === 'dense-discovery') {
    useNestedImage(newsletter.intro);
    for (const section of newsletter.sections ?? []) {
      if (section.type === 'visual_dingbat') useFlatImage(section);
      for (const item of section.items ?? []) useNestedImage(item);
    }
  }
  if (templateName === 'near-future-lab-daily-headlines') {
    for (const section of newsletter.sections ?? []) {
      if (section.type === 'intro_statement' || section.type === 'visual_dingbat') {
        useFlatImage(section);
        normalizeDailyHeadlinesBody(section.body_blocks);
      }
      if (section.type === 'section_article_group') {
        for (const article of section.articles ?? []) {
          useFlatImage(article);
          normalizeDailyHeadlinesBody(article.body_blocks);
        }
      }
    }
  }
}
