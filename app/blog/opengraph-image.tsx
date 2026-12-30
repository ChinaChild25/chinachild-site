import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Статьи о китайском языке — Блог";

export default function Image() {
  return renderHeroOg({
    title: "Статьи о китайском языке",
    section: "Блог",
    background: "#edf5cb",
    artwork: "/heroes/blog.webp",
  });
}
