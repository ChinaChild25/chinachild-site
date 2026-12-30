import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Экзамен HSK — Уровни, слова и подготовка";

export default function Image() {
  return renderHeroOg({
    title: "Экзамен HSK",
    section: "Уровни, слова и подготовка",
    background: "#1f5bff",
    color: "#ffffff",
    artwork: "/heroes/hsk.webp",
  });
}
