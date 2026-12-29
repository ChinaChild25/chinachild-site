import { BlogArt } from "@/components/content/BlogArt";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "./Devices";
import { glue } from "./glue";
import { articleSign } from "./signs";
import { toneStyle, type ToneName } from "./tones";
import s from "./related.module.css";

type Picture = { kind: "art" | "photo" | "person" | "phone" | "sign" | "digit"; node: ReactNode };

const SIZES = "(max-width: 760px) 46vw, 260px";

const sign = (hanzi: string): Picture => ({ kind: "sign", node: <b lang="zh">{hanzi}</b> });
const digit = (text: string): Picture => ({ kind: "digit", node: <b>{text}</b> });

/** Снимок кадрируется по фигуре, `at` держит в кадре главное. */
const photo = (file: string, at = "50% 50%"): Picture => ({
  kind: "photo",
  node: (
    <Image src={`/studio/${file}.webp`} alt="" width={900} height={900} sizes="420px" style={{ objectPosition: at }} />
  ),
});

/** Вырезанный портрет: голова выходит за верх круга. */
const portrait = (file: string): Picture => ({
  kind: "person",
  node: <Image src={`/studio/${file}.webp`} alt="" width={900} height={900} sizes={SIZES} />,
});

const PICTURES: Readonly<Record<string, Picture>> = {
  "/courses/chinese-for-adults": photo("photo-vzroslym", "60% 30%"),
  "/courses/chinese-for-kids": photo("photo-detyam", "50% 30%"),
  "/courses/hsk-preparation": photo("photo-podgotovka-hsk", "62% 30%"),
  "/courses/business-chinese": photo("photo-biznes-kitajskij", "50% 30%"),
  "/courses/online-chinese": photo("urok-doma", "30% 40%"),
  "/repetitor-kitayskogo": portrait("teacher-karlova"),
  "/team": portrait("teacher-zhao"),
  "/compare/mini-group-vs-individual": photo("mockups/tablet-two-people-card", "50% 60%"),
  "/chinese/hsk-test": { kind: "phone", node: <Phone screen="progress" alt="" sizes="200px" /> },
  "/learn/hsk": sign("级"),
  "/corporate": sign("团"),
  "/methodology": sign("法"),
  "/about": sign("证"),
  "/price": digit("₽"),
};

function picture({ href, title }: { href: string; title: string }): Picture {
  if (href.startsWith("/blog/")) {
    return { kind: "art", node: <BlogArt slug={href.slice(6)} /> };
  }
  const level = href.match(/^\/hsk\/hsk-(\d)$/)?.[1];
  return level ? digit(level) : (PICTURES[href] ?? sign(articleSign(title)));
}

/** «HSK 1» и «1 на 1» не рвутся на две строки. */
const keep = (title: string) => title.replace(/HSK (?=\d)/g, "HSK\u00a0").replace("1 на 1", "1\u00a0на\u00a01");

/** Соседние разделы рядом фигур: арка, круг, скошенный угол, купол. Нажимается фигура вместе с подписью. */
export function RelatedTiles({
  title,
  links,
}: {
  title: string;
  links: readonly { title: string; href: string }[];
}) {
  return (
    <section className={s.related}>
      <h2>{title}</h2>
      <ul>
        {links.map((link) => {
          const { kind, node } = picture(link);
          return (
            <li key={link.href}>
              <span className={s.shape} data-kind={kind} aria-hidden="true">
                {node}
              </span>
              <Link href={link.href}>{glue(keep(link.title))}</Link>
            </li>
          );
        })}
      </ul>
    </section>
  );
}

const TERM_SIGNS: Readonly<Record<string, string>> = {
  "anki-chinese": "卡片",
  bihua: "笔画",
  bushou: "部首",
  cantonese: "粤语",
  chengyu: "成语",
  "chun-jie": "春节",
  "confucius-institute": "孔子学院",
  erhua: "儿化",
  "hong-bao": "红包",
  hsk: "汉考",
  hskk: "口试",
  ieroglify: "汉字",
  kalligrafiya: "书法",
  liangci: "量词",
  liushu: "六书",
  mandarin: "官话",
  pinyin: "拼音",
  putonghua: "普通话",
  radikaly: "偏旁",
  "shengmu-yunmu": "声母, 韵母",
  "taiwan-mandarin": "國語/華語",
  tony: "声调",
};

/** Китайское слово стоит слева, поэтому в скобках его не повторяем. */
const plainTerm = (slug: string, term: string) => term.replace(` (${TERM_SIGNS[slug]})`, "");

/** Слова глоссария крупными метками: китайское слово и русское название. */
export function Terms({
  title,
  text,
  terms,
  tone,
  open = false,
}: {
  title: string;
  text?: string;
  terms: readonly { slug: string; term: string }[];
  tone: ToneName;
  /** Без цветной плиты: когда плита уже стоит выше. */
  open?: boolean;
}) {
  if (terms.length === 0) return null;
  return (
    <section className={open ? `${s.terms} ${s.open}` : `cs-block cs-on ${s.terms}`} style={toneStyle(tone) as CSSProperties}>
      <div>
        <h2>{title}</h2>
        {text ? <p className="cs-lead">{glue(text)}</p> : null}
      </div>
      <ul>
        {terms.map(({ slug, term }) => (
          <li key={slug}>
            <Link href={`/glossary/${slug}`}>
              {TERM_SIGNS[slug] ? <b lang="zh">{TERM_SIGNS[slug]}</b> : null}
              {plainTerm(slug, term)}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
