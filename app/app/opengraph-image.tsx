import { renderSectionOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Приложение ChinaChild для iOS и Android";

export default function Image() {
  return renderSectionOg({
    badge: "iOS и Android",
    title: "Приложение для учеников ChinaChild",
    subtitle: "Видеоуроки, тренажёр иероглифов, карточки HSK и проверка произношения.",
    footer: "chinachild.ru / app",
    background: "#e4e2fb",
    imagePath: "/og/app.png",
    imageMime: "image/png",
    cta: "Смотреть приложение",
  });
}
