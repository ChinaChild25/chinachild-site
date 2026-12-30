import { readFile, readdir, mkdir } from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";
import { existsSync } from "node:fs";
import { artworkXmp } from "../lib/artwork-xmp.mjs";

// Offline only. SVG masters contain a rendered Blender layer and outlined type.
const [root, dest, ...ids] = process.argv.slice(2);
if (!root || !dest) throw new Error("Укажите папку иллюстраций и папку для веб-версий.");
const library = path.basename(root) === "Blender" && existsSync(path.join(root, "..", "SVG"))
  ? path.resolve(root, "..") : root;
const catalog = JSON.parse(await readFile("content/blog-art.json", "utf8"));
await mkdir(dest, { recursive: true });

// Legacy masters outline the brand as lettering. Keep its exact position and
// inherited ink, substituting the header wordmark before encoding any sizes.
const wordmark = await readFile("public/brand/ChinaChild.svg", "utf8");
const paths = wordmark.slice(wordmark.indexOf(">") + 1, wordmark.indexOf("</svg>"));
async function applyWordmark(svg) {
  const label = svg.match(/<path aria-label="ChinaChild" [^>]+\/>/)?.[0];
  if (!label) return svg;
  const scale = 5;
  const layer = `<svg xmlns="http://www.w3.org/2000/svg" width="${480 * scale}" height="${210 * scale}" viewBox="0 0 480 210">${label}</svg>`;
  const { info } = await sharp(Buffer.from(layer)).trim({ threshold: 1 }).png().toBuffer({ resolveWithObject: true });
  const x = -info.trimOffsetLeft / scale;
  const y = (-info.trimOffsetTop + info.height / 2) / scale;
  const factor = info.width / scale / 83;
  if (!(factor > 0 && factor < 2)) throw new Error("Проверьте границы логотипа ChinaChild");
  return svg.replace(label, `<g aria-label="ChinaChild" transform="translate(${x} ${y}) scale(${factor}) translate(0 -6.5)">${paths}</g>`);
}

async function sourceFor(id, entry, mode) {
  // The flat archive keeps a stable ID after the descriptive filename.
  const flat = path.join(library, entry.library ? "Композиции" : "SVG");
  if (existsSync(flat)) {
    const suffix = ` · ${id}-${mode}.${entry.library ? "png" : "svg"}`;
    const matches = (await readdir(flat)).filter(f => f.endsWith(suffix));
    if (matches.length > 1) throw new Error(`Несколько мастеров для ${id}-${mode}`);
    if (matches.length) return sharp(path.join(flat, matches[0]), { unlimited: true });
  }
  if (entry.library) {
    return sharp(path.join(root, "Library", "Compositions", `${entry.library}-${mode}.png`));
  }
  const [series, number] = entry.svg.split("/");
  const dir = path.join(root, series === "1" ? "Композиции" : `Композиции ${series}`, "SVG",
    mode === "light" ? "Для светлого фона" : "Для тёмного фона");
  const files = (await readdir(dir)).filter(f => f.startsWith(number + " · ") && f.endsWith(".svg"));
  if (files.length !== 1) throw new Error(`${id}: проверьте исходник ${entry.svg} в ${dir}`);
  const svg = await applyWordmark(await readFile(path.join(dir, files[0]), "utf8"));
  const start = svg.indexOf('id="Graphics"');
  const ink = entry[mode][1];
  if (start < 0 || !/^#[0-9a-f]{6}$/i.test(ink)) throw new Error(`${id}: проверьте графику и цвет`);
  // Series one also has explicit stroke/fill values. Leave device displays intact.
  const graphics = svg.slice(start).replace(/#(?:27282d|28292f|f6f7fa|f7f8fb)\b/gi, ink);
  if (!graphics.includes(ink)) throw new Error(`${id}: не найден цвет графики`);
  // Trusted local masters embed PNG data longer than the XML parser’s 10 MB limit.
  return sharp(Buffer.from(svg.slice(0, start) + graphics), { unlimited: true });
}

for (const id of ids.length ? ids : Object.keys(catalog)) {
  for (const mode of ["light", "dark"]) {
    const source = await sourceFor(id, catalog[id], mode);
    // Keep 2:1 grammar illustrations intact on the wider 16:7 blog canvas.
    for (const width of [1536, 768, 320]) {
      const height = catalog[id].library ? width * 7 / 16 : undefined;
      await source.clone().resize(width, height, { fit: "contain", background: "#0000" })
        .withXmp(artworkXmp(catalog[id].alt))
        .webp({ quality: 87, alphaQuality: 100 })
        .toFile(path.join(dest, `${id}-${mode}-${width}.webp`));
    }
  }
  console.log(id);
}
