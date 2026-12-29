import catalog from "@/content/blog-art.json";
import covers from "@/content/blog-covers.json";

type Artwork = { light: string[]; dark: string[]; alt: string };
export const artwork: Readonly<Record<string, Artwork>> = {
  ...catalog,
  "app-showcase": {
    light: ["#c8baff", "#321679"], dark: ["#514584", "#f4efff"],
    alt: "Девушка с телефоном и экран тренировки письма иероглифов в приложении ChinaChild",
  },
};

export function coverFor(slug: string) {
  const id = Object.hasOwn(covers, slug) && covers[slug as keyof typeof covers];
  if (!id || !artwork[id]?.alt) throw new Error(`Проверьте обложку и её описание для ${slug}`);
  return { id, ...artwork[id] };
}

export const coverFormats = [
  { ratio: "16x9", width: 1536, height: 864 },
  { ratio: "4x3", width: 1200, height: 900 },
  { ratio: "1x1", width: 1200, height: 1200 },
];

export function coverImages(slug: string) {
  return coverFormats.map(({ ratio, width, height }) => {
    const file = `${slug}-${ratio}.webp`;
    return { file, path: `/blog-images/${file}`, width, height };
  });
}
