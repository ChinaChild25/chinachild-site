import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Репетитор по китайскому языку онлайн — Индивидуальные занятия";

export default function Image() {
  return renderHeroOg({
    title: "Репетитор по китайскому языку онлайн",
    section: "Индивидуальные занятия",
    background: "#cfe3ff",
    artwork: "/studio/repetitor-tetradi.webp",
  });
}
