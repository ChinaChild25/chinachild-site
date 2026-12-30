import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Курсы китайского языка онлайн — Курсы";

export default function Image() {
  return renderHeroOg({
    title: "Курсы китайского языка онлайн",
    section: "Курсы",
    background: "#ffb9ae",
    artwork: "/studio/urok-doma.webp",
  });
}
