import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Курсы китайского языка — Все программы ChinaChild";

export default function Image() {
  return renderHeroOg({
    title: "Курсы китайского языка",
    section: "Все программы ChinaChild",
    background: "#d8d3ff",
    artwork: "/blog-art/learn-light-768.webp",
  });
}
