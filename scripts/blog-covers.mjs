import { existsSync, readFileSync, readdirSync } from "node:fs";
import { pathToFileURL } from "node:url";

export function checkCovers(slugs) {
  const covers = JSON.parse(readFileSync("content/blog-covers.json", "utf8"));
  const catalog = JSON.parse(readFileSync("content/blog-art.json", "utf8"));
  const errors = [];
  const owners = new Map();
  const descriptions = new Map();
  for (const [slug, id] of Object.entries(covers)) {
    if (!id) continue;
    const key = catalog[id]?.svg ?? id;
    if (owners.has(key)) errors.push(`${id}: повтор обложки у ${owners.get(key)} и ${slug}`);
    owners.set(key, slug);
    const alt = catalog[id]?.alt?.trim();
    if (alt && descriptions.has(alt)) errors.push(`${slug}: описание обложки совпало с ${descriptions.get(alt)}`);
    if (alt) descriptions.set(alt, slug);
  }
  for (const slug of slugs) {
    const id = covers[slug];
    if (typeof id !== "string" || !/^[a-z0-9-]+$/.test(id)) {
      errors.push(`${slug}: назначьте обложку в content/blog-covers.json`);
      continue;
    }
    if (id === "app-showcase") {
      if (slug !== "prilozhenie-chinachild" ||
          !existsSync("public/studio/app-girl.webp") || !existsSync("public/studio/app-writing.webp")) {
        errors.push(`${slug}: проверьте обложку приложения`);
      }
      continue;
    }
    if (!catalog[id]?.alt?.trim()) errors.push(`${slug}: добавьте описание alt для ${id}`);
    for (const theme of ["light", "dark"]) {
      const pair = catalog[id]?.[theme];
      if (!Array.isArray(pair) || pair.length !== 2 || !pair.every(color => /^#[0-9a-f]{6}$/i.test(color))) {
        errors.push(`${slug}: укажите фон и цвет графики для ${id} (${theme}) в content/blog-art.json`);
        continue;
      }
      for (const width of [320, 768, 1536]) {
        const path = `public/blog-art/${id}-${theme}-${width}.webp`;
        try {
          // Transparent WebP exported by sharp has a VP8X canvas and an alpha flag.
          const b = readFileSync(path);
          if (b.toString("ascii", 8, 16) !== "WEBPVP8X" || b.readUInt32LE(4) !== b.length - 8 ||
              !(b[20] & 16) || b.readUIntLE(24, 3) + 1 !== width || b.readUIntLE(27, 3) + 1 !== width * 7 / 16) {
            errors.push(`${slug}: проверьте формат и размеры ${path}`);
          }
        } catch {
          errors.push(`${slug}: не удалось прочитать ${path}`);
        }
      }
    }
  }
  if (errors.length) throw new Error(errors.join("\n"));
}

if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
  const batch = process.argv.slice(2);
  const allPosts = () => ["content/blog", "content/scheduled-blog"].flatMap(dir =>
    readdirSync(dir).filter(name => name.endsWith(".mdx")).map(name => name.slice(0, -4)));
  checkCovers(batch.length ? batch : allPosts());
  console.log("Проверка обложек пройдена.");
}
