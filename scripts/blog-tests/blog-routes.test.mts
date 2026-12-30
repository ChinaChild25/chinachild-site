import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
// @ts-expect-error Runtime is Node 24; this repository retains Node 20 type declarations.
import { registerHooks } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, before, test } from "node:test";
import sharp from "sharp";

const root = new URL("../../", import.meta.url);
const hooks = registerHooks({
  resolve(specifier: string, context: { parentURL?: string }, next: (specifier: string, context: { parentURL?: string }) => unknown) {
    if (specifier === "server-only") return { url: "data:text/javascript,export {}", shortCircuit: true };
    if (specifier.startsWith("@/")) {
      const file = specifier.slice(2);
      return next(new URL(path.extname(file) ? file : `${file}.ts`, root).href, context);
    }
    if (specifier === "./blog-art" && context.parentURL === new URL("lib/blog-art-render.ts", root).href) {
      return next(new URL("lib/blog-art.ts", root).href, context);
    }
    return next(specifier, context);
  },
  load(url: string, context: { importAttributes: Record<string, string> }, next: (url: string, context: { importAttributes: Record<string, string> }) => unknown) {
    return next(url, url.endsWith(".json") ? { ...context, importAttributes: { type: "json" } } : context);
  },
});

const fixture = await mkdtemp(path.join(tmpdir(), "blog-routes-"));
const originalCwd = process.cwd();
process.chdir(fixture);
after(async () => {
  hooks.deregister();
  process.chdir(originalCwd);
  await rm(fixture, { recursive: true, force: true });
});

const { getBlogPostBySlug } = await import("../../lib/blog.ts");
const { getGlossaryTermBySlug } = await import("../../lib/glossary.ts");
const { coverFor, coverImages } = await import("../../lib/blog-art.ts");
const { GET: getFeed } = await import("../../app/feed.xml/route.ts");
const { GET: getImageSitemap } = await import("../../app/sitemap-images.xml/route.ts");
const { GET: getCover, generateStaticParams } = await import("../../app/blog-images/[file]/route.ts");
const { buildMetadata } = await import("../../lib/metadata.ts");
const { createArticleGraph, createCourseNode } = await import("../../lib/schema.ts");
const { courses } = await import("../../lib/site-data.ts");
const { absoluteUrl } = await import("../../lib/site-config.ts");
const slug = "100-fraz-na-kitayskom";
const cover = coverFor(slug);

before(async () => {
  for (const dir of [".generated", "content/blog", "content/glossary", "public/blog-art", "public/studio"]) {
    await mkdir(dir, { recursive: true });
  }
  await Promise.all([
    writeFile(".generated/public-content-snapshot.json", JSON.stringify({
      version: 1, publicWordCount: 0,
      tables: {
        vocabDecks: [], vocabDeckItems: [], vocabTerms: [], vocabPronunciations: [], vocabSenses: [],
        vocabExamples: [], vocabAudioAssets: [], vocabCharacters: [], characterStrokeAssets: [],
        grammarArticles: [], grammarBlocks: [], grammarTags: [], grammarSections: [], grammarArticleTags: [], grammarArticleSections: [],
      },
    })),
    writeFile(`content/blog/${slug}.mdx`, '---\ntitle: Чай & кофе\ndate: 2026-12-06\ndateModified: 2026-12-07\nkeywords: ["чай", "кофе", ""]\n---\n## Чай'),
    writeFile("content/blog/prilozhenie-chinachild.mdx", "---\ndate: 2026-12-01\ndateModified: 2026-12-09\nkeywords: китайский язык, 汉字\n---\n## Приложение"),
    sharp({ create: { width: 32, height: 14, channels: 4, background: "#00000000" } })
      .webp().toFile(`public/blog-art/${cover.id}-light-1536.webp`),
    sharp({ create: { width: 1400, height: 400, channels: 3, background: "#ffffff" } })
      .webp().toFile("public/studio/app-girl.webp"),
    sharp({ create: { width: 16, height: 8, channels: 3, background: "#000000" } })
      .webp().toFile("public/studio/app-writing.webp"),
  ]);
});

test("blog frontmatter accepts both inline keyword formats and drops empty entries", async () => {
  assert.deepEqual((await getBlogPostBySlug(slug))?.keywords, ["чай", "кофе"]);
  assert.deepEqual((await getBlogPostBySlug("prilozhenie-chinachild"))?.keywords, ["китайский язык", "汉字"]);
  assert.equal(await getBlogPostBySlug("missing-article"), null);
});

test("blog and glossary lookups reject non-slugs even if a matching file exists", async (t) => {
  const files = ["content/blog/draft.copy.mdx", "content/glossary/draft.copy.mdx", "content/glossary/test-term.mdx"];
  t.after(() => Promise.all(files.map((file) => rm(file, { force: true }))));
  await Promise.all(files.map((file) => writeFile(file, "---\nterm: Тоны\n---\nГлоссарий")));
  assert.equal(await getBlogPostBySlug("draft.copy"), null);
  assert.equal(await getGlossaryTermBySlug("draft.copy"), null);
  assert.equal((await getGlossaryTermBySlug("test-term"))?.term, "Тоны");
});

