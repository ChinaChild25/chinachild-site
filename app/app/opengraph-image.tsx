import { renderBlogArt } from "@/lib/blog-art-render";
import { renderHeroOg } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";
export const alt = "Приложение для изучения китайского — iOS и Android";

export default async function Image() {
  const scene = await renderBlogArt("prilozhenie-chinachild", 580, 510);
  return renderHeroOg({
    title: "Приложение для изучения китайского",
    section: "iOS и Android",
    background: "#c8baff",
    artwork: await scene.png().toBuffer(),
  });
}
