import { levelArtwork } from "@/lib/hsk-test/artwork";
import { notFound } from "next/navigation";
import { renderHeroOg } from "@/lib/og-templates";
import { getHskTestLevelBySlug, hskTestLevels } from "@/lib/hsk-test/levels";

// Node.js runtime — required because we export generateStaticParams to
// prerender one image per level (edge runtime can't combine the two).
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Тест на уровень HSK — ChinaChild";

// Next.js 15 passes route params as a Promise — must await them inside the
// generator. Without this, params.level is undefined and the image falls
// back to level 1 silently for every per-level page.
type Params = { params: Promise<{ level: string }> };

export async function generateStaticParams() {
  return hskTestLevels.map((l) => ({ level: l.slug }));
}

export default async function HskLevelOgImage({ params }: Params) {
  const { level } = await params;
  const meta = getHskTestLevelBySlug(level);

  if (!meta) notFound();
  return renderHeroOg({
    title: `Тест HSK ${meta.level}`,
    section: "Проверка уровня",
    background: "#ececec",
    artwork: levelArtwork[meta.level].src,
  });
}
