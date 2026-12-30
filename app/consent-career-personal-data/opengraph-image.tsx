import { renderDocumentOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Согласие кандидата на обработку персональных данных — Документы";

export default function Image() {
  return renderDocumentOg({
    title: "Согласие кандидата на обработку персональных данных",
    background: "#cfe3ff",
  });
}
