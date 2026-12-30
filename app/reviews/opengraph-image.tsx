import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Отзывы учеников ChinaChild — О школе";

export default function Image() {
  return renderHeroOg({
    title: "Отзывы учеников ChinaChild",
    section: "О школе",
    background: "#f5f5f5",
    artwork: "/heroes/otzyvy-uchenikov.webp",
  });
}
