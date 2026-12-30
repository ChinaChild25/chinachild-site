import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Курс китайского языка для детей онлайн — Курсы";

export default function Image() {
  return renderHeroOg({
    title: "Курс китайского языка для детей онлайн",
    section: "Курсы",
    background: "#d3f56b",
    artwork: "/heroes/kitajskij-dlya-detej-card.webp",
  });
}
