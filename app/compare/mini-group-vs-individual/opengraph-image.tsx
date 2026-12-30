import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Мини-группа или индивидуально — Сравнение форматов";

export default function Image() {
  return renderHeroOg({
    title: "Мини-группа или индивидуально",
    section: "Сравнение форматов",
    background: "#d3f56b",
    artwork: "/blog-art/group-light-768.webp",
  });
}
