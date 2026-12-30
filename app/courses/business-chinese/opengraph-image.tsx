import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Бизнес-китайский для команд и сотрудников — Курсы";

export default function Image() {
  return renderHeroOg({
    title: "Бизнес-китайский для команд и сотрудников",
    section: "Курсы",
    background: "#2b3d28",
    color: "#ffffff",
    artwork: "/studio/photo-biznes-kitajskij.webp",
  });
}
