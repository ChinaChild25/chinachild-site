import "server-only";
import type { CSSProperties } from "react";
import Image from "next/image";
import app from "@/components/studio/app.module.css";
import { artwork } from "@/lib/blog-art";
import covers from "@/content/blog-covers.json";
import s from "./BlogArt.module.css";

const bySlug: Readonly<Record<string, string | null>> = covers;

export function articlePalette(slug: string): CSSProperties {
  const id = bySlug[slug];
  const colors = id && artwork[id];
  if (!colors) return {};
  return {
    "--paper-day": colors.light[0], "--text-day": colors.light[1],
    "--paper-night": colors.dark[0], "--text-night": colors.dark[1],
  } as CSSProperties;
}

function Art({ id, large, hero = false }: { id: string; large: boolean; hero?: boolean }) {
  const paper = {
    "--paper-day": artwork[id].light[0],
    "--paper-night": artwork[id].dark[0],
  } as CSSProperties;
  if (large) {
    // Defer the display:none theme, even when the site theme overrides the OS.
    return (
      <span className={`${s.large} ${s.illustration}`} style={paper}>
        {(["light", "dark"] as const).map(theme => (
          // eslint-disable-next-line @next/next/no-img-element -- pre-encoded WebPs, no runtime transcoding
          <img key={theme} className={s[theme]} alt={artwork[id].alt}
            src={`/blog-art/${id}-${theme}-1536.webp`}
            srcSet={[320, 768, 1536].map(w => `/blog-art/${id}-${theme}-${w}.webp ${w}w`).join(", ")}
            sizes={hero ? "(max-width: 960px) 90vw, min(42vw, 537px)" : "(max-width: 960px) 92vw, min(65vw, 853px)"}
            width={1536} height={672} loading="lazy" fetchPriority={hero ? "high" : "auto"} decoding="async" />
        ))}
      </span>
    );
  }
  // CSS selects one theme before paint, including manual theme overrides.
  const source = (theme: string, width: number) => `url(/blog-art/${id}-${theme}-${width}.webp)`;
  const pair = (theme: string, width: number, retina: number) =>
    `image-set(${source(theme, width)} 1x, ${source(theme, retina)} 2x)`;
  const style = {
    ...paper,
    "--day": pair("light", 320, 768),
    "--night": pair("dark", 320, 768),
    "--wide": pair("light", 768, 1536),
    "--wide-night": pair("dark", 768, 1536),
  } as CSSProperties;
  return <span aria-hidden="true" className={`${s.card} ${s.illustration}`} style={style} />;
}

export function BlogArt({ slug, hero = false }: { slug: string; hero?: boolean }) {
  const id = Object.hasOwn(bySlug, slug) && bySlug[slug];
  if (!id) {
    return (
      <span className={`${hero ? s.large : s.card} ${s.missing}`} aria-hidden="true">
        Нет обложки
      </span>
    );
  }
  if (id === "app-showcase") {
    return (
      <span className={`${hero ? s.large : s.card} ${s.showcase}`} aria-hidden={!hero}>
        <span>
          <Image src="/studio/app-girl.webp" alt={hero ? artwork[id].alt : ""} width={1480} height={1314}
            sizes={hero ? "min(64vw, 780px)" : "(max-width: 630px) 90vw, 350px"} priority={hero} />
          <Image className={app.screen} data-active="true" src="/studio/app-writing.webp" alt=""
            width={505} height={1007} sizes={hero ? "min(22vw, 270px)" : "(max-width: 630px) 31vw, 120px"} priority={hero} />
        </span>
      </span>
    );
  }
  return <Art id={id} large={hero} hero={hero} />;
}

const examples: Record<string, [string, string, string]> = {
  "chinese-for-beginners-guide": ["Первые иероглифы и их логика", "woods", "木 (mù) — дерево. Два таких элемента рядом образуют 林 (lín) — лес, роща."],
  "100-fraz-na-kitayskom": ["Спросить дорогу", "directions", "左 (zuǒ) — лево, 右 (yòu) — право. В ответе про дорогу слушайте, что стоит перед 转 — «повернуть»."],
  "how-to-learn-chinese-from-scratch": ["Шаг 1. Поставить произношение и тоны", "tones", "Проведите пальцем по линиям слева направо. 妈 (mā) — ровный тон, 麻 (má) — восходящий, 马 (mǎ) — нисходяще-восходящий, 骂 (mà) — нисходящий."],
  "grammatika-kitayskogo-s-nulya": ["Счётные слова", "measure", "一杯茶 (yì bēi chá) — чашка чая. Между числом 一 и словом 茶 ставим меру 杯 — «чашка»."],
  "4-tona-kitayskogo-poshagovo": ["Почему третий тон — самый сложный", "third", "В отдельно произнесённом 好 (hǎo) голос сначала опускается, затем поднимается. В потоке речи подъём часто исчезает."],
  "razgovornik-kitayskogo-dlya-puteshestviy": ["Числа — пригодятся для цен и торга", "numbers", "一, 二, 三, 四 (yī, èr, sān, sì) — один, два, три, четыре. У первых трёх знаков достаточно сосчитать горизонтальные черты."],
};

export function BlogExample({ slug, heading }: { slug: string; heading: string }) {
  const example = examples[slug];
  if (!example || example[0] !== heading || bySlug[slug] === example[1]) return null;
  return (
    <figure className={s.example}>
      <Art id={example[1]} large />
      <figcaption>{example[2]}</figcaption>
    </figure>
  );
}
