import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Преподаватели ChinaChild — Команда";

export default function Image() {
  return renderHeroOg({
    title: "Преподаватели ChinaChild",
    section: "Команда",
    background: "#d8d3ff",
    artwork: "/heroes/team.webp",
  });
}
