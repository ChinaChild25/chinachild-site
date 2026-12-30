import { notFound } from "next/navigation";
import { renderHeroOg } from "@/lib/og-templates";
import { hskLevels, getHskLevelBySlug } from "@/lib/hsk-levels";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Уровень HSK — ChinaChild";

export function generateStaticParams() {
  return hskLevels.map((level) => ({ slug: level.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export default async function HskOgImage({ params }: Params) {
  const { slug } = await params;
  const level = getHskLevelBySlug(slug);

  if (!level) notFound();
  const background = ["#d3f56b", "#cfe3ff", "#ffb9ae", "#cdbeff", "#1f5bff", "#2b3d28"][level.level - 1];
  return renderHeroOg({
    title: `HSK ${level.level}`,
    section: "Экзамен и подготовка",
    background: background,
    color: level.level > 4 ? "#ffffff" : "#1f1f1f",
    artwork: `/dictionary/new-hsk-${level.level}.webp`,
  });
}
