import assert from "node:assert/strict";
import test from "node:test";
import { createRelatedWordsFinder } from "../../../lib/content/related-words.ts";

const words = ["学习", "学生", "大学", "学校", "习惯", "你好", "OK"].map((simplified, index) => ({
  slug: `word-${index}`,
  simplified,
  pinyin: null,
  translation: null,
  frequencyRank: index,
}));
const related = createRelatedWordsFinder(words);

test("a word page links to other words with its characters and never to itself", () => {
  assert.deepEqual(related(words[0]).map((word) => word.simplified), ["学生", "习惯", "大学", "学校"]);
  assert.deepEqual(related(words[5]), []);
  assert.deepEqual(related(words[6]), []);
});

test("every word that shares a character is linked from another page", () => {
  const linked = new Set(words.flatMap((word) => related(word).map(({ slug }) => slug)));
  assert.deepEqual([...linked].sort(), ["word-0", "word-1", "word-2", "word-3", "word-4"]);
});

test("rare words of a large group get links too, not only the most common ones", () => {
  const large = Array.from({ length: 60 }, (_, index) => ({
    slug: `w${index}`,
    simplified: `人${String.fromCodePoint(0x4e00 + index)}`,
    pinyin: null,
    translation: null,
    frequencyRank: index,
  }));
  const find = createRelatedWordsFinder(large);
  const incoming = new Map(large.map(({ slug }) => [slug, 0]));
  for (const word of large) {
    const found = find(word);
    assert.ok(found.length <= 8);
    for (const { slug } of found) incoming.set(slug, (incoming.get(slug) ?? 0) + 1);
  }
  assert.ok([...incoming.values()].every((count) => count >= 4));
});
