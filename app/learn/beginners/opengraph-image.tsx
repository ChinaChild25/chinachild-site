import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Китайский язык с нуля — План для начинающих";

export default function Image() {
  return renderHeroOg({
    title: "Китайский язык с нуля",
    section: "План для начинающих",
    background: "#cdbeff",
    artwork: "/blog-art/learn-light-768.webp",
  });
}
