import { notFound } from "next/navigation";
import { renderHeroOg } from "@/lib/og-templates";
import { libraryImage, topicArt } from "@/lib/library-art";
import { getPublicGrammarTagBySlug, getPublicGrammarTags } from "@/lib/content/grammar";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Тег грамматики китайского языка ChinaChild";

export async function generateStaticParams() {
  const groups = await getPublicGrammarTags();
  return groups.flatMap((group) => group.tags.map((tag) => ({ slug: tag.slug })));
}

type Params = { params: Promise<{ slug: string }> };

export default async function GrammarTagOgImage({ params }: Params) {
  const { slug } = await params;
  const { tag } = await getPublicGrammarTagBySlug(slug);

  if (!tag) notFound();
  return renderHeroOg({
    title: tag.labelRu,
    section: "Грамматика · Тег",
    background: "#dce9a7",
    artwork: libraryImage(topicArt(tag.slug)),
  });
}