test("Atom uses the latest revision across posts and emits UTC entry dates", async () => {
  const response = await getFeed();
  const [header, newestEntry, olderEntry] = (await response.text()).split("<entry>");
  assert.match(response.headers.get("content-type") ?? "", /^application\/atom\+xml/);
  assert.match(header, /<updated>2026-12-09T00:00:00\.000Z<\/updated>/);
  assert.match(newestEntry, /<title>Чай &amp; кофе<\/title>/);
  assert.match(newestEntry, /<published>2026-12-06T00:00:00\.000Z<\/published>/);
  assert.match(newestEntry, /<updated>2026-12-07T00:00:00\.000Z<\/updated>/);
  assert.match(olderEntry, /<updated>2026-12-09T00:00:00\.000Z<\/updated>/);
});

const variants = [
  { file: `${slug}-16x9.webp`, width: 1536, height: 864 },
  { file: `${slug}-4x3.webp`, width: 1200, height: 900 },
  { file: `${slug}-1x1.webp`, width: 1200, height: 1200 },
];
const requestCover = (file: string) => getCover(new Request("https://example.test/blog-images"), {
  params: Promise.resolve({ file }),
});

test("published covers have three opaque WebP variants with the advertised sizes", async () => {
  assert.deepEqual((await generateStaticParams()).map(({ file }) => file).sort(), [
    ...variants.map(({ file }) => file),
    "prilozhenie-chinachild-16x9.webp", "prilozhenie-chinachild-4x3.webp", "prilozhenie-chinachild-1x1.webp",
  ].sort());
  for (const { file, width, height } of variants) {
    const response = await requestCover(file);
    assert.equal(response.status, 200, file);
    assert.equal(response.headers.get("content-type"), "image/webp", file);
    const metadata = await sharp(Buffer.from(await response.arrayBuffer())).metadata();
    assert.deepEqual(
      [metadata.format, metadata.width, metadata.height, metadata.hasAlpha],
      ["webp", width, height, false],
      file,
    );
  }
});

test("the app cover also renders at its requested size", async () => {
  const response = await requestCover("prilozhenie-chinachild-4x3.webp");
  assert.equal(response.status, 200);
  const { format, width, height, hasAlpha } = await sharp(Buffer.from(await response.arrayBuffer())).metadata();
  assert.deepEqual([format, width, height, hasAlpha], ["webp", 1200, 900, false]);
});

test("the cover route rejects unsupported ratios and extensions", async () => {
  for (const file of [`${slug}-2x1.webp`, `${slug}-1x1.png`, `${slug}.webp`]) {
    assert.equal((await requestCover(file)).status, 404, file);
  }
  assert.throws(() => coverFor("missing-article"), /missing-article/);
});

test("article JSON-LD advertises the absolute URL and dimensions of each cover", () => {
  const graph = createArticleGraph({
    url: `/blog/${slug}`, title: "Чай", description: "Описание", category: "Блог",
    datePublished: "2026-12-06", dateModified: "2026-12-07", authorSlug: "anastasia-ponomareva",
    breadcrumbs: [], images: coverImages(slug), imageCaption: cover.alt,
  });
  assert.deepEqual((graph["@graph"] as { image?: unknown }[]).find((entry) => entry.image)?.image,
    variants.map(({ file, width, height }) => ({
      "@type": "ImageObject", url: absoluteUrl(`/blog-images/${file}`), width, height,
      contentUrl: absoluteUrl(`/blog-images/${file}`), caption: cover.alt,
      creator: { "@type": "Organization", name: "ChinaChild", url: new URL("/", absoluteUrl("/")).href },
      creditText: "ChinaChild", copyrightNotice: "© ChinaChild",
    })));
});

test("the image sitemap indexes the three article covers instead of the social preview", async () => {
  const response = await getImageSitemap();
  const xml = await response.text();
  const entry = xml.split("<url>").find((part) => part.includes(`<loc>${absoluteUrl(`/blog/${slug}`)}</loc>`));
  assert.ok(entry);
  assert.deepEqual(
    [...entry.matchAll(/<image:loc>([^<]+)<\/image:loc>/g)].map(([, url]) => url).sort(),
    variants.map(({ file }) => absoluteUrl(`/blog-images/${file}`)).sort(),
  );
});

test("cover alt text is carried into both Open Graph and Twitter metadata", () => {
  const input = { title: "Чай", description: "Описание", path: `/blog/${slug}` };
  const imagePath = `${input.path}/opengraph-image`;
  const image = { url: absoluteUrl(imagePath), width: 1200, height: 630, alt: cover.alt };
  const metadata = buildMetadata({ ...input, imagePath, imageAlt: cover.alt, article: { publishedTime: "2026-12-06" } });
  assert.deepEqual(metadata.openGraph?.images, [image]);
  assert.deepEqual(metadata.twitter?.images, [image]);
  assert.deepEqual(buildMetadata({ ...input, imagePath }).twitter?.images, [{ ...image, alt: input.title }]);
  const beginners = buildMetadata({ ...input, path: "/learn/beginners" });
  const fallback = { ...image, url: absoluteUrl("/learn/beginners/opengraph-image"), alt: input.title };
  assert.deepEqual(beginners.openGraph?.images, [fallback]);
  assert.deepEqual(beginners.twitter?.images, [fallback]);
});

test("courses with open enrollment omit cohort dates while preserving their workload", () => {
  const course = courses.find((entry) => entry.timeRequiredIso);
  assert.ok(course);
  const instance = createCourseNode(course).hasCourseInstance;
  assert.ok(instance && typeof instance === "object");
  assert.equal("startDate" in instance, false);
  assert.equal("endDate" in instance, false);
  assert.equal("courseWorkload" in instance && instance.courseWorkload, course.timeRequiredIso);
});
