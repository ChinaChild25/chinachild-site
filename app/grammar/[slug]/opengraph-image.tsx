import { notFound } from "next/navigation";
import { renderHeroOg } from "@/lib/og-templates";
import { libraryImage } from "@/lib/library-art";
import {
  getPublicGrammarArticleBySlug,
  getPublicGrammarSlugs,
} from "@/lib/content/grammar";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Статья по грамматике китайского языка ChinaChild";

export async function generateStaticParams() {
  const slugs = await getPublicGrammarSlugs();
  return slugs.map((slug) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

// A tag is too broad: an article about 了 must not show 的 / 得 / 地.
// Only use an example when it illustrates the actual rule.
const ruleImages = new Map([
  ["measure-words", "measure"], ["bi-comparisons", "compare"],
  ["bu-mei-negative-sentences", "negative"], ["negative-sentences", "negative"],
  ["negation-mei", "negative"], ["negation-bu", "negative"],
  ["le", "le"], ["sentence-final-le", "le"], ["telling-time", "clock"],
  ["chinese-numbers", "abacus"], ["numbers-1-100", "abacus"],
  ["ma-questions", "question"], ["guo-experience", "suffix"],
  ["verb-reduplication", "repeat"], ["ba-particle", "colloquial"],
  ["nandao", "rhetorical"], ["basic-sentence-structure", "joinery"],
  ["de-de-de", "particles"], ["zai-location", "preposition"],
  ["hen-adjectives", "adjective"], ["kan-de-dong", "complement"],
]);

export default async function GrammarArticleOgImage({ params }: Params) {
  const { slug } = await params;
  const article = await getPublicGrammarArticleBySlug(slug);

  if (!article) notFound();
  return renderHeroOg({
    title: article.title,
    section: "Грамматика",
    background: "#f8dccd",
    artwork: libraryImage(ruleImages.get(article.slug) ?? "archive"),
  });
}
