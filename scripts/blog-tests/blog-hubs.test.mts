import assert from "node:assert/strict";
import { readFile, readdir } from "node:fs/promises";
import path from "node:path";
import test from "node:test";

import { BLOG_HUBS, isPostInHub } from "../../lib/blog-hubs.ts";

// The HSK section was empty on the live site: its category name matched no article.
test("every blog section has articles", async () => {
  const directory = path.join(process.cwd(), "content/blog");
  const files = (await readdir(directory)).filter((name) => name.endsWith(".mdx"));
  const posts = await Promise.all(files.map(async (name) => ({
    category: (await readFile(path.join(directory, name), "utf8")).match(/^category:\s*"?([^"\n]+?)"?\s*$/m)?.[1] ?? "",
  })));
  for (const hub of BLOG_HUBS) assert.ok(posts.some((post) => isPostInHub(hub, post)), hub.slug);
});
