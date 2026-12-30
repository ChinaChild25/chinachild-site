import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Делать китайский ближе. Вместе. — Карьера";

export default function Image() {
  return renderHeroOg({
    title: "Делать китайский ближе. Вместе.",
    section: "Карьера",
    background: "#dce8ff",
    artwork: "/careers/chinachild-online-teacher-hero-poster.webp",
  });
}
