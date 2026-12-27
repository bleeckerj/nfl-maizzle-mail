// Runs in an offline browser on compiled mail. Return only whitespace edits and
// layout measurements. The browser's HTML serializer never touches delivery HTML.
export function measureCopy() {
  const walker = document.createTreeWalker(document.body, NodeFilter.SHOW_TEXT);
  let index = -1;
  const groups = [];
  const blocks =
    'address,article,aside,blockquote,caption,dd,div,dt,figcaption,footer,h1,h2,h3,h4,h5,h6,header,li,main,p,section,td,th';
  // Leave sponsor spaces breakable when a mail app enlarges an ad footer.
  const skip = 'script,style,textarea,pre,code,kbd,samp,svg,template,select,[hidden],[contenteditable],[data-ad-card-sponsor]';
  let last;
  for (let node; (node = walker.nextNode());) {
    index++;
    const parent = node.parentElement;
    if (parent.closest(skip)) {
      last = null;
      continue;
    }
    const block = parent.closest(blocks);
    if (!block || !parent.getClientRects().length) continue;
    const style = getComputedStyle(parent);
    if (
      style.visibility !== 'visible' ||
      style.whiteSpace !== 'normal' ||
      parent.closest('[style*="mso-hide:all"],[style*="max-height:0"]')
    ) {
      last = null;
      continue;
    }
    // Never join across an explicit line break, image, or embedded block.
    if (last && last.block === block && last.node.nextSibling !== node) {
      const gap = document.createRange();
      gap.setStartAfter(last.node);
      gap.setEndBefore(node);
      if (gap.cloneContents().querySelector('br,hr,img,table,wbr,' + blocks)) last = null;
    }
    if (!last || block !== last.block) {
      last = { block, chunks: [], text: '' };
      groups.push(last);
    }
    last.chunks.push({ index, node, start: last.text.length, original: node.data });
    last.node = node;
    last.text += node.data;
  }

  const runs = [];
  for (const { block, chunks, text } of groups) {
    const words = [...text.matchAll(/\S+/gu)];
    if (words.length < 2 || !block.clientWidth) continue;
    const gaps = new Map();
    let chunkIndex = 0;
    for (let i = 1; i < words.length; i++) {
      const start = words[i - 1].index + words[i - 1][0].length;
      const end = words[i].index;
      while (chunkIndex + 1 < chunks.length && chunks[chunkIndex + 1].start <= start) chunkIndex++;
      const chunk = chunks[chunkIndex];
      if (end > chunk.start + chunk.original.length) continue;
      if (!/^[ \t\r\n]+$/.test(text.slice(start, end))) continue;
      if ([words[i - 1], words[i]].some((w) => /https?:|@|[{}]|\u200b/.test(w[0]))) continue;
      gaps.set(i, { index: chunk.index, start: start - chunk.start, end: end - chunk.start });
    }
    const phrases = new Set();
    for (const match of text.matchAll(
      /\bNear Future Laboratory\b|\b1% of the 1%|\b(?:learn|read) more\b/gi,
    )) {
      words.forEach((word, i) => {
        if (word.index > match.index && word.index < match.index + match[0].length) phrases.add(i);
      });
    }
    words.forEach((word, i) => {
      if (/^\(.{1,10}\)[.!?]?$/.test(word[0]) && i && words[i - 1][0].length < 12) phrases.add(i);
      if (word[0] === '—' && i && words[i - 1][0].length <= 14) phrases.add(i);
    });
    const variants = [];
    // Try a phrase-only pass and progressively longer endings. Cap the
    // unbreakable group to leave room for narrow columns and larger fonts.
    for (let size = 1; size <= 5; size++) {
      const selection = new Set(phrases);
      const tail = words.slice(-size);
      if (size > 1 && (size > words.length || tail.map((w) => w[0]).join(' ').length > 25)) break;
      for (let i = words.length - size + 1; i < words.length; i++) selection.add(i);
      variants.push([...selection].map((i) => gaps.get(i)).filter(Boolean));
    }

    if (!gaps.size) continue;
    runs.push({ block, chunks, variants: [[], ...variants], scores: [] });
  }

  // Apply all trials in batches so the browser only lays out the message
  // once per variant. Measure actual glyph rectangles, including inline links.
  for (let trial = 0; trial <= 5; trial++) {
    for (const run of runs) {
      const edits = run.variants[trial] || [];
      for (const c of run.chunks) {
        let value = c.original;
        for (const e of edits.filter((e) => e.index === c.index).sort((a, b) => b.start - a.start)) {
          value = value.slice(0, e.start) + '\u00a0' + value.slice(e.end);
        }
        if (c.node.data !== value) c.node.data = value;
      }
    }
    for (const run of runs) {
      if (!run.variants[trial]) continue;
      const lines = [];
      const range = document.createRange();
      let overflow = false;
      const box = run.block.getBoundingClientRect();
      for (const { node } of run.chunks) {
        for (const token of node.data.matchAll(/\S+/gu)) {
          range.setStart(node, token.index);
          range.setEnd(node, token.index + token[0].length);
          for (const rect of range.getClientRects()) {
            if (rect.width < 0.5) continue;
            if (rect.left < box.left - 1 || rect.right > box.right + 1) overflow = true;
            const y = (rect.top + rect.bottom) / 2;
            let line = lines.at(-1);
            if (!line || Math.abs(line.y - y) > rect.height / 2) {
              line = { y, left: rect.left, right: rect.right, count: 0, dash: token[0] === '—' };
              lines.push(line);
            }
            line.left = Math.min(rect.left, line.left);
            line.right = Math.max(rect.right, line.right);
            line.count++;
          }
        }
      }

      const end = lines.at(-1);
      const fraction = lines.length > 1 ? (end.right - end.left) / run.block.clientWidth : 1;
      run.scores.push({
        lines: lines.length,
        overflow: overflow || run.block.scrollWidth > run.block.clientWidth + 1,
        width: run.block.clientWidth,
        orphan: lines.length > 1 && end.count === 1,
        dash: lines.some((l) => l.dash),
        short: Math.max(0, 0.25 - fraction),
      });
    }
  }
  for (const { chunks } of runs) {
    for (const c of chunks) c.node.data = c.original;
  }
  return runs.map(({ chunks, variants, scores }) => ({
    id: chunks.map((c) => c.index).join(','),
    variants,
    scores,
    label:
      chunks[0].node.parentElement.closest('[data-ad-card]')?.dataset.adCard ||
      chunks[0].node.parentElement.tagName.toLowerCase(),
    source: chunks.map((c) => c.original),
  }));
}
