import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Лицензированная онлайн-школа китайского языка — О ChinaChild";

export default function Image() {
  return renderHeroOg({
    title: "Лицензированная онлайн-школа китайского языка",
    section: "О ChinaChild",
    background: "#ff6338",
    artwork: "/studio/license-folder-1.webp",
  });
}
