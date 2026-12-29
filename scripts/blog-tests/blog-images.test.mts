import assert from "node:assert/strict";
import { readFileSync, readdirSync } from "node:fs";
import test from "node:test";
import { formatShortPostDate } from "../../lib/blog.ts";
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
