import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { Essay } from "@/components/studio/Blocks";
import { Phrases } from "@/components/studio/ExamParts";
import { BigPair } from "@/components/studio/Flow";
import { RelatedTiles } from "@/components/studio/Related";
import { StudioFinal, StudioPage, TrialButton } from "@/components/studio/Studio";
import s from "@/components/studio/exam.module.css";
import type { PatternName } from "@/components/studio/patterns";
import type { ToneName } from "@/components/studio/tones";
import ShareButtons from "@/components/ui/ShareButtons";
import { hskLevels, getHskLevelBySlug, type HskLevel } from "@/lib/hsk-levels";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl, SITE_URL } from "@/lib/site-config";

type HskPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = false;

export function generateStaticParams() {
  return hskLevels.map((l) => ({ slug: l.slug }));
}

export async function generateMetadata({
  params,
}: HskPageProps): Promise<Metadata> {
  const { slug } = await params;
  const level = getHskLevelBySlug(slug);
  if (!level) {
    return buildMetadata({
      title: "Уровень HSK не найден | ChinaChild",
      description: "Запрошенный уровень HSK отсутствует.",
      path: `/hsk/${slug}`,
    });
  }

  return buildMetadata({
    title: `HSK ${level.level}: подготовка, слова и формат экзамена | ChinaChild`,
    description: `HSK ${level.level}: ${formatWords(level)} слов, ${level.hanziCount} иероглифов, CEFR ${level.cefrEquivalent}. Темы экзамена и план подготовки ChinaChild.`,
    path: `/hsk/${level.slug}`,
    keywords: [
      `HSK ${level.level}`,
      `экзамен HSK ${level.level}`,
      `подготовка к HSK ${level.level}`,
      `HSK ${level.level} слова`,
      `HSK ${level.level} иероглифы`,
      `сдать HSK ${level.level}`,
      `HSK ${level.level} онлайн`,
    ],
  });
}

function formatWords(level: HskLevel) {
  return level.level === 6 ? `${level.words}+` : String(level.words);
}

function getNeighbor(level: HskLevel, direction: -1 | 1) {
  return hskLevels.find((item) => item.level === level.level + direction) ?? null;
}

function buildLevelGraph(level: HskLevel) {
  const url = absoluteUrl(`/hsk/${level.slug}`);
  const previousLevel = getNeighbor(level, -1);

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "Course",
        "@id": `${url}#course`,
        name: `Подготовка к HSK ${level.level}`,
        description: level.positioning,
        url,
        provider: { "@id": `${SITE_URL}/#organization` },
        educationalLevel: `HSK ${level.level}, CEFR ${level.cefrEquivalent}`,
        inLanguage: "ru-RU",
        teaches: [
          `HSK ${level.level}`,
          `${formatWords(level)} слов китайского`,
          `${level.hanziCount} иероглифов`,
          ...level.topicAreas,
          ...level.grammarPoints,
        ],
        coursePrerequisites:
          level.level === 1
            ? "Не требуется — программа с нуля."
            : `Уровень HSK ${level.level - 1} или равноценная подготовка.`,
        ...(previousLevel
          ? { competencyRequired: absoluteUrl(`/hsk/${previousLevel.slug}`) }
          : {}),
        educationalCredentialAwarded: `Подготовка к экзамену HSK ${level.level}`,
        hasCourseInstance: {
          "@type": "CourseInstance",
          courseMode: "Online",
          // "≈ 480-560 часов" → нижняя граница в ISO 8601.
          courseWorkload: `PT${level.hours.match(/\d+/)?.[0]}H`,
          inLanguage: "ru-RU",
          eventStatus: "https://schema.org/EventScheduled",
          eventAttendanceMode: "https://schema.org/OnlineEventAttendanceMode",
          location: { "@type": "VirtualLocation", url },
        },
        offers: {
          "@type": "Offer",
          url,
          category: "Paid",
          availability: "https://schema.org/InStock",
        },
      },
    ],
  };
}

type LevelLook = {
  numeral: string;
  /** Фон, цвет иероглифа, цвет текста, плитки уровней и они же под курсором. */
  colors: readonly [background: string, sign: string, text: string, tab: string, tabHover: string];
  pattern: readonly [name: PatternName, base: string, mark: string];
  form: string;
  /** Блок «Где применяется»: не того же цвета, что шапка и форма. */
  use: ToneName;
};

const DARK = "#1f1f1f";
const ON_LIGHT = ["rgba(255, 255, 255, 0.55)", "#ffffff"] as const;
const ON_DARK = ["rgba(255, 255, 255, 0.14)", "rgba(255, 255, 255, 0.26)"] as const;

