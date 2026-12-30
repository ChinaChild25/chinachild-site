import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Китайский язык для взрослых онлайн с нуля — Курсы";

export default function Image() {
  return renderHeroOg({
    title: "Китайский язык для взрослых онлайн с нуля",
    section: "Курсы",
    background: "#d3d7dd",
    artwork: "/studio/vzroslym-boroda.webp",
  });
}
