import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Курсы китайского языка в России — Города";

export default function Image() {
  return renderHeroOg({
    title: "Курсы китайского языка в России",
    section: "Города",
    background: "#efefed",
    artwork: "/heroes/kursy-kitajskogo-v-gorodah-rossii.webp",
  });
}
