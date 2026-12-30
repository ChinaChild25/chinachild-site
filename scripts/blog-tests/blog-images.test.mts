import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { formatPostDate, formatShortPostDate } from "../../lib/blog.ts";
import { socialTitle } from "../../lib/blog-social-title.ts";

test("card and header dates are independent of the server timezone", () => {
  assert.equal(formatShortPostDate("2026-05-03T12:00:00.000Z"), "03.05.2026");
  assert.equal(formatShortPostDate("2026-05-03"), "03.05.2026");
  assert.equal(formatShortPostDate("2026-05-03T22:00:00Z"), "04.05.2026");
});

test("social previews keep all title words and Chinese examples intact", () => {
  for (const dir of ["content/blog", "content/scheduled-blog"]) {
    for (const file of readdirSync(dir).filter(name => name.endsWith(".mdx"))) {
      const source = readFileSync(`${dir}/${file}`, "utf8");
      const title = (source.match(/^seoTitle: (.*)/m) ?? source.match(/^title: (.*)/m))?.[1].replace(/^"|"$/g, "");
      assert.ok(title, file);
      const { lines, fontSize } = socialTitle(title);
      assert.equal(lines.join(" "), title, file);
      assert.ok(lines.length <= 2 && fontSize >= 40, `${file}: сократите seoTitle для превью`);
    }
  }
});

test("long social titles wrap without leaving a short preposition at the end of a line", () => {
  const title = "Поступление в китайский университет и документы для студентов";
  const { lines } = socialTitle(title);
  assert.equal(lines.length, 2);
  assert.equal(lines.join(" "), title);
  assert.doesNotMatch(lines[0], /\s(?:в|и|для)$/iu);
});

test("short social titles stay on one line at the default size", () => {
  assert.deepEqual(socialTitle("Как сказать 你好?"), { lines: ["Как сказать 你好?"], fontSize: 58 });
});

test("the full publication date rolls over at midnight in Moscow", () => {
  assert.match(formatPostDate("2026-12-31T20:59:59Z"), /^31 декабря 2026/);
  assert.match(formatPostDate("2026-12-31T21:00:00Z"), /^1 января 2027/);
});
