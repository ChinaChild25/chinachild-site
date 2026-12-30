import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Китайский учат не в Zoom, а в системе — Методика";

export default function Image() {
  return renderHeroOg({
    title: "Китайский учат не в Zoom, а в системе",
    section: "Методика",
    background: "#cfe3ff",
    artwork: "/studio/mockups/phone-on-books-writing.webp",
  });
}
