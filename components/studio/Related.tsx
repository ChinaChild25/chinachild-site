import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { Laptop } from "./Devices";
import { glue } from "./glue";
import { articleSign } from "./signs";
import { toneStyle, type ToneName } from "./tones";
import s from "./related.module.css";

const sign = (hanzi: string) => (
  <b className={s.sign} lang="zh" aria-hidden="true">
    {hanzi}
  </b>
);

const portrait = (file: string) => (
  <Image className={s.person} src={`/studio/${file}.webp`} alt="" width={900} height={900} sizes="260px" />
);

/** Пять человек в группе и один ученик с преподавателем. */
const people = (
  <span className={s.people} aria-hidden="true">
    <i />
    <i />
    <i />
    <i />
    <i />
    <i />
  </span>
);

const steps = (
  <span className={s.steps} aria-hidden="true">
    <i />
    <i />
    <i />
    <i />
    <i />
    <i />
  </span>
);

/** Картинка раздела. Знаки курсов те же, что в каталоге. */
const PICTURES: Readonly<Record<string, ReactNode>> = {
  "/courses/chinese-for-adults": sign("说"),
  "/courses/chinese-for-kids": sign("玩"),
  "/courses/hsk-preparation": sign("考"),
  "/courses/business-chinese": sign("商"),
  "/courses/online-chinese": <Laptop className={s.device} screen="lesson" alt="" sizes="260px" />,
  "/repetitor-kitayskogo": portrait("t-karlova"),
  "/team": portrait("t-zhao"),
  "/compare/mini-group-vs-individual": people,
  "/chinese/hsk-test": steps,
  "/learn/hsk": sign("级"),
  "/corporate": sign("团"),
  "/methodology": sign("法"),
  "/about": sign("证"),
  "/price": (
    <b className={s.digit} aria-hidden="true">
      ₽
    </b>
  ),
};

function picture({ href, title }: { href: string; title: string }): ReactNode {
  const level = href.match(/^\/hsk\/hsk-(\d)$/)?.[1];
  if (level) {
    return (
      <b className={s.digit} aria-hidden="true">
        {level}
      </b>
    );
  }
  return PICTURES[href] ?? sign(articleSign(title));
}

/** Соседние разделы плитками: у каждой свой цвет и своя картинка, нажимается вся плитка. */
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
      <ul data-count={links.length}>
        {links.map((link) => (
          <li key={link.href} className="cs-on">
            <Link href={link.href}>{glue(link.title)}</Link>
            {picture(link)}
          </li>
        ))}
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
