import { notFound } from "next/navigation";
import { renderHeroOg } from "@/lib/og-templates";
import { careers } from "@/lib/careers";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Вакансия в ChinaChild";

export function generateStaticParams() {
  return careers.map((career) => ({ slug: career.slug }));
}

type Params = { params: Promise<{ slug: string }> };

export default async function CareerOgImage({ params }: Params) {
  const { slug } = await params;
  const career = careers.find((item) => item.slug === slug);

  if (!career) notFound();
  return renderHeroOg({
    title: career.title,
    section: "Вакансии",
    background: "#e7e6ff",
    artwork: career.image,
  });
}
