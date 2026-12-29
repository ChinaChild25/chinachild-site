import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, readFileSync, writeFileSync, existsSync, rmSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import { spawnSync } from "node:child_process";
import test from "node:test";

const publisher = path.resolve("scripts/publish-scheduled-blog.mjs");
const article = "---\ntitle: Test\ndate: 2000-01-01\ndateModified: 2000-01-01\n---\nBody\n";

function fixture(t, order, files = order) {
  const root = mkdtempSync(path.join(os.tmpdir(), "blog-publisher-test-"));
  t.after(() => rmSync(root, { recursive: true, force: true }));
  mkdirSync(path.join(root, "content/scheduled-blog"), { recursive: true });
  mkdirSync(path.join(root, "content/blog"), { recursive: true });
  writeFileSync(path.join(root, "content/scheduled-blog/order.txt"), order.join("\n") + "\n");
  for (const slug of files) writeFileSync(path.join(root, `content/scheduled-blog/${slug}.mdx`), article);
  mkdirSync(path.join(root, "public/blog-art"), { recursive: true });
  writeFileSync(path.join(root, "content/blog-art.json"), readFileSync("content/blog-art.json"));
  writeFileSync(path.join(root, "content/blog-covers.json"), JSON.stringify({ first: "learn", second: "tones" }));
  for (const id of ["learn", "tones"]) {
    for (const theme of ["light", "dark"]) {
      for (const width of [320, 768, 1536]) {
        const file = `public/blog-art/${id}-${theme}-${width}.webp`;
        writeFileSync(path.join(root, file), readFileSync(file));
      }
    }
  }
  return {
    root,
    checkArt: () => spawnSync(process.execPath, [path.resolve("scripts/blog-covers.mjs"), ...order], {
      cwd: root, encoding: "utf8",
    }),
    run: (count = "1") => spawnSync(process.execPath, [publisher], {
      cwd: root, env: { ...process.env, PUBLISH_COUNT: count }, encoding: "utf8",
    }),
    read: (file) => readFileSync(path.join(root, file), "utf8"),
    exists: (file) => existsSync(path.join(root, file)),
  };
}

test("publisher moves only the requested articles, updates dates and preserves remaining order", (t) => {
  const f = fixture(t, ["first", "second", "third"]);
  assert.equal(f.run("2").status, 0);
  assert.equal(f.read("content/scheduled-blog/order.txt"), "third\n");
  assert.equal(f.exists("content/scheduled-blog/first.mdx"), false);
  const today = new Date().toISOString().slice(0, 10);
  assert.ok(f.read("content/blog/first.mdx").includes(`date: ${today}\ndateModified: ${today}`));
  assert.equal(f.read("content/scheduled-blog/third.mdx"), article);
});

for (const failure of ["missing", "conflict", "duplicate", "unsafe", "invalid-count"]) {
  test(`publisher leaves article files and queue intact on ${failure}`, (t) => {
    const order = failure === "duplicate" ? ["first", "first"] : failure === "unsafe" ? ["first", "../escape"] : ["first", "second"];
    const f = fixture(t, order, failure === "missing" || failure === "unsafe" ? ["first"] : ["first", "second"]);
    if (failure === "conflict") writeFileSync(path.join(f.root, "content/blog/second.mdx"), "existing");
    const before = f.read("content/scheduled-blog/order.txt");
    assert.notEqual(f.run(failure === "invalid-count" ? "1; echo unsafe" : "2").status, 0);
    assert.equal(f.read("content/scheduled-blog/order.txt"), before);
    assert.equal(f.read("content/scheduled-blog/first.mdx"), article);
    assert.equal(f.exists("content/blog/first.mdx"), false);
    if (failure === "conflict") assert.equal(f.read("content/blog/second.mdx"), "existing");
  });
}

test("empty queue is a successful no-op", (t) => {
  const f = fixture(t, []);
  assert.equal(f.run().status, 0);
  assert.equal(f.exists("content/blog/first.mdx"), false);
});

test("missing dark rendition on second post fails the batch cover check", (t) => {
  const f = fixture(t, ["first", "second"]);
  rmSync(path.join(f.root, "public/blog-art/tones-dark-768.webp"));
  const result = f.checkArt();
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /tones-dark-768/);
  assert.equal(f.read("content/scheduled-blog/order.txt"), "first\nsecond\n");
  assert.equal(f.read("content/scheduled-blog/first.mdx"), article);
  assert.equal(f.exists("content/blog/first.mdx"), false);
});

test("new articles require an assigned cover", (t) => {
  const f = fixture(t, ["third"]);
  assert.match(f.checkArt().stderr, /third: назначьте/);
  assert.equal(f.read("content/scheduled-blog/third.mdx"), article);
});

test("a cover already used outside the batch fails the cover check", (t) => {
  const f = fixture(t, ["second"]);
  writeFileSync(path.join(f.root, "content/blog-covers.json"), JSON.stringify({ first: "tones", second: "tones" }));
  const result = f.checkArt();
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /повтор обложки/);
  assert.equal(f.read("content/scheduled-blog/second.mdx"), article);
  assert.equal(f.read("content/scheduled-blog/order.txt"), "second\n");
});

test("a placeholder cannot pass preflight for a new article", (t) => {
  const f = fixture(t, ["first"]);
  writeFileSync(path.join(f.root, "content/blog-covers.json"), JSON.stringify({ first: null }));
  assert.match(f.checkArt().stderr, /first: назначьте/);
  assert.equal(f.read("content/scheduled-blog/first.mdx"), article);
});

test("a cover requires a description before publication", t => {
  const f = fixture(t, ["first"]);
  const catalog = JSON.parse(readFileSync("content/blog-art.json", "utf8"));
  delete catalog.learn.alt;
  writeFileSync(path.join(f.root, "content/blog-art.json"), JSON.stringify(catalog));
  const result = f.checkArt();
  assert.notEqual(result.status, 0);
  assert.match(result.stderr, /first: добавьте описание alt/);
});

test("every queued article and assigned illustration passes preflight", async () => {
  const { checkCovers } = await import("../blog-covers.mjs");
  const covers = JSON.parse(readFileSync("content/blog-covers.json", "utf8"));
  const queue = readFileSync("content/scheduled-blog/order.txt", "utf8")
    .split(/\r?\n/).map(line => line.trim()).filter(line => line && !line.startsWith("#"));
  checkCovers(new Set([...queue, ...Object.keys(covers)]));
});

test("illustrations keep legible lettering on both backgrounds", () => {
  const catalog = JSON.parse(readFileSync("content/blog-art.json", "utf8"));
  function luminance(hex) {
    const [r, g, b] = hex.slice(1).match(/../g).map(channel => {
      const v = parseInt(channel, 16) / 255;
      return v <= 0.04045 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4;
    });
    return 0.2126 * r + 0.7152 * g + 0.0722 * b;
  }
  for (const [id, palette] of Object.entries(catalog)) {
    for (const theme of ["light", "dark"]) {
      const [a, b] = palette[theme].map(luminance);
      assert.ok((Math.max(a, b) + 0.05) / (Math.min(a, b) + 0.05) >= 4.5, id + " " + theme);
    }
  }
});
