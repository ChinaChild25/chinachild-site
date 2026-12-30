import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Грамматика китайского языка — Справочник";

export default function Image() {
  return renderHeroOg({
    title: "Грамматика китайского языка",
    section: "Справочник",
    background: "#f8dccd",
    artwork: "/heroes/library/grammar.webp",
  });
}
