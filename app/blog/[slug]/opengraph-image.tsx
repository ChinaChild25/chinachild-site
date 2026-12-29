import { readFile } from "node:fs/promises";
import { ImageResponse } from "next/og";
import { notFound } from "next/navigation";
import { getBlogPostBySlug, getBlogPostSlugs } from "@/lib/blog";
import { socialTitle } from "@/lib/blog-social-title";
import { coverFor } from "@/lib/blog-art";
import { renderBlogArt } from "@/lib/blog-art-render";
import { getOgImageOptions, Logo, OG_FONT_FAMILY } from "@/lib/og-templates";

export const runtime = "nodejs";
export const dynamic = "force-static";
export const size = { width: 1200, height: 630 };
export const contentType = "image/png";

export async function generateStaticParams() {
  const slugs = await getBlogPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

type Params = { params: Promise<{ slug: string }> };

export default async function BlogOgImage({ params }: Params) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);
  if (!post) notFound();

  const { id, light: [background, color], alt } = coverFor(slug);
  const { lines, fontSize } = socialTitle(post.searchTitle);
  const { fonts = [] } = getOgImageOptions();
  const hanzi = /\p{Script=Han}/u.test(post.searchTitle);
  const image = await renderBlogArt(slug, 864, 378);
  const png = await image.png().toBuffer();
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", flexDirection: "column", alignItems: "center",
      background, color, fontFamily: OG_FONT_FAMILY, fontWeight: 700,
    }}>
      <div style={{ display: "flex", alignItems: "center", height: 92, fontSize: 28, letterSpacing: "-1px" }}>
        <Logo size={46} />
        <span style={{ fontWeight: 400, marginLeft: 18 }}>· {post.category}</span>
      </div>
      <div style={{
        width: 1100, height: 129, display: "flex", flexDirection: "column", alignItems: "center",
        justifyContent: "center", fontSize, whiteSpace: "nowrap",
        lineHeight: 1.06, letterSpacing: "-0.045em", textAlign: "center",
      }}>
        {lines.map((text, index) => <span key={index}>{text}</span>)}
      </div>
      <img src={`data:image/png;base64,${png.toString("base64")}`} width={864} height={378}
        alt={alt} style={{ marginTop: id === "app-showcase" ? 31 : 16 }} />
    </div>,
    {
      ...size,
      fonts: hanzi ? [...fonts, {
        name: "WenKai", data: await readFile("public/fonts/blog-reading-kai.ttf"), weight: 700,
      }] : fonts,
    },
  );
}
