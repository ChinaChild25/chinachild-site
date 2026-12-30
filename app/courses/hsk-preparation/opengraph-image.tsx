import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Подготовка к HSK онлайн — Все уровни от 1 до 6";

export default function Image() {
  return renderHeroOg({
    title: "Подготовка к HSK онлайн",
    section: "Все уровни от 1 до 6",
    background: "#d6bfad",
    artwork: "/studio/photo-podgotovka-hsk.webp",
  });
}
