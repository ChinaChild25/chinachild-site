import { getPublicWordBySlug } from "@/lib/content/dictionary";
import { mainMeaning } from "@/lib/content/word-search-text";
import { libraryImage } from "@/lib/library-art";
import { renderHeroOg } from "@/lib/og-templates";
import { wordPlate } from "@/lib/word-plate";

// A crawler requesting a card must not trigger a static build for the entire dictionary.
export async function GET(_request: Request, { params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const word = await getPublicWordBySlug(slug);
  if (!word) return new Response(null, { status: 404 });
  const image = await renderHeroOg({
    title: word.simplified,
    pinyin: word.primaryPinyin ?? undefined,
    meaning: mainMeaning(word.baseTranslationRu) ?? undefined,
    section: "Китайский словарь",
    artwork: libraryImage("dictionary"),
    background: wordPlate(word.simplified)[0],
  });
  image.headers.set("Cache-Control", "public, max-age=3600, s-maxage=86400");
  return image;
}
