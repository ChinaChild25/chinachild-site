import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Корпоративное обучение китайскому языку — Для компаний";

export default function Image() {
  return renderHeroOg({
    title: "Корпоративное обучение китайскому языку",
    section: "Для компаний",
    background: "#ffb9ae",
    artwork: "/home-redesign/korporativnyy-kitajskiy-gruppa-sotrudnikov.webp",
  });
}
