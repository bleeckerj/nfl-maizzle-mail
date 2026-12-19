// Resolve positional copy and typography after source validation. Renderers use
// the existing fields, including their font fallbacks and preset size defaults.
export function normalizeSocialCardLines(card) {
  if (!card) return;
  for (const [position, role] of [['topLine', 'kicker'], ['middleLine', 'subtitle'], ['bottomLine', 'title']]) {
    for (const suffix of ['', 'Font', 'FontScale']) {
      const alias = position + suffix;
      if (Object.hasOwn(card, alias)) {
        card[role + suffix] = card[alias];
        delete card[alias];
      }
    }
  }
}
