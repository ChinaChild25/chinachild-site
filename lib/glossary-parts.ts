import type { GlossaryTerm } from "@/lib/glossary";

/** Китайское слово термина: крупный знак страницы и подпись у соседних терминов. */
const SIGNS: Readonly<Record<string, string>> = {
  "anki-chinese": "卡片", "ba-construction": "把", bihua: "笔画", bushou: "部首", cantonese: "粤语", chengyu: "成语", "chun-jie": "春节",
  "confucius-institute": "孔子学院", erhua: "儿化", "hong-bao": "红包", hsk: "汉考", "hsk-3-0": "汉考", hskk: "口试", ieroglify: "汉字",
  kalligrafiya: "书法", "le-particle": "了", liangci: "量词", liushu: "六书", mandarin: "官话", palladiy: "译音", pinyin: "拼音", pleco: "词典",
  putonghua: "普通话", radikaly: "偏旁", "shengmu-yunmu": "声母", "shi-de": "是的", "simplified-vs-traditional": "简繁", "taiwan-mandarin": "国语",
  tony: "声调", wechat: "微信",
};
export const termSign = (slug: string) => SIGNS[slug] ?? "词";

export type TermPart = { title: string; html: string; sign: string };

const strip = (html: string) => html.replace(/<[^>]+>/g, "").replace(/\s+/g, " ").trim();

/** Китайские слова внутри готового HTML получают свой шрифт, теги не меняются. */
const markChinese = (html: string) =>
  html.replace(/(<[^>]+>)|([\u4e00-\u9fff][\u4e00-\u9fff，。？！、…]*)/g, (_, tag, run) => tag ?? `<span lang="zh">${run}</span>`);

/** Первая мысль абзаца становится заголовком, остальное раскрывается. Текст не меняется и не повторяется. */
function split(block: string): { title: string; html: string } {
  const whole = { title: "", html: block };
  const match = block.match(/^<p>([\s\S]*?)<\/p>([\s\S]*)$/);
  if (!match) return whole;
  const [, body, after] = match;
  const bold = body.match(/^<strong>([^<]+)<\/strong>\s*[.:—-]*\s*([\s\S]*)$/);
  if (bold) return { title: strip(bold[1]).replace(/[.:]$/, ""), html: bold[2] ? `<p>${bold[2]}</p>${after}` : after };
  // Заголовок берётся только из куска без ссылок и незакрытых тегов.
  const fits = (at: number) => at > 0 && !body.slice(0, at).includes("<a ") && strip(body.slice(0, at)).length < 130;
  const sentence = body.search(/(?<=(?:[а-яёa-z»]{3}|\))[.!?])\s+(?=[А-ЯЁA-Z«])/);
  if (fits(sentence)) return { title: strip(body.slice(0, sentence)).replace(/\.$/, ""), html: `<p>${body.slice(sentence).trim()}</p>${after}` };
  const colon = body.indexOf(": ");
  if (fits(colon)) return { title: strip(body.slice(0, colon)), html: `<p>${body.slice(colon + 2)}</p>${after}` };
  return fits(body.length) ? { title: strip(body).replace(/[.:]$/, ""), html: after } : whole;
}

/** Статья термина: вступление и части, которые раскрываются по одной. */
export function termParts({ slug, bodyHtml }: Pick<GlossaryTerm, "slug" | "bodyHtml">): { lead: string; parts: TermPart[] } {
  const [intro, ...rest] = bodyHtml.split(/<h2[^>]*>/);
  // Без подзаголовков первый абзац открывает статью, остальные идут следом.
  const end = intro.indexOf("</p>") + 4;
  const blocks =
    intro.slice(end).match(/<p>[\s\S]*?<\/p>(?:\s*<(?:ul|ol|table|blockquote|div)[\s\S]*?<\/(?:ul|ol|table|blockquote|div)>)*|<(?:ul|ol)[\s\S]*?<\/(?:ul|ol)>/g) ?? [];
  const sections = rest.map((part) => {
    const [title, html] = part.split("</h2>");
    return { title: strip(title), html };
  });
  // Знак у каждой части свой; если своего китайского слова в тексте нет, знака нет.
  const used = new Set([termSign(slug)]);
  const parts = [...blocks.map(split), ...sections].filter((part) => part.title || part.html.trim()).map((part) => {
    const free = (strip(`${part.title} ${part.html}`).match(/[\u4e00-\u9fff]+/g) ?? []).filter((word) => word.length < 5 && !used.has(word));
    const sign = free.find((word) => word.length < 3) ?? free[0] ?? "";
    used.add(sign);
    return { title: part.title, html: markChinese(part.html.trim()), sign };
  });
  return { lead: markChinese(intro.slice(0, end)), parts };
}
