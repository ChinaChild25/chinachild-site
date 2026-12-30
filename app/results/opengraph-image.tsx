import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Что получают ученики ChinaChild — Результаты";

export default function Image() {
  return renderHeroOg({
    title: "Что получают ученики ChinaChild",
    section: "Результаты",
    background: "#8478e2",
    color: "#ffffff",
    artwork: "/heroes/rezultaty-uchenikov-chinachild-optimized.webp",
  });
}
