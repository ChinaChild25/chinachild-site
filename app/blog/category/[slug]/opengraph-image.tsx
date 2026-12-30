import { notFound } from "next/navigation";
import { renderHeroOg } from "@/lib/og-templates";
import { BLOG_HUBS, getHubBySlug } from "@/lib/blog-hubs";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Раздел блога ChinaChild";

export function generateStaticParams() {
  return BLOG_HUBS.map((hub) => ({ slug: hub.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export default async function BlogCategoryOgImage({ params }: Params) {
  const { slug } = await params;
  const hub = getHubBySlug(slug);

  if (!hub) notFound();
  const images: Record<string, string> = {
    hsk: "/heroes/hsk.webp",
    metodika: "/studio/mockups/phone-on-books-writing.webp",
    "for-beginners": "/blog-art/learn-light-768.webp",
    biznes: "/blog-art/sample-light-768.webp",
    shkola: "/heroes/team.webp",
    documents: "/studio/license-folder-1.webp",
    grammar: "/heroes/library/grammar.webp",
  };
  return renderHeroOg({
    title: hub.heading,
    section: "Блог",
    background: "#d8d3ff",
    artwork: images[hub.slug] ?? "/heroes/blog.webp",
  });
}