/** Цифра уровня по-китайски и цвета его страницы. */
const LOOKS: Record<HskLevel["level"], LevelLook> = {
  1: {
    numeral: "一",
    colors: ["#d3f56b", "#2b3d28", DARK, ...ON_LIGHT],
    pattern: ["ton", "#2b3d28", "#d3f56b"],
    form: "#eef4d9",
    use: "blue",
  },
  2: {
    numeral: "二",
    colors: ["#cfe3ff", "#1f5bff", DARK, ...ON_LIGHT],
    pattern: ["ren", "#1f5bff", "#cfe3ff"],
    form: "#e3eeff",
    use: "violet",
  },
  3: {
    numeral: "三",
    colors: ["#ffb9ae", "#ff6338", DARK, ...ON_LIGHT],
    pattern: ["shan", "#ff6338", "#ffd9cf"],
    form: "#ffe9e3",
    use: "lime",
  },
  4: {
    numeral: "四",
    colors: ["#cdbeff", "#5b45ea", DARK, ...ON_LIGHT],
    pattern: ["hui", "#5b45ea", "#cdbeff"],
    form: "#efeaff",
    use: "blue",
  },
  5: {
    numeral: "五",
    colors: ["#1f5bff", "#cfe3ff", "#ffffff", ...ON_DARK],
    pattern: ["mi", "#1f5bff", "#cfe3ff"],
    form: "#e3eeff",
    use: "lime",
  },
  6: {
    numeral: "六",
    colors: ["#2b3d28", "#d3f56b", "#ffffff", ...ON_DARK],
    pattern: ["hui", "#2b3d28", "#d3f56b"],
    form: "#eef4d9",
    use: "violet",
  },
};

/** Плита уровня того же цвета, что и шапка его страницы. */
function plateColors(level: HskLevel): [string, string, string] {
  const [background, sign, text] = LOOKS[level.level].colors;
  return [background, sign, text];
}

function LevelSign({ level }: { level: HskLevel }) {
  return (
    <>
      HSK <i>{level.level}</i>
    </>
  );
}

