import assert from "node:assert/strict";
// @ts-expect-error Runtime is Node 24; this repository retains Node 20 type declarations.
import { registerHooks } from "node:module";
import { test } from "node:test";

const root = new URL("../../../", import.meta.url);
const hooks = registerHooks({
  resolve(specifier: string, context: { parentURL?: string }, next: (specifier: string, context: { parentURL?: string }) => unknown) {
    if (specifier === "server-only") return { url: "data:text/javascript,export {}", shortCircuit: true };
    if (specifier.startsWith("@/")) return next(new URL(`${specifier.slice(2)}.ts`, root).href, context);
    return next(specifier, context);
  },
});
const { getAllGlossaryTerms } = await import("../../../lib/glossary.ts");
const { termParts } = await import("../../../lib/glossary-parts.ts");
const { readLesson, schemeTiles } = await import("../../../lib/content/grammar-lesson.ts");
const { groupWords } = await import("../../../lib/content/word-themes.ts");
hooks.deregister();

const words = (html: string) => html.replace(/<[^>]+>/g, " ").match(/[\p{L}\p{N}]+/gu) ?? [];
const links = (html: string) => (html.match(/href="[^"]+"/g) ?? []).sort();

test("a glossary page keeps every word and link of its article, once and in order", async () => {
  const terms = await getAllGlossaryTerms();
  assert.ok(terms.length > 0);
  for (const term of terms) {
    const { lead, parts } = termParts(term);
    const page = [lead, ...parts.flatMap((part) => [part.title, part.html])].join(" ");
    assert.equal(words(page).join(""), words(term.bodyHtml).join(""), term.slug);
    assert.deepEqual(links(page), links(term.bodyHtml), term.slug);
  }
});

const block = (blockType: string, content: unknown, orderIndex: number) =>
  ({ id: `b${orderIndex}`, articleId: "a", blockType, content, orderIndex }) as Parameters<typeof readLesson>[0][number];

test("a rule with several schemes and headings loses none of them", () => {
  const lesson = readLesson([
    block("heading", { text_ru: "Первое" }, 0),
    block("scheme", { label_ru: "Схема", parts: [{ label: "глагол" }, { label: "了", hint: "часто" }] }, 1),
    block("scheme", { label_ru: "Вопрос", formula: "A 还是 B?" }, 2),
    block("heading", { text_ru: "Второе" }, 3),
    block("examples", { items: [{ hanzi: "你好。", translation_ru: "Привет.", literal: "ты хороший" }] }, 4),
    block("callout", { text_ru: "Осторожно" }, 5),
    block("related", { items: [{ href: "/grammar/le", title: "了" }, { title: "Без страницы" }] }, 6),
  ]);
  assert.deepEqual(lesson.parts.map((part) => part.title), ["Первое", "Второе"]);
  assert.equal(lesson.parts[0].schemes.length + lesson.parts[0].formulas.length, 2);
  assert.equal(lesson.parts[1].examples[0].literal, "ты хороший");
  assert.deepEqual(lesson.parts[1].callouts, ["Осторожно"]);
  assert.deepEqual(lesson.related.map((item) => item.slug), ["le"]);
  assert.deepEqual(schemeTiles(lesson.parts[0].schemes[0].parts), [{ role: "глагол" }, { zh: "了", note: "часто" }]);
});

test("a scheme made of roles only is spelled out with a phrase from the article", () => {
  const parts = ["подлежащее", "время", "глагол", "объект"].map((label) => ({ label, hint: "" }));
  assert.deepEqual(schemeTiles(parts, [{ hanzi: "我今天去学校。" }]), [
    { zh: "我", note: "подлежащее" }, { zh: "今天", note: "время" }, { zh: "去", note: "глагол" }, { zh: "学校", note: "объект" },
  ]);
  assert.deepEqual(schemeTiles(parts, [{ hanzi: "你好。" }]), parts.map(({ label }) => ({ role: label })));
});

test("every word of a level lands in exactly one group", () => {
  const list = ["我", "是", "新词"].map((simplified, index) => ({ id: String(index), simplified, partOfSpeech: ["pronoun", "verb", null][index] }));
  for (const [version, level] of [["2.0", "1"], ["3.0", "2"]] as const) {
    const ids = groupWords(list as unknown as Parameters<typeof groupWords>[0], version, level).flatMap((group) => group.words.map((word) => word.id));
    assert.deepEqual(ids.sort(), ["0", "1", "2"]);
  }
});
