import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Поиск по сайту — Библиотека";

export default function Image() {
  return renderHeroOg({
    title: "Поиск по сайту",
    section: "Библиотека",
    background: "#f5f5f5",
    artwork: "/blog-art/lens-light-768.webp",
  });
}
