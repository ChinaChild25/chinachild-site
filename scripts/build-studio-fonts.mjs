// Урезанные китайские шрифты для страниц студии: только те знаки, что есть в
// исходниках. Запускать после добавления новых иероглифов:
//   node scripts/build-studio-fonts.mjs
// Шрифты под OFL: LXGW WenKai TC, Noto Sans SC (знаки препинания), Noto Serif SC, Chiron GoRound TC.
import { readdirSync, readFileSync, writeFileSync } from "node:fs";
import path from "node:path";

const SOURCES = ["components/studio", "lib/cities.ts", "lib/hsk-levels.ts"];
// Знаки правил грамматики лежат в своём файле: он скачивается только там.
const RULES = "components/studio/rule-signs.ts";
// В WenKai TC эти знаки нарисованы по-тайваньски, поэтому берутся из другого шрифта.
const MAINLAND = "没别总青内清";
const GLASS = "你好";
const HAN = /[\u4e00-\u9fff]/;
const drawn = (c) => HAN.test(c) && !MAINLAND.includes(c);
const MARKS = /[\u3000-\u303f\uff00-\uffef]/;
// Google отдаёт woff2 только браузерам.
const USER_AGENT =
  "Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/130.0 Safari/537.36";

function* files(target) {
  if (/\.\w+$/.test(target)) {
    yield target;
    return;
  }
  for (const entry of readdirSync(target)) yield* files(path.join(target, entry));
}

async function build(family, weight, characters, output) {
  const text = [...new Set(characters)].sort().join("");
  const url = `https://fonts.googleapis.com/css2?family=${family.replaceAll(" ", "+")}:wght@${weight}&text=${encodeURIComponent(text)}`;
  const css = await (await fetch(url, { headers: { "User-Agent": USER_AGENT } })).text();
  const source = css.match(/url\((https[^)]+)\)/)?.[1];
  if (!source) throw new Error(`Нет файла шрифта ${family}`);
  const font = Buffer.from(await (await fetch(source)).arrayBuffer());
  writeFileSync(path.join("public/fonts", output), font);
  console.log(`${output}: ${text.length} знаков, ${Math.round(font.length / 1024)} КБ`);
}

const pages = [
  "app/free-trial/page.tsx",
  "app/cities/[slug]/page.tsx",
  "app/methodology/page.tsx",
  "app/compare/mini-group-vs-individual/page.tsx",
  "app/courses/chinese-for-adults/page.tsx",
  "app/courses/chinese-for-kids/page.tsx",
  "app/courses/business-chinese/page.tsx",
  "app/courses/hsk-preparation/page.tsx",
  "app/courses/online-chinese/page.tsx",
  "app/repetitor-kitayskogo/page.tsx",
  "app/hsk/[slug]/page.tsx",
  "app/about/page.tsx",
  "app/app/page.tsx",
  "app/cities/page.tsx",
  "app/corporate/page.tsx",
  "app/courses/page.tsx",
  "app/learn/beginners/page.tsx",
  "app/learn/hsk/page.tsx",
  "app/results/page.tsx",
  "app/dictionary/page.tsx",
  "app/grammar/page.tsx",
  "app/search/page.tsx",
  "app/zayavka/page.tsx",
  "app/blog/category/[slug]/page.tsx",
];
const text = [...SOURCES.flatMap((source) => [...files(source)]), ...pages]
  .filter((file) => file !== RULES)
  .map((file) => readFileSync(file, "utf8"))
  .join("");
const characters = [...text];
const rules = [...readFileSync(RULES, "utf8")].filter((c) => drawn(c) && !text.includes(c));

await build("LXGW WenKai TC", 700, characters.filter(drawn), "studio-kai.woff2");
await build("LXGW WenKai TC", 700, rules, "studio-kai-rules.woff2");
await build("Noto Serif SC", 700, [...MAINLAND], "studio-kai-mainland.woff2");
await build("Noto Sans SC", 700, characters.filter((c) => MARKS.test(c)), "studio-kai-marks.woff2");
await build("Chiron GoRound TC", 600, [...GLASS], "studio-round.woff2");
