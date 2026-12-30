import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Оставить заявку — Запись на урок";

export default function Image() {
  return renderHeroOg({
    title: "Оставить заявку",
    section: "Запись на урок",
    background: "#cfe3ff",
    artwork: "/blog-art/mail-light-768.webp",
  });
}
