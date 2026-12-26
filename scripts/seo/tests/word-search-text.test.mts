import assert from "node:assert/strict";
import test from "node:test";
import { mainMeaning, wordSearchDescription, wordSearchTitle } from "../../../lib/content/word-search-text.ts";
import { fitMetadataTitle } from "../../../lib/metadata-title.ts";

const word = (simplified: string, primaryPinyin: string, baseTranslationRu: string, primarySense: string | null = null) => ({
  simplified,
  primaryPinyin,
  baseTranslationRu,
  primarySense,
  exampleCount: 2,
});

test("a word page is named the way people search for the word", () => {
  const friend = word("朋友", "péngyou", "друг", "Друг, приятель.");
  assert.equal(wordSearchTitle(friend), "Друг на китайском: 朋友 (péngyou) — перевод и произношение");
  assert.equal(
    wordSearchDescription(friend),
    "Как будет «друг» по-китайски: 朋友 (péngyou). Друг, приятель. Произношение, иероглифы и примеры с переводом.",
  );
  assert.equal(mainMeaning("пельмени; цзяоцзы"), "пельмени");
  assert.equal(mainMeaning("пройти (звук); прибыть (новость)"), "пройти");
});

test("the description does not repeat the translation or double the full stop", () => {
  const text = wordSearchDescription(word("妈", "mā", "мама", "Мама."));
  assert.equal(text, "Как будет «мама» по-китайски: 妈 (mā). Произношение, иероглифы и примеры с переводом.");
});

test("grammar words are described, not presented as a translation", () => {
  for (const note of ["аспектная частица 过", "счётное слово для длинных предметов", "суффикс -子", "被; пассивная частица"]) {
    assert.equal(mainMeaning(note), null, note);
  }
  assert.equal(wordSearchTitle(word("过", "guo", "аспектная частица 过")), "过 (guo): перевод с китайского, значение и произношение");
});

test("a word title is never shortened by the display limit", () => {
  for (const item of [
    word("计算机科学", "jìsuànjī kēxué", "компьютерные науки и техника"),
    word("一帆风顺", "yīfānfēngshùn", "плавный и удачный"),
    word("既然…就…", "jìrán… jiù…", "раз уж… то… (союз)"),
  ]) {
    const title = wordSearchTitle(item);
    assert.equal(fitMetadataTitle(title), title);
  }
});
