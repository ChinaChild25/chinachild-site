/** A dictionary word as another word's page shows it. */
export type RelatedWord = {
  slug: string;
  simplified: string;
  pinyin: string | null;
  translation: string | null;
};

type SourceWord = RelatedWord & { frequencyRank: number | null };

const LIMIT = 8;

/**
 * Finds words that share a character with a given word.
 *
 * Words with the same character form a ring, common words first, and each word
 * points to the ones after it. So every word is linked from about as many pages
 * as it links to, instead of all pages pointing to the same popular words.
 */
export function createRelatedWordsFinder(
  words: readonly SourceWord[],
): (word: Pick<SourceWord, "slug" | "simplified">) => RelatedWord[] {
  const rings = new Map<string, SourceWord[]>();
  const byFrequency = [...words].sort(
    (a, b) =>
      (a.frequencyRank ?? Infinity) - (b.frequencyRank ?? Infinity) ||
      a.simplified.length - b.simplified.length ||
      a.slug.localeCompare(b.slug),
  );
  for (const word of byFrequency) {
    for (const hanzi of hanziOf(word.simplified)) {
      const ring = rings.get(hanzi);
      if (ring) ring.push(word);
      else rings.set(hanzi, [word]);
    }
  }

  return ({ slug, simplified }) => {
    const shown = new Set([simplified]);
    const queues = hanziOf(simplified).map((hanzi) => {
      const ring = rings.get(hanzi) ?? [];
      const start = ring.findIndex((word) => word.slug === slug) + 1;
      return [...ring.slice(start), ...ring.slice(0, start)];
    });
    const related: RelatedWord[] = [];
    // One word per character in turn, so a rare character is not crowded out.
    while (related.length < LIMIT && queues.some((queue) => queue.length > 0)) {
      for (const queue of queues) {
        const next = queue.shift();
        if (!next || shown.has(next.simplified) || related.length >= LIMIT) continue;
        shown.add(next.simplified);
        related.push({
          slug: next.slug,
          simplified: next.simplified,
          pinyin: next.pinyin,
          translation: next.translation,
        });
      }
    }
    return related;
  };
}

function hanziOf(text: string): string[] {
  return [...new Set(text.match(/\p{Script=Han}/gu) ?? [])];
}
