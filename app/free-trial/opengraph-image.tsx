import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Бесплатный пробный урок китайского — Знакомство со школой";

export default function Image() {
  return renderHeroOg({
    title: "Бесплатный пробный урок китайского",
    section: "Знакомство со школой",
    background: "#14202c",
    color: "#ffffff",
    artwork: "/studio/teacher-hello.jpg",
  });
}
