const MAX_METADATA_TITLE_LENGTH = 60;
const MIN_SEPARATOR_INDEX = 42;
const MIN_CLAUSE_INDEX = 24;

const TRAILING_PUNCTUATION = /[\s,;:.—–|-]+$/u;
// A title must not end on a word that only introduces the next one.
const DANGLING_WORD =
  /\s(?:и|или|а|но|в|во|на|с|со|к|ко|о|об|от|до|из|за|по|для|при|без|что|как|чтобы|который|которая|которое|которые)$/iu;

/** Shorten a search title to the display limit without leaving a broken phrase. */
export function fitMetadataTitle(title: string): string {
  if (title.length <= MAX_METADATA_TITLE_LENGTH) return title;

  const hardLimit = title.slice(0, MAX_METADATA_TITLE_LENGTH + 1);
  const separatorIndex = Math.max(
    hardLimit.lastIndexOf(" — "),
    hardLimit.lastIndexOf(" | "),
    hardLimit.lastIndexOf(": "),
  );
  if (separatorIndex >= MIN_SEPARATOR_INDEX) return title.slice(0, separatorIndex).trim();

  const wordIndex = title.lastIndexOf(" ", MAX_METADATA_TITLE_LENGTH);
  const cut = title.slice(0, wordIndex >= MIN_SEPARATOR_INDEX ? wordIndex : MAX_METADATA_TITLE_LENGTH).trim();

  const withoutPunctuation = cut.replace(TRAILING_PUNCTUATION, "");
  if (withoutPunctuation !== cut) return withoutPunctuation;

  // Once the site-name suffix is reached, the phrase before it is already complete.
  const clauseIndex = cut.includes(" | ")
    ? -1
    : Math.max(cut.lastIndexOf(", "), cut.lastIndexOf("; "), cut.lastIndexOf(". "));
  let result = clauseIndex >= MIN_CLAUSE_INDEX ? cut.slice(0, clauseIndex) : cut;
  while (DANGLING_WORD.test(result)) {
    result = result.replace(DANGLING_WORD, "").replace(TRAILING_PUNCTUATION, "");
  }
  return result;
}
