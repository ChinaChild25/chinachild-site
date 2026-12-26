import assert from "node:assert/strict";
import { readdirSync, readFileSync } from "node:fs";
import test from "node:test";
import { fitMetadataTitle } from "../../lib/metadata-title.ts";

const BROKEN_END = /(?:[,;:—–-]|\s(?:и|или|а|в|во|на|с|со|к|о|об|от|до|из|за|по|для|что|как|каком|какой))$/iu;
const field = (source: string, name: string) =>
  source.match(new RegExp(`^${name}:\\s*"?(.*?)"?\\s*$`, "m"))?.[1];

test("article search titles are never cut in the middle of a phrase", () => {
  for (const directory of ["content/blog", "content/scheduled-blog"]) {
    for (const file of readdirSync(directory).filter((name) => name.endsWith(".mdx"))) {
      const source = readFileSync(`${directory}/${file}`, "utf8");
      const seoTitle = field(source, "seoTitle");
      const shown = fitMetadataTitle(`${seoTitle ?? field(source, "title")} | Блог ChinaChild`);
      assert.doesNotMatch(shown, BROKEN_END, `${file}: ${shown}`);
      if (seoTitle) assert.ok(shown.startsWith(seoTitle), `${file}: seoTitle is still cut to "${shown}"`);
    }
  }
});

test("long titles end on a complete clause", () => {
  const cases = [
    ["菊花 (júhuā) — Растение с красивыми цветами, которое часто используют в чае | Китайский словарь ChinaChild", "菊花 (júhuā) — Растение с красивыми цветами"],
    ["桌子 (zhuōzi) — Стол, столик; предмет мебели с плоской поверхностью | Китайский словарь ChinaChild", "桌子 (zhuōzi) — Стол, столик"],
    ["О школе ChinaChild — онлайн-школа китайского языка с лицензией Москвы", "О школе ChinaChild — онлайн-школа китайского языка"],
    ["聊天 (liáo tiān) — болтать; общаться | Китайский словарь ChinaChild", "聊天 (liáo tiān) — болтать; общаться | Китайский словарь"],
    ["Короткий заголовок", "Короткий заголовок"],
  ];
  for (const [title, expected] of cases) assert.equal(fitMetadataTitle(title), expected);
});

test("page titles do not name another company", () => {
  assert.doesNotMatch(readFileSync("app/chinese/hsk-test/page.tsx", "utf8"), /Яндекс Практикум/);
});
