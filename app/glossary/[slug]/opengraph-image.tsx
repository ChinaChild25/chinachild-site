import { notFound } from "next/navigation";
import { renderHeroOg } from "@/lib/og-templates";
import { getGlossarySlugs, getGlossaryTermBySlug } from "@/lib/glossary";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Глоссарий китайского языка — ChinaChild";

export async function generateStaticParams() {
  const slugs = await getGlossarySlugs();
  return slugs.map((slug) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

export default async function GlossaryOgImage({ params }: Params) {
  const { slug } = await params;
  const term = await getGlossaryTermBySlug(slug);

  if (!term) notFound();
  return renderHeroOg({
    title: term.term,
    section: "Глоссарий",
    background: "#dce9a7",
    artwork: "/heroes/glossary.webp",
  });
}
