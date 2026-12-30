import { notFound } from "next/navigation";
import { getPublicHskVersions } from "@/lib/content/dictionary";
import { hskVersionLabel, hskVersionSlug, normalizeHskVersionParam } from "@/lib/content/labels";
import { libraryImage } from "@/lib/library-art";
import { renderHeroOg } from "@/lib/og-templates";

export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  return (await getPublicHskVersions()).map(v => ({ version: hskVersionSlug(v.id) }));
}

export default async function Image({ params }: { params: Promise<{ version: string }> }) {
  const version = normalizeHskVersionParam((await params).version);
  if (!version) notFound();
  return renderHeroOg({
    title: hskVersionLabel(version),
    section: "Словарь · Все уровни",
    background: "#d8d3ff",
    artwork: libraryImage(version === "3.0" ? "modern" : "classic"),
  });
}
