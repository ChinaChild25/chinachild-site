import assert from "node:assert/strict";
import { mkdir, mkdtemp, rm, writeFile } from "node:fs/promises";
// @ts-expect-error Runtime is Node 24; this repository retains Node 20 type declarations.
import { registerHooks } from "node:module";
import { tmpdir } from "node:os";
import path from "node:path";
import { after, test } from "node:test";
import type { PublicContentSnapshot } from "../../../lib/content/public-snapshot.ts";

const root = new URL("../../../", import.meta.url);
const hooks = registerHooks({
  resolve(specifier: string, context: { parentURL?: string }, next: (specifier: string, context: { parentURL?: string }) => unknown) {
    if (specifier === "server-only") return { url: "data:text/javascript,export {}", shortCircuit: true };
    if (specifier.startsWith("@/")) return next(new URL(`${specifier.slice(2)}.ts`, root).href, context);
    return next(specifier, context);
  },
});

const cwd = process.cwd();
const fixture = await mkdtemp(path.join(tmpdir(), "public-learning-content-"));
process.chdir(fixture);
after(async () => {
  process.chdir(cwd);
  await rm(fixture, { force: true, recursive: true });
});

const { getPublicWordBySlug, searchPublicDictionary } = await import("../../../lib/content/dictionary.ts");
const { getPublicGrammarHomeData, getPublicGrammarArticleBySlug } = await import("../../../lib/content/grammar.ts");
hooks.deregister();

const construction = { id: "term-1", slug: "construction", simplified: "不但…而且…不𠀀", metadata: null };
const legacyExamples = [{ hanzi: "你好", translation_ru: "Привет" }];
const snapshot: PublicContentSnapshot = {
  version: 1, generatedAt: "2026-12-01T00:00:00Z", requestCount: 0, publicWordCount: 2,
  tables: {
    vocabDecks: [], vocabDeckItems: [], vocabTerms: [construction, { id: "term-2", slug: "punctuation", simplified: "… A" }],
    vocabPronunciations: [], vocabSenses: [], vocabExamples: [], vocabAudioAssets: [],
    vocabCharacters: [{ id: "character-1", hanzi: "不" }],
    characterStrokeAssets: [{ character_id: "character-1", strokes: ["M 0 0 L 10 10"] }],
    grammarArticles: Array.from({ length: 108 }, (_, index) => ({
      id: `article-${index}`, slug: `article-${index}`, title: `Правило ${index}`,
      locale: "ru", metadata: { priority: index },
    })),
    grammarBlocks: [
      { id: "block-1", article_id: "article-0", order_index: 0, block_type: "examples", content: { examples: legacyExamples } },
      { id: "block-2", article_id: "article-0", order_index: 1, block_type: "examples", content: { items: legacyExamples } },
    ],
    grammarTags: [], grammarSections: [], grammarArticleTags: [], grammarArticleSections: [],
  },
};
await mkdir(".generated");
await writeFile(".generated/public-content-snapshot.json", JSON.stringify(snapshot));

test("word detail lists unique Han characters in order and omits punctuation from stroke tiles", async () => {
  const word = await getPublicWordBySlug(construction.slug);
  assert.ok(word);
  assert.deepEqual(word.characters.map(({ hanzi }) => hanzi), ["不", "但", "而", "且", "𠀀"]);
  assert.deepEqual(word.characters[0].strokes, ["M 0 0 L 10 10"]);
  assert.equal(word.characters.at(-1)?.strokes, null);
  assert.deepEqual((await getPublicWordBySlug("punctuation"))?.characters, []);
});

test("grammar browse honors limits above 105 while retaining the default and lower bound", async () => {
  for (const [limit, count] of [[undefined, 21], [0, 1], [107, 107], [120, 108]] as const) {
    const result = await getPublicGrammarHomeData({ limit });
    assert.equal(result.totalArticles, 108);
    assert.equal(result.articles.length, count);
    assert.equal(result.articles.at(-1)?.slug, `article-${count - 1}`);
  }
});

test("grammar examples stored under examples remain visible to consumers that prefer items", async () => {
  const article = await getPublicGrammarArticleBySlug("article-0");
  assert.ok(article);
  assert.deepEqual(article.blocks.map(({ content }) => content), [
    { examples: legacyExamples },
    { items: legacyExamples },
  ]);
});

test("dictionary search distinguishes a failed lookup from a genuine empty result", async (t) => {
  const config = { NEXT_PUBLIC_SUPABASE_URL: "https://dictionary-fixture.invalid", NEXT_PUBLIC_SUPABASE_ANON_KEY: "fixture-only" };
  const previous = Object.fromEntries(Object.keys(config).map((key) => [key, process.env[key]]));
  Object.assign(process.env, config);
  t.after(() => {
    for (const [key, value] of Object.entries(previous)) {
      if (value === undefined) delete process.env[key];
      else process.env[key] = value;
    }
    globalThis.__chinachild_public_supabase = undefined;
  });

  let failure: string | undefined;
  let directMatch = false;
  const fetch = t.mock.method(globalThis, "fetch", async (input: string | URL) => {
    const url = new URL(input);
    assert.equal(url.origin, config.NEXT_PUBLIC_SUPABASE_URL);
    const table = url.pathname.split("/").at(-1);
    const lookup = url.searchParams.has("limit");
    if ((lookup && table === failure) || (table === "vocab_terms" && !lookup && failure === "hydrate")) {
      return Response.json({ message: `fixture failure: ${failure}` }, { status: 500 });
    }
    return Response.json(table === "vocab_terms" && directMatch
      ? [lookup ? { id: construction.id, metadata: null } : { ...construction, default_display: construction.simplified }]
      : []);
  });

  assert.equal((await searchPublicDictionary("пример")).total, 0);
  for (const table of ["vocab_terms", "vocab_pronunciations", "vocab_senses"]) {
    failure = table;
    await assert.rejects(searchPublicDictionary("пример"), new Error(`Dictionary search failed: fixture failure: ${table}`));
  }

  directMatch = true;
  failure = "vocab_pronunciations";
  assert.deepEqual((await searchPublicDictionary("пример")).hits.map(({ slug }) => slug), [construction.slug]);
  failure = "hydrate";
  await assert.rejects(searchPublicDictionary("пример"), /Dictionary search failed: fixture failure: hydrate/);
  assert.ok(fetch.mock.callCount() > 0);
});
