import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";
import { AUTOLINK_TERMS } from "../../lib/blog-autolink-terms.ts";

/** Where the first automatic link of a phrase leads, with the words it covers. */
function firstLink(text: string): [string, string] | null {
  for (const term of AUTOLINK_TERMS) {
    const found = text.match(term.match);
    if (found) return [term.href, found[0]];
  }
  return null;
}

test("wordings people search for lead to the page that answers them", () => {
  const expected: Record<string, string> = {
    "Курсы китайского языка бывают разными": "/courses",
    "обучение китайскому языку с преподавателем": "/courses",
    "курсы китайского языка в Москве": "/cities/moscow",
    "онлайн-курсы китайского языка": "/courses/online-chinese",
    "курсы китайского языка онлайн": "/courses/online-chinese",
    "онлайн-школа китайского языка": "/",
    "репетитор по китайскому языку": "/repetitor-kitayskogo",
    "курсы китайского языка для детей": "/courses/chinese-for-kids",
    "китайский для взрослых": "/courses/chinese-for-adults",
    "китайский язык с нуля": "/learn/beginners",
    "стоимость курсов": "/price",
  };
  for (const [text, href] of Object.entries(expected)) assert.equal(firstLink(text)?.[0], href, text);
});

test("rules next to Cyrillic words work and never fire inside another word", () => {
  assert.deepEqual(firstLink("записывают через пиньинь"), ["/glossary/pinyin", "пиньинь"]);
  assert.deepEqual(firstLink("поездка в Казань"), ["/cities/kazan", "Казань"]);
  for (const text of ["уровни указаны ниже", "по сценарию", "оценка", "Институт при СПбГУ", "картон", "цены на рынке", "учебник «Практический курс китайского языка»"]) {
    assert.equal(firstLink(text), null, text);
  }
});

test("automatic links in published articles cover whole words", () => {
  const folder = path.join(process.cwd(), "content/blog");
  const cut: string[] = [];
  for (const name of readdirSync(folder).filter((file) => file.endsWith(".mdx"))) {
    const text = readFileSync(path.join(folder, name), "utf8");
    for (const { match, href } of AUTOLINK_TERMS) {
      for (const found of text.matchAll(new RegExp(match.source, `${match.flags}g`))) {
        const before = text[found.index - 1] ?? " ";
        const after = text[found.index + found[0].length] ?? " ";
        if (/[\p{L}\p{N}]/u.test(before) || /[а-яё]/i.test(after)) {
          cut.push(`${name}: ${before}${found[0]}${after} → ${href}`);
        }
      }
    }
  }
  assert.deepEqual(cut, []);
});
