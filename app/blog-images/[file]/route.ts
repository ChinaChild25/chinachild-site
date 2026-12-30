import { getBlogPostSlugs } from "@/lib/blog";
import { artworkXmp } from "@/lib/artwork-xmp.mjs";
import { coverFor, coverFormats, coverImages } from "@/lib/blog-art";
import { renderBlogArt } from "@/lib/blog-art-render";

export const dynamic = "force-static";
export const dynamicParams = false;

export async function generateStaticParams() {
  const slugs = await getBlogPostSlugs();
  return slugs.flatMap(slug => coverImages(slug).map(({ file }) => ({ file })));
}

export async function GET(_request: Request, { params }: { params: Promise<{ file: string }> }) {
  const { file } = await params;
  const match = /^([a-z0-9-]+)-(\d+x\d+)\.webp$/.exec(file);
  const format = coverFormats.find(f => f.ratio === match?.[2]);
  if (!match || !format) return new Response(null, { status: 404 });
  const image = await renderBlogArt(match[1], format.width, format.height);
  const bytes = await image.withXmp(artworkXmp(coverFor(match[1]).alt)).webp({ quality: 88 }).toBuffer();
  return new Response(new Uint8Array(bytes), { headers: { "Content-Type": "image/webp" } });
}
