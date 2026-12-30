import { notFound } from "next/navigation";
import { renderHeroOg } from "@/lib/og-templates";
import { CITY_LOOKS } from "@/components/studio/city-looks";
import { getCityBySlug, getCitySlugs } from "@/lib/cities";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Курсы китайского по городам — ChinaChild";

export function generateStaticParams() {
  return getCitySlugs().map((slug) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

export default async function CityOgImage({ params }: Params) {
  const { slug } = await params;
  const city = getCityBySlug(slug);

  if (!city) notFound();
  const look = CITY_LOOKS[city.slug];
  return renderHeroOg({
    title: `Курсы китайского ${city.inCity}`,
    section: "Города",
    background: look.colors[0],
    color: look.colors[2],
    alignBottom: true,
    artwork: `/studio/city-${city.slug}-3d.webp`,
  });
}
