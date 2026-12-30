import { renderHeroOg } from "@/lib/og-templates";
import { libraryImage } from "@/lib/library-art";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Китайский словарь — Китайский и русский";

export default function Image() {
  return renderHeroOg({
    title: "Китайский словарь",
    section: "Китайский и русский",
    background: "#edf5cb",
    artwork: libraryImage("dictionary"),
  });
}
