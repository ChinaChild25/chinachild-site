import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";

export function GET() {
  return renderHeroOg({
    title: "AI-диагностика китайского языка",
    section: "Проверка уровня",
    background: "#d8d3ff",
    artwork: "/blog-art/answer-light-768.webp",
  });
}