export default async function HskLevelPage({ params }: HskPageProps) {
  const { slug } = await params;
  const level = getHskLevelBySlug(slug);
  if (!level) notFound();
  const look = LOOKS[level.level];
  const [background, sign, text, tab, tabHover] = look.colors;
  const previousLevel = getNeighbor(level, -1);
  const nextLevel = getNeighbor(level, 1);
  const totalQuestions = level.examParts.reduce((sum, part) => sum + part.questions, 0);
  const taskMinutes = level.examParts.reduce((sum, part) => sum + part.timeMinutes, 0);
  const name = `HSK ${level.level}`;
  const numbers = [
    { term: "Слов", value: formatWords(level) },
    { term: "Иероглифов", value: String(level.hanziCount) },
    { term: "CEFR", value: level.cefrEquivalent },
    { term: "Экзамен", value: level.examDuration },
    { term: "Стоимость", value: level.examFee },
  ];

  return (
    <StudioPage
      crumbs={[
        { name: "Главная", path: "/" },
        { name: "HSK", path: "/learn/hsk" },
        { name, path: `/hsk/${level.slug}` },
      ]}
    >
      <JsonLd data={buildLevelGraph(level)} id={`hsk-${level.slug}-graph`} />

      <section>
        <div
          className={`cs-block ${text === DARK ? "cs-on " : ""}${s.hero}`}
          style={
            {
              "--bg": background,
              "--sign": sign,
              "--fg": text,
              "--tab": tab,
              "--tab-hover": tabHover,
            } as CSSProperties
          }
        >
          <div className={s.heroText}>
            <h1>{name}: уровень китайского, экзамен и подготовка</h1>
            <p className="cs-lead">{level.positioning}</p>
            <TrialButton
              source={`hsk-${level.slug}-hero`}
              course="hsk-preparation"
              light={text !== DARK}
            />
          </div>
          <div className={s.numeral} lang="zh" aria-hidden="true">
            {look.numeral}
          </div>
          <nav className={s.scale} aria-label="Уровни HSK">
            {hskLevels.map((item) => (
              <Link
                key={item.slug}
                href={`/hsk/${item.slug}`}
                aria-current={item.level === level.level ? "page" : undefined}
              >
                <span>
                  HSK <b>{item.level}</b>
                </span>
                <small>{item.cefrEquivalent}</small>
              </Link>
            ))}
          </nav>
        </div>
        <dl className="cs-numbers">
          {numbers.map((item) => (
            <div key={item.term}>
              <dt>{item.term}</dt>
              <dd>{item.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <section
        className={s.topics}
        style={{ "--bg": background, "--fg": text, "--tint": look.form } as CSSProperties}
      >
        <div>
          <h2>Лексика и грамматика {name}</h2>
          <p>{level.outcome}</p>
          <h3>Темы лексики</h3>
            <ul className={s.topicList}>
              {level.topicAreas.map((topic) => (
                <li key={topic}>{topic}</li>
              ))}
            </ul>
        </div>
        <div className={s.grammar}>
            <h3>Грамматические конструкции</h3>
            <ul>
              {level.grammarPoints.map((point) => (
                <li key={point}>{point}</li>
              ))}
            </ul>
          </div>
      </section>

      <section className={`cs-block ${s.speech}`}>
        <h2>Примеры предложений {name}</h2>
        <Phrases items={level.sampleSentences.slice(0, 3)} />
      </section>

      <section className={s.format}>
        <div className="cs-head">
          <h2>Формат экзамена {name}</h2>
          <p>
            Проходной балл&nbsp;— {level.passingScore}. Регистрационный сбор в России зависит от центра,
            ориентир&nbsp;— {level.examFee}.
          </p>
        </div>
        <div className={s.timeline} aria-hidden="true">
          {level.examParts.map((part) => (
            <div key={part.name} style={{ "--d": part.timeMinutes } as CSSProperties}>
              {part.name}
              <b>
                {part.timeMinutes} <small>мин</small>
              </b>
            </div>
          ))}
        </div>
        <table className="cs-table">
          <thead>
            <tr>
              <th scope="col">Раздел</th>
              <th scope="col">Вопросов</th>
              <th scope="col">Время</th>
              <th scope="col">Описание заданий</th>
            </tr>
          </thead>
          <tbody>
            {level.examParts.map((part) => (
              <tr key={part.name}>
                <th scope="row">{part.name}</th>
                <td>{part.questions}</td>
                <td>{part.timeMinutes} мин</td>
                <td>{part.description}</td>
              </tr>
            ))}
            <tr>
              <th scope="row">Итого</th>
              <td>{totalQuestions}</td>
              <td>{taskMinutes} мин</td>
              <td>
                Весь экзамен занимает {level.examDuration}. Стоимость: {level.examFee}. Проходной балл:{" "}
                {level.passingScore}.
              </td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className={s.advice}>
        <div>
          <h2>Типичные ошибки</h2>
          <ul>
            {level.typicalMistakes.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
        <div>
          <h2>Советы по подготовке</h2>
          <ul>
            {level.studyTips.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <Essay title={`Где применяется ${name}`} sign={["用", "yòng", "применять"]} tone={look.use}>
        <p className="cs-lead">{level.realWorldUse}</p>
        <ul className={s.uses}>
          {level.useCases.map((useCase) => (
            <li key={useCase}>{useCase[0].toUpperCase() + useCase.slice(1)}</li>
          ))}
        </ul>
      </Essay>

      <section>
        <div className="cs-head">
          <h2>Чем отличается от соседних уровней</h2>
          <p>
            {name} соответствует CEFR {level.cefrEquivalent}. Шкала помогает увидеть, где вы сейчас и
            какой следующий шаг даст заметный рост.
          </p>
        </div>
        <BigPair
          items={[
            {
              title: "Что уже должно быть понятно",
              big: <LevelSign level={previousLevel ?? level} />,
              body:
                level.diffFromPrev ??
                "Это стартовый уровень: до него не требуется знание китайского, но важно сразу поставить произношение и тоны.",
              link: previousLevel
                ? { href: `/hsk/${previousLevel.slug}`, title: `Открыть HSK ${previousLevel.level}` }
                : undefined,
              colors: plateColors(previousLevel ?? level),
            },
            {
              title: "Что добавит следующий уровень",
              big: <LevelSign level={nextLevel ?? level} />,
              body:
                level.diffToNext ??
                "Вы достигли максимума классической шкалы HSK 1-6: дальше развивают специализацию, перевод, академическое письмо и профессиональную лексику.",
              link: nextLevel
                ? { href: `/hsk/${nextLevel.slug}`, title: `Открыть HSK ${nextLevel.level}` }
                : undefined,
              colors: plateColors(nextLevel ?? level),
            },
          ]}
        />
      </section>

      <StudioFinal
        title={`Зачем нужен ${name}`}
        text={`${level.goal} На бесплатном уроке проверим ваш уровень и составим план подготовки.`}
        pattern={look.pattern}
        background={look.form}
        flip={level.level % 2 === 0}
        source={`hsk-${level.slug}-cta`}
        course="hsk-preparation"
      >
        <p className="cs-contacts">
          <Link href="/courses/hsk-preparation">Курс подготовки</Link>
          <Link href="/learn/hsk">Экзамен HSK</Link>
        </p>
      </StudioFinal>

      <section className={s.share}>
        <h2>Полезно? Поделитесь с теми, кто учит китайский</h2>
        <ShareButtons
          url={absoluteUrl(`/hsk/${level.slug}`)}
          title={`${name}: ${formatWords(level)} слов, ${level.hanziCount} иероглифов, экзамен ${level.examDuration}`}
        />
      </section>

      <RelatedTiles
        title="Другие уровни HSK"
        links={[
          ...hskLevels
            .filter((item) => item.slug !== level.slug)
            .map((item) => ({ title: `HSK ${item.level}`, href: `/hsk/${item.slug}` })),
          { title: "Экзамен HSK", href: "/learn/hsk" },
        ]}
      />
    </StudioPage>
  );
}
