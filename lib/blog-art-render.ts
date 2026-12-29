import sharp from "sharp";
import { coverFor } from "./blog-art";

// Social networks and crawlers need a single, self-contained image on an opaque background.
export async function renderBlogArt(slug: string, width: number, height: number) {
  const { id, light } = coverFor(slug);
  const background = light[0];
  if (id === "app-showcase") {
    const screen = await sharp("public/studio/app-writing.webp").resize(505).png().toBuffer();
    const photo = await sharp("public/studio/app-girl.webp")
      .composite([{ input: screen, left: 860, top: 94 }]).png().toBuffer();
    return sharp(photo).resize(width, height, { fit: "contain", background }).flatten({ background });
  }
  return sharp(`public/blog-art/${id}-light-1536.webp`)
    .resize(width, height, { fit: "contain", background }).flatten({ background });
}
