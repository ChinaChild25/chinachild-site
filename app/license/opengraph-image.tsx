import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Образовательная лицензия ChinaChild — Документы";

export default function Image() {
  return renderHeroOg({
    title: "Образовательная лицензия ChinaChild",
    section: "Документы",
    background: "#d8d3ff",
    alignBottom: true,
    artwork: "/home-redesign/litsenzirovannaya-programma-hsk-1-2.webp",
  });
}
