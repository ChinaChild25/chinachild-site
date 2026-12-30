import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Онлайн-школа китайского языка — Разговорный уровень за 6 месяцев";

export default function Image() {
  return renderHeroOg({
    title: "Онлайн-школа китайского языка",
    section: "Разговорный уровень за 6 месяцев",
    background: "#d8d3ff",
    artwork: "/blog-art/lesson-light-768.webp",
  });
}
