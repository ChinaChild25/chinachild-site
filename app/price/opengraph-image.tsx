import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Сколько стоит обучение китайскому в ChinaChild — Цены";

export default function Image() {
  return renderHeroOg({
    title: "Сколько стоит обучение китайскому в ChinaChild",
    section: "Цены",
    background: "#d8d3ff",
    artwork: "/heroes/price.webp",
  });
}
