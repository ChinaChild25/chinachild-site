import { notFound } from "next/navigation";
import { renderHeroOg } from "@/lib/og-templates";
import { libraryImage, topicArt } from "@/lib/library-art";
import {
  getPublicGrammarSectionBySlug,
  getPublicGrammarSections,
} from "@/lib/content/grammar";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Раздел грамматики китайского языка ChinaChild";

export async function generateStaticParams() {
  const sections = await getPublicGrammarSections();
  return sections.map((section) => ({ slug: section.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export default async function GrammarSectionOgImage({ params }: Params) {
  const { slug } = await params;
  const { section } = await getPublicGrammarSectionBySlug(slug);

  if (!section) notFound();
  return renderHeroOg({
    title: section.titleRu,
    section: "Грамматика · Раздел",
    background: "#cddcee",
    artwork: libraryImage(topicArt(section.slug)),
  });
}
