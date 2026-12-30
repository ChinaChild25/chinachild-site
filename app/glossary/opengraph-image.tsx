import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Термины и понятия китайского языка — Глоссарий";

export default function Image() {
  return renderHeroOg({
    title: "Термины и понятия китайского языка",
    section: "Глоссарий",
    background: "#dce9a7",
    artwork: "/heroes/glossary.webp",
  });
}
