import assert from "node:assert/strict";
import { existsSync, readdirSync, readFileSync } from "node:fs";
import path from "node:path";
import test from "node:test";

const root = process.cwd();
const slugs = (folder: string) =>
  new Set(
    readdirSync(path.join(root, "content", folder))
      .filter((name) => name.endsWith(".mdx"))
      .map((name) => name.slice(0, -4)),
  );

/** A link leads somewhere when its article or term exists, or the app has a page (or a [slug] route) for it. */
function leadsSomewhere(href: string, known: Record<string, Set<string>>): boolean {
  const segments = href.split("/").filter(Boolean);
  if (segments.length === 2 && known[segments[0]]) return known[segments[0]].has(segments[1]);
  let folder = path.join(root, "app");
  for (const segment of segments) {
    if (existsSync(path.join(folder, segment))) {
      folder = path.join(folder, segment);
      continue;
    }
    const dynamic = existsSync(folder) && readdirSync(folder).find((name) => name.startsWith("["));
    if (!dynamic) return existsSync(path.join(root, "public", href));
    folder = path.join(folder, dynamic);
  }
  return existsSync(path.join(folder, "page.tsx")) || existsSync(path.join(root, "public", href));
}

test("links inside published articles and terms never lead to a missing page", () => {
  const known = { blog: slugs("blog"), glossary: slugs("glossary") };
  const broken: string[] = [];
  for (const folder of ["blog", "glossary"]) {
    for (const slug of slugs(folder)) {
      const text = readFileSync(path.join(root, "content", folder, `${slug}.mdx`), "utf8");
      for (const [, href] of text.matchAll(/(?<!!)\[[^\]\n]+\]\((\/[^)\s#?]*)/g)) {
        if (!leadsSomewhere(href, known)) broken.push(`${folder}/${slug} → ${href}`);
      }
    }
  }
  assert.deepEqual(broken, []);
  assert.equal(leadsSomewhere("/courses/hsk-1", known), false);
  assert.equal(leadsSomewhere("/glossary/fipi", known), false);
  assert.equal(leadsSomewhere("/hsk/hsk-1", known), true);
});
