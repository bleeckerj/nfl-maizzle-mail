// Resolve authored positions on the prepared copy after validating the source.
// Keeping the existing renderer fields also preserves their blank-value defaults.
export function normalizeSocialCardLines(card) {
  if (!card) return;
  for (const [line, field] of [['topLine', 'kicker'], ['middleLine', 'subtitle'], ['bottomLine', 'title']]) {
    if (Object.hasOwn(card, line)) {
      card[field] = card[line];
      delete card[line];
    }
  }
}
