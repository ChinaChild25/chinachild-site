import type { GrammarBlock } from "@/lib/content/types";

type Data = Record<string, unknown>;
const record = (value: unknown): Data =>
  value && typeof value === "object" && !Array.isArray(value) ? (value as Data) : {};
const text = (value: unknown) => (typeof value === "string" ? value.trim() : "");
const list = (value: unknown) => (Array.isArray(value) ? value : []);
const first = (...values: unknown[]) => values.map(text).find(Boolean) ?? "";
const body = (c: Data) => first(c.text_ru, c.text, c.body, c.title_ru, c.title);

export type Scheme = { label: string; parts: { label: string; hint: string }[]; note: string };
export type Example = { hanzi: string; pinyin: string; ru: string; literal: string; audio: string; blockId: string; index: number };
/** Часть статьи под одним заголовком. */
export type LessonPart = {
  title: string;
  text: string[];
  schemes: Scheme[];
  formulas: { formula: string; note: string }[];
  examples: Example[];
  callouts: string[];
  lists: { title: string; items: string[] }[];
};
export type Lesson = {
  parts: LessonPart[];
  related: { slug: string; title: string }[];
  words: { slug: string; hanzi: string; pinyin: string; ru: string }[];
};

/** Блоки статьи раскладываются по смыслу. Новый заголовок начинает новую часть. */
export function readLesson(blocks: readonly GrammarBlock[]): Lesson {
  const lesson: Lesson = { parts: [], related: [], words: [] };
  const open = (title: string) => {
    lesson.parts.push({ title, text: [], schemes: [], formulas: [], examples: [], callouts: [], lists: [] });
  };
  for (const block of blocks) {
    const c = record(block.content);
    if (block.blockType === "related") {
      for (const item of list(c.items ?? c.links).map(record)) {
        const slug = text(item.slug) || (text(item.href).match(/^\/grammar\/([^/?#]+)$/)?.[1] ?? "");
        if (slug && text(item.title)) lesson.related.push({ slug, title: text(item.title) });
      }
      continue;
    }
    if (block.blockType === "vocabulary_links") {
      for (const item of list(c.terms ?? c.items ?? c.links).map(record)) {
        const slug = first(item.slug, item.term_slug);
        const hanzi = first(item.label, item.hanzi, item.display);
        if (slug && hanzi) {
          lesson.words.push({ slug, hanzi, pinyin: text(item.pinyin), ru: first(item.translation_ru, item.ru, item.meaning) });
        }
      }
      continue;
    }
    if (block.blockType === "heading" || lesson.parts.length === 0) {
      open(block.blockType === "heading" ? body(c) : "");
      if (block.blockType === "heading") continue;
    }
    const part = lesson.parts[lesson.parts.length - 1];
    switch (block.blockType) {
      case "paragraph":
        part.text.push(...body(c).split(/\n\n+/).filter(Boolean));
        break;
      case "scheme": {
        const parts = list(c.parts).map(record).flatMap((p) => {
          const label = first(p.label, p.text);
          return label ? [{ label, hint: first(p.hint, p.note) }] : [];
        });
        const label = first(c.label_ru, c.label);
        if (parts.length) part.schemes.push({ label: label === "Схема" ? "" : label, parts, note: first(c.caption, c.text_ru) });
        else if (text(c.formula)) part.formulas.push({ formula: text(c.formula), note: label });
        break;
      }
      case "formula":
        if (text(c.formula) || body(c)) part.formulas.push({ formula: text(c.formula), note: body(c) });
        break;
      case "examples":
        list(c.items ?? c.examples).map(record).forEach((item, index) => {
          if (!text(item.hanzi)) return;
          part.examples.push({
            hanzi: text(item.hanzi),
            pinyin: text(item.pinyin),
            ru: first(item.translation_ru, item.ru, item.translation),
            literal: text(item.literal),
            audio: first(item.audio_url, item.audioUrl),
            blockId: block.id,
            index,
          });
        });
        break;
      case "callout":
        if (body(c)) part.callouts.push(body(c));
        break;
      case "list": {
        const items = list(c.items).map(text).filter(Boolean);
        const mistakes = c.style === "mistakes" || c.style === "checklist";
        if (items.length) part.lists.push({ title: body(c).replace(/:$/, "") || (mistakes ? "Частые ошибки" : ""), items });
        break;
      }
    }
  }
  return lesson;
}

/** Плитка схемы: китайское слово или роль. */
export type Tile = { zh: string; note?: string } | { role: string; note?: string };

/**
 * Схемы из одних ролей («время + подлежащее + глагол») показываем на фразе из примеров статьи.
 * Слова разделены по ролям; пустое место — роли в этой фразе нет.
 */
const SPELLED: Record<string, string> = {
  "число + счётное слово + предмет": "三|支|笔",
  "подлежащее + сказуемое + дополнение": "她|买|水果",
  "время + подлежащее + (время) + место + сказуемое + длительность": "明天上午|我||在学校|学习|",
  "время + подлежащее + (время) + место + действие + длительность": "今天下午|我||在家|学习|",
  "подлежащее + глагол + результат + объект": "我|看|完了|这本书",
  "подлежащее + глагол движения + направление + место / объект": "他|走|进|教室",
  "глагол + глагол": "看|看",
  "время + подлежащее + глагол + объект": "今天|我|学习|中文",
  "подлежащее + время + глагол + объект": "我|今天|去|学校",
};

/** Слово правила стоит иероглифами, роль — словом внутри плитки: пустых клеток не бывает. */
export function schemeTiles(parts: Scheme["parts"], examples: readonly Pick<Example, "hanzi">[] = []): Tile[] {
  const words = SPELLED[parts.map((part) => part.label).join(" + ")]?.split("|");
  // Фразу могли убрать из статьи: тогда остаются роли.
  if (words && examples.some(({ hanzi }) => hanzi.includes(words.join("")))) {
    return parts.map(({ label, hint }, i): Tile =>
      words[i] ? { zh: words[i], note: [label, hint].filter(Boolean).join(", ") } : { role: label, ...(hint && { note: hint }) },
    );
  }
  return parts.flatMap(({ label, hint }): Tile[] => {
    // «常常 / 经常» — два варианта одного места: в клетках первый, оба названы под ними.
    const variants = label.split(" / ");
    const own = variants.length > 1 ? variants.find((v) => /^[\u4e00-\u9fff]+$/.test(v)) : undefined;
    const tiles = (own ?? label).split(/([\u4e00-\u9fff]+)/).flatMap((bit): Tile[] => {
      const word = bit.replace(/[+？！?。]/g, "").trim();
      if (!word) return [];
      return [/^[\u4e00-\u9fff]+$/.test(word) ? { zh: word } : { role: word }];
    });
    const note = [own ? label : "", hint].filter(Boolean).join(", ");
    if (note && tiles.length) tiles[0] = { ...tiles[0], note };
    return tiles;
  });
}
