import { renderDocumentOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Сведения об образовательной организации — Документы";

export default function Image() {
  return renderDocumentOg({
    title: "Сведения об образовательной организации",
    background: "#f5f5f5",
  });
}
