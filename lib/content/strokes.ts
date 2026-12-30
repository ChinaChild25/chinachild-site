import "server-only";
import { getPublicContentSnapshot } from "@/lib/content/public-snapshot";

/** Контуры черт и средние линии, по которым иероглиф пишется на странице. */
export type Strokes = readonly [outlines: readonly string[], lines: readonly (readonly (readonly number[])[])[]];
/** Знаков без данных в наборе нет: такой знак показывает шрифт. */
export type StrokeSet = Readonly<Record<string, Strokes>>;

export async function getStrokes(text: string): Promise<StrokeSet> {
  const { tables } = await getPublicContentSnapshot();
  const wanted = new Set(text);
  const found: Record<string, Strokes> = {};
  for (const { id, hanzi } of tables.vocabCharacters as { id: string; hanzi: string }[]) {
    if (!wanted.has(hanzi)) continue;
    const row = (tables.characterStrokeAssets as { character_id: string; strokes: unknown; medians: unknown }[])
      .find((asset) => asset.character_id === id);
    if (!Array.isArray(row?.strokes) || !Array.isArray(row.medians)) continue;
    if (!row.strokes.length || row.strokes.length !== row.medians.length) continue;
    found[hanzi] = [row.strokes, row.medians];
  }
  return found;
}
