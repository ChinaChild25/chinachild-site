import assert from "node:assert/strict";
import { existsSync, readdirSync } from "node:fs";
import test from "node:test";
import { buildMetadata } from "../../../lib/metadata.ts";
import { libraryImage, levelImage, topicArt } from "../../../lib/library-art.ts";

function preview(path: string, imagePath?: string) {
  const meta = buildMetadata({ path, title: "Словарь | ChinaChild", description: "Описание", imagePath });
  const images = meta.openGraph?.images;
  assert.deepEqual(images, meta.twitter?.images);
  assert.ok(Array.isArray(images) && images.length === 1);
  assert.ok(typeof images[0] === "object" && "url" in images[0]);
  assert.equal(images[0].width, 1200);
  assert.equal(images[0].height, 630);
  assert.ok(images[0].alt);
  return new URL(images[0].url);
}

test("every public page has a local share image handler", () => {
  for (const file of readdirSync("app", { recursive: true, encoding: "utf8" })) {
    if (!file.endsWith("page.tsx")) continue;
    const path = "/" + file.slice(0, -"page.tsx".length);
    // Private steps inherit the public landing card.
    if (/^\/(diagnostic|chinese\/hsk-test)\/(take|result|test|share|tutor|analyzing|calibration)\/$/.test(path)) continue;
    const route = preview(path).pathname;
    assert.ok(existsSync(`app${route}.tsx`) || existsSync(`app${route}/route.ts`), path);
  }
});

test("sharing never uses search parameters or replaces an explicit cover", () => {
  assert.equal(preview("/dictionary?q=你好").pathname, "/dictionary/opengraph-image");
  assert.equal(preview("/dictionary?q=你好").search, "");
  assert.equal(preview("/dictionary/word/ni-hao").pathname, "/dictionary/word/ni-hao/social.png");
  assert.equal(preview("/blog/article", "/cover.png").pathname, "/cover.png");
});

test("library artwork matches the topic, scale and theme", () => {
  for (const [slug, name] of [["nouns", "nouns"], ["negative-sentences", "negative"], ["new-hsk-2", "new2"]]) {
    assert.equal(topicArt(slug), name);
    for (const size of [540, 1080] as const) {
      for (const dark of [true, false]) assert.ok(existsSync("public" + libraryImage(name, size, dark)));
    }
  }
  assert.equal(levelImage("new-hsk", "6"), "/dictionary/new-hsk-6.webp");
  assert.equal(levelImage("hsk", "6"), null);
});

test("HSK level and quiz artwork resolves to local WebPs", async () => {
  const { levelArtwork } = await import("../../../lib/hsk-test/artwork.ts");
  const { hskTestLevels } = await import("../../../lib/hsk-test/levels.ts");
  const { INTRO_COPY, FINAL_COPY, SECTION_COPY } = await import("../../../lib/hsk-test/quiz-sections.ts");
  for (const { level } of hskTestLevels) {
    const { src, darkSrc, alt } = levelArtwork[level];
    assert.match(alt, new RegExp(`HSK ${level}\\b`));
    for (const file of [src, darkSrc, `/hsk-test/hsk-ladder-${level}.webp`]) {
      if (file) assert.ok(existsSync("public" + file), file);
    }
  }
  for (const { art } of [INTRO_COPY, ...Object.values(SECTION_COPY), FINAL_COPY]) {
    assert.ok(existsSync(`public/hsk-test/${art}.webp`), art);
  }
});

test("every library composition has an accessible description", async () => {
  const { libraryAlt } = await import("../../../lib/library-art.ts");
  for (const file of readdirSync("public/heroes/library")) {
    const name = file.match(/^(.+?)(?:-light)?-1080\.webp$/)?.[1];
    if (name && !name.endsWith("-dark")) assert.ok(libraryAlt(name), file);
  }
});

test("original artwork retains ChinaChild attribution after export", async () => {
  const { default: sharp } = await import("sharp");
  for (const folder of ["heroes/library", "dictionary", "blog-art", "calculators"]) {
    for (const file of readdirSync("public/" + folder)) {
      if (!/\.(webp|png)$/.test(file)) continue;
      const { xmp } = await sharp(`public/${folder}/${file}`).metadata();
      assert.match(xmp?.toString() ?? "", /© ChinaChild/, file);
    }
  }
});

test("freestanding artwork keeps a transparent margin on all four sides", async () => {
  const { default: sharp } = await import("sharp");
  const { levelArtwork } = await import("../../../lib/hsk-test/artwork.ts");
  const files = [
    "/heroes/price.webp", "/heroes/glossary.webp", "/heroes/library/grammar.webp",
    "/heroes/otzyvy-uchenikov.webp", "/hsk-test/shape-toggle.webp",
    "/home-redesign/podgotovka-hsk-papki-dokumenty.webp",
    "/home-redesign/korporativnyy-kitajskiy-papka-dokumenty.webp",
    "/home-redesign/keshbek-za-obuchenie-kitayskomu-5-10.webp",
    "/home-redesign/step-1-purple-shape.webp",
  ];
  for (const [level, art] of Object.entries(levelArtwork)) {
    files.push(art.src, `/hsk-test/hsk-ladder-${level}.webp`);
    if (art.darkSrc) files.push(art.darkSrc);
  }
  for (const file of files) {
    const { data, info: { width, height } } = await sharp("public" + file)
      .extractChannel("alpha").raw().toBuffer({ resolveWithObject: true });
    const bottom = (height - 1) * width;
    for (let x = 0; x < width; x++) assert.ok(data[x] < 8 && data[bottom + x] < 8, file);
    for (let y = 0; y <= bottom; y += width) assert.ok(data[y] < 8 && data[y + width - 1] < 8, file);
  }
});
