import { renderHeroOg } from "@/lib/og-templates";
import { libraryImage } from "@/lib/library-art";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Теги по грамматике — Грамматика";

export default function Image() {
  return renderHeroOg({
    title: "Теги по грамматике",
    section: "Грамматика",
    background: "#f5f5f5",
    artwork: libraryImage("tags"),
  });
}
