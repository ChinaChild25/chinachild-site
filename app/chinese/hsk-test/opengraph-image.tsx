import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Узнайте свой уровень китайского — Бесплатный тест HSK 1–4";

export default function Image() {
  return renderHeroOg({
    title: "Узнайте свой уровень китайского",
    section: "Бесплатный тест HSK 1–4",
    background: "#d8d3ff",
    artwork: "/hsk-test/hero-people.webp",
  });
}
