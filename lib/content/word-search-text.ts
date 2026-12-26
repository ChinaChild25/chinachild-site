import { fitMetadataTitle } from "../metadata-title.ts";

/** The part of a dictionary word that its title, description and first line are built from. */
export type WordSearchSource = {
  simplified: string;
  primaryPinyin: string | null;
  baseTranslationRu: string | null;
  primarySense: string | null;
  exampleCount: number;
};

const MAX_MEANING_LENGTH = 28;
const PLAIN_MEANING = /^[а-яёa-z0-9][а-яёa-z0-9\s-]*$/iu;
// "Частица на китайском" would describe the grammar instead of translating the word.
const GRAMMAR_NOTE = /частиц|суффикс|префикс|сч[её]тн|служебн|показател|конструкц|компонент|глагол|союз|предлог|междомет/iu;

/** The first Russian meaning, when it is a plain word people would type into a search. */
export function mainMeaning(baseTranslationRu: string | null): string | null {
  const meaning = (baseTranslationRu ?? "").split(/[;,/(]/u)[0].trim();
  if (!meaning || meaning.length > MAX_MEANING_LENGTH) return null;
  return PLAIN_MEANING.test(meaning) && !GRAMMAR_NOTE.test(meaning) ? meaning : null;
}

function withPinyin(word: WordSearchSource): string {
  return word.primaryPinyin ? `${word.simplified} (${word.primaryPinyin})` : word.simplified;
}

export const capitalize = (text: string) => text.charAt(0).toUpperCase() + text.slice(1);
const withoutFinalDot = (text: string) => text.trim().replace(/[.\s]+$/u, "");

/** People search for "друг на китайском", for 朋友 and for pengyou, so the title carries all three. */
export function wordSearchTitle(word: WordSearchSource): string {
  const meaning = mainMeaning(word.baseTranslationRu);
  const head = meaning
    ? `${capitalize(meaning)} на китайском: ${withPinyin(word)}`
    : `${withPinyin(word)}: перевод с китайского`;
  const endings = meaning
    ? [" — перевод и произношение", " — перевод"]
    : [", значение и произношение", " и значение"];
  const fits = (title: string) => fitMetadataTitle(title) === title;
  if (meaning && !fits(head)) return `${capitalize(meaning)} на китайском: ${word.simplified}`;
  return head + (endings.find((text) => fits(head + text)) ?? "");
}

export function wordSearchDescription(word: WordSearchSource): string {
  const meaning = mainMeaning(word.baseTranslationRu);
  const sense = withoutFinalDot(word.primarySense ?? word.baseTranslationRu ?? "");
  const head = meaning
    ? `Как будет «${meaning}» по-китайски: ${withPinyin(word)}.`
    : `${withPinyin(word)}: перевод с китайского на русский.`;
  const value = sense && sense.toLowerCase() !== meaning?.toLowerCase() ? ` ${capitalize(sense)}.` : "";
  const extras = word.exampleCount > 0 ? "Произношение, иероглифы и примеры с переводом." : "Произношение и иероглифы.";
  return `${head}${value} ${extras}`;
}
