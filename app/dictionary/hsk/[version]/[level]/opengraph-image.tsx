import { notFound } from "next/navigation";
import { getPublicHskDeck, getPublicHskVersions } from "@/lib/content/dictionary";
import { hskVersionLabel, hskVersionSlug, normalizeHskVersionParam } from "@/lib/content/labels";
import { levelImage, libraryImage } from "@/lib/library-art";
import { renderHeroOg } from "@/lib/og-templates";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getPublicHskVersions()).flatMap(v =>
    v.decks.map(deck => ({ version: hskVersionSlug(v.id), level: deck.hskLevel })));
}

export default async function Image({ params }: { params: Promise<{ version: string; level: string }> }) {
  const { version, level } = await params;
  const id = normalizeHskVersionParam(version);
  if (!id || !(await getPublicHskDeck(id, level))) notFound();
  return renderHeroOg({
    title: `Слова ${id === "3.0" ? "нового " : ""}HSK ${level}`,
    section: hskVersionLabel(id),
    background: "#dce9a7",
    artwork: levelImage(hskVersionSlug(id), level) ?? libraryImage(id === "3.0" ? "modern" : "classic"),
  });
}
