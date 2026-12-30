import { renderHeroOg } from "@/lib/og-templates";
import { libraryImage } from "@/lib/library-art";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "HSK — шкалы и уровни — Словарь";

export default function Image() {
  return renderHeroOg({
    title: "HSK — шкалы и уровни",
    section: "Словарь",
    background: "#d8d3ff",
    artwork: libraryImage("stairs"),
  });
}
