import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { Articles } from "@/components/studio/Reading";
import { Terms } from "@/components/studio/Related";
import { StudioFinal, StudioPage, TrialButton } from "@/components/studio/Studio";
import s from "@/components/studio/hubs.module.css";
import { getAllPosts } from "@/lib/blog";
import { getAllGlossaryTerms } from "@/lib/glossary";
import { hskLevels } from "@/lib/hsk-levels";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl, SITE_URL } from "@/lib/site-config";

export const revalidate = false;

export const metadata: Metadata = buildMetadata({
  title: "Экзамен HSK по китайскому: уровни, слова и подготовка",
  description:
    "Гид по HSK от ChinaChild: уровни нового формата HSK 3.0, программа подготовки, словарный запас, центры сдачи в РФ. Курсы, статьи блога и глоссарий — в одном месте.",
  path: "/learn/hsk",
  keywords: [
    "HSK",
    "уровни HSK",
    "подготовка HSK",
    "HSK экзамен",
    "HSK словарь",
    "HSK расписание",
  ],
});

const NUMERALS = ["一", "二", "三", "四", "五", "六"];

export default async function LearnHskHub() {
  const [posts, glossary] = await Promise.all([
    getAllPosts(),
    getAllGlossaryTerms(),
  ]);
  const hskPosts = posts.filter((p) => /hsk|пиньинь|тон/i.test(p.title + p.description + (p.keywords ?? []).join(" ")));
  const hskTerms = glossary.filter((t) => /hsk|пиньинь|путунхуа/i.test(t.term));

  const hubGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${absoluteUrl("/learn/hsk")}#hub`,
        url: absoluteUrl("/learn/hsk"),
        name: "HSK — все уровни и подготовка",
        description:
          "Все материалы по HSK на сайте ChinaChild: уровни 1–6, курсы, статьи блога, термины глоссария.",
        inLanguage: "ru-RU",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        hasPart: hskLevels.map((l) => ({
          "@type": "WebPage",
          name: `HSK ${l.level}`,
          url: absoluteUrl(`/hsk/${l.slug}`),
        })),
      },
    ],
  };

  return (
    <StudioPage
      crumbs={[
        { name: "Главная", path: "/" },
        { name: "HSK", path: "/learn/hsk" },
      ]}
    >
      <JsonLd data={hubGraph} id="learn-hsk-hub-graph" />

      <section className={`cs-block ${s.ladder}`}>
        <div className={s.ladderText}>
          <h1>Экзамен HSK: уровни, слова и подготовка</h1>
          <p className="cs-lead">
            HSK (<span lang="zh">汉语水平考试</span>)&nbsp;— международный экзамен по китайскому языку для
            иностранцев. Сертификат признают университеты Китая и работодатели.
          </p>
          <div className="cs-actions">
            <TrialButton source="learn-hsk-hero" course="hsk-preparation" light />
            <Link href="/courses/hsk-preparation" className="cs-btn cs-btn-g">
              Курс подготовки
            </Link>
          </div>
        </div>
        <ol aria-label="Сколько слов нужно на каждом уровне">
          {hskLevels.map((level) => (
            <li key={level.slug} className="cs-row">
              <Link
                href={`/hsk/${level.slug}`}
                className="cs-go"
                style={{ "--step": level.level } as CSSProperties}
              >
                HSK {level.level}
                <b>
                  {level.words}
                  <small> слов</small>
                </b>
              </Link>
            </li>
          ))}
        </ol>
      </section>

      <section>
        <div className="cs-head">
          <h2>6 уровней HSK</h2>
          <p>От 300 слов на HSK 1 до 5400 на HSK 6. Это новый формат экзамена, он действует с 13 декабря 2026 года.</p>
        </div>
        <ul className={s.levels}>
          {hskLevels.map((level, index) => (
            <li key={level.slug} className="cs-row">
              <b lang="zh" aria-hidden="true">
                {NUMERALS[index]}
              </b>
              <h3>
                <Link href={`/hsk/${level.slug}`} className="cs-go">
                  HSK {level.level}
                </Link>
              </h3>
              <p>
                {level.positioning.split(" — ")[0]} {level.outcome}
              </p>
            </li>
          ))}
        </ul>
      </section>

      <Articles title="Статьи по HSK" posts={hskPosts} />

      <StudioFinal
        title="Готовитесь к HSK?"
        text="Запишитесь на бесплатное пробное занятие. Преподаватель оценит ваш уровень, подберёт цель и составит план подготовки к ближайшему экзамену."
        pattern={["shan", "#1f5bff", "#cfe3ff"]}
        background="#e3eeff"
        source="learn-hsk-hub-cta"
        course="hsk-preparation"
      />

      <Terms title="Термины" terms={hskTerms} tone="violet" open />
    </StudioPage>
  );
}
