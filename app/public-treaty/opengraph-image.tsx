import { renderDocumentOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Публичная оферта на оказание платных образовательных услуг — Документы";

export default function Image() {
  return renderDocumentOg({
    title: "Публичная оферта на оказание платных образовательных услуг",
    background: "#f5f5f5",
  });
}
