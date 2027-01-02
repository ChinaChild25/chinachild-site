import { BlogArt } from "@/components/content/BlogArt";
import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { HanziStairs } from "@/components/studio/Flow";
import { TwelveWeeks } from "@/components/studio/HubParts";
import { Articles } from "@/components/studio/Reading";
import { Terms } from "@/components/studio/Related";
import { StudioFaq, StudioFinal, StudioPage, TrialButton } from "@/components/studio/Studio";
import { getAllPosts } from "@/lib/blog";
import { getAllGlossaryTerms } from "@/lib/glossary";
import s from "@/components/studio/hubs.module.css";
import { COURSE_PACKAGES } from "@/lib/course-packages";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl, SITE_URL } from "@/lib/site-config";
import type { FaqItem } from "@/lib/site-data";

export const revalidate = false;

export const metadata: Metadata = buildMetadata({
  title: "Китайский язык с нуля: онлайн-курс и план для начинающих",
  description: `Обучение китайскому языку с нуля онлайн: план на 12 недель и уроки с преподавателем. Мини-группа ${COURSE_PACKAGES.group.priceLabel}, индивидуально от ${COURSE_PACKAGES.individual.priceLabel}, пробный урок бесплатно.`,
  path: "/learn/beginners",
  keywords: [
    "китайский язык с нуля",
    "китайский язык для начинающих",
    "обучение китайскому языку с нуля",
    "как начать учить китайский",
    "пиньинь",
    "тоны китайского",
    "первые иероглифы",
    "курс HSK 1",
  ],
});

const ROADMAP = [
  {
    title: "Пиньинь и тоны",
    description:
      "Латинская запись слогов и 4 тона + нейтральный. Без этого фундамента всё остальное проседает.",
    href: "/blog/pinyin-uchim-za-7-dney",
    cta: "Гайд по пиньиню",
  },
  {
    title: "Первые иероглифы",
    description:
      "Радикалы, черты и компоненты. С 8 лет ребёнок справится, взрослому хватит 2 недель.",
    href: "/glossary/ieroglify",
    cta: "Термин «иероглифы»",
  },
  {
    title: "Грамматика HSK 1",
    description:
      "Порядок слов, отрицание, вопросы, частицы. К концу — 150 слов и пробный экзамен.",
    href: "/blog/podgotovka-k-hsk-1-za-3-mesyatsa",
    cta: "12-недельный план",
  },
];

const MONTHS = [
  {
    weeks: "Недели 1–2",
    hanzi: "听",
    body: "Звуки и тоны. Не иероглифы, не грамматика — только то, как звучит китайский слог. Без этого фундамента дальнейшая лексика превратится в кашу из похожих звуков.",
  },
  {
    weeks: "Недели 3–6",
    hanzi: "说",
    body: "Первые 50–80 слов, простые конструкции, отрицание, вопросы. Тут уже можно строить короткие диалоги: «у меня есть книга», «она идёт в школу», «мы пьём чай».",
  },
  {
    weeks: "Недели 7–10",
    hanzi: "写",
    body: "Иероглифы и аудирование. Подключаются первые 100 иероглифов через радикалы, и тренируется привычка к темпу китайской речи.",
  },
  {
    weeks: "Недели 11–12",
    hanzi: "考",
    body: "Пробный HSK 1. К этому моменту уже понятно, стоит ли идти на регистрацию или нужен ещё месяц повторений.",
  },
];

const FAQS: FaqItem[] = [
  {
    question: "С чего начать учить китайский язык с нуля?",
    answer:
      "Первые две недели учите пиньинь и тоны. Затем подключайте первые слова и простые фразы, а с седьмой недели — иероглифы и аудирование. К концу третьего месяца можно попробовать пробный HSK 1.",
  },
  {
    question: "Как проходят уроки китайского языка с нуля?",
    answer:
      "Занятие идёт онлайн с преподавателем, индивидуальный урок длится 60 минут. На первых уроках разбирают пиньинь и тоны, преподаватель сразу поправляет произношение. Дальше добавляются слова, короткие диалоги и иероглифы. Между уроками ученик делает домашнее задание и повторяет слова на платформе.",
  },
  {
    question: "Сколько времени нужно начинающему, чтобы заговорить?",
    answer:
      "На HSK 1 обычно уходит 3–4 месяца, на разговорный уровень HSK 2 — около 6 месяцев при двух занятиях в неделю и самостоятельной практике. Срок зависит от темпа и регулярности.",
  },
  {
    question: "Можно ли учить китайский с нуля самостоятельно?",
    answer:
      "Слова, иероглифы и базовую грамматику можно учить самостоятельно. Произношение и тоны лучше сразу проверять с преподавателем: ошибка в тоне меняет смысл слова, и переучиваться потом труднее.",
  },
  {
    question: "С какого возраста можно начинать?",
    answer:
      "В ChinaChild учатся с 7 лет. Для детей и подростков программа подстраивается под возраст, интересы и школьную нагрузку, взрослые могут начать без подготовки.",
  },
  {
    question: "Сколько стоит обучение китайскому языку с нуля?",
    answer: `Индивидуальный модуль стоит от ${COURSE_PACKAGES.individual.priceLabel} за месяц: ${COURSE_PACKAGES.individual.lessonCount} занятий по ${COURSE_PACKAGES.individual.lessonMinutes} минут. Мини-группа до 5 человек — ${COURSE_PACKAGES.group.priceLabel} за ${COURSE_PACKAGES.group.lessonCount} занятий. Самостоятельный онлайн-курс «${COURSE_PACKAGES.introduction.title}» — ${COURSE_PACKAGES.introduction.priceLabel} за ${COURSE_PACKAGES.introduction.lessonCount} урока, первые 3 урока бесплатны. Пробный урок с преподавателем тоже бесплатный.`,
  },
  {
    question: "Какой курс китайского выбрать начинающему?",
    answer:
      "Если нужны гибкое расписание и свой темп, подойдут индивидуальные занятия. Мини-группа до 5 человек дешевле и даёт разговорную практику с другими учениками. Самостоятельный курс подходит, чтобы поставить тоны и произношение и понять, нравится ли вам язык. Формат поможем выбрать на бесплатном пробном уроке.",
  },
  {
    question: "С кем начинать: с носителем языка или русскоязычным преподавателем?",
    answer:
      "Новичку проще начать с русскоязычным преподавателем: он ставит произношение и объясняет грамматику понятным языком. Носитель языка полезнее, когда уже есть база: с ним тренируют живую речь и понимание на слух. В школе есть и те и другие преподаватели.",
  },
  {
    question: "Что нужно для онлайн-занятий китайским?",
    answer:
      "Телефон, планшет или ноутбук с микрофоном и интернет. Уроки идут в браузере, в личном кабинете: там же лежат домашние задания, тренажёр слов и отчёты после уроков. Программы устанавливать не нужно.",
  },
];

const STARTER_TERMS = [
  "pinyin",
  "tony",
  "ieroglify",
  "putonghua",
  "mandarin",
  "hsk",
  "radikaly",
  "shengmu-yunmu",
  "bihua",
  "bushou",
];

export default async function LearnBeginnersHub() {
  const [posts, glossary] = await Promise.all([
    getAllPosts(),
    getAllGlossaryTerms(),
  ]);

  const beginnersPosts = posts
    .filter((p) =>
      p.category === "Для начинающих" ||
      /пиньинь|тон|иероглиф|с нуля|для начинающих|базов/i.test(p.title),
    )
    .slice(0, 9);

  const beginnersTerms = glossary.filter((t) =>
    STARTER_TERMS.includes(t.slug),
  );

  const hubGraph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${absoluteUrl("/learn/beginners")}#hub`,
        url: absoluteUrl("/learn/beginners"),
        name: "Китайский язык с нуля: пошаговый план для начинающих",
        description:
          "Все материалы ChinaChild для тех, кто только начинает: пиньинь, тоны, иероглифы, грамматика HSK 1, статьи преподавателей.",
        inLanguage: "ru-RU",
        isPartOf: { "@id": `${SITE_URL}/#website` },
        about: { "@id": `${SITE_URL}/#organization` },
        hasPart: [
          {
            "@type": "WebPage",
            name: "Онлайн-курсы китайского с нуля",
            url: absoluteUrl("/courses/online-chinese"),
          },
          ...beginnersPosts.map((p) => ({
            "@type": "Article",
            name: p.title,
            url: absoluteUrl(`/blog/${p.slug}`),
          })),
        ],
      },
    ],
  };

  return (
    <StudioPage
      crumbs={[
        { name: "Главная", path: "/" },
        { name: "Китайский с нуля", path: "/learn/beginners" },
      ]}
    >
      <JsonLd data={hubGraph} id="learn-beginners-hub-graph" />

      <TwelveWeeks>
        <h1>Китайский язык с нуля: план для начинающих</h1>
        <p className="cs-lead">
          Не пытайтесь сразу зубрить иероглифы. Сначала пиньинь и тоны&nbsp;— это фундамент. Маршрут подходит
          подросткам, студентам и взрослым. Заниматься можно онлайн с преподавателем или
          самостоятельно, первый урок бесплатный. Для ребёнка от 7 лет есть отдельная программа:{" "}
          <Link href="/courses/chinese-for-kids" className="cs-link">китайский для детей с нуля</Link>.
        </p>
        <div className="cs-actions">
          <TrialButton source="learn-beginners-hero" course="online-chinese" />
          <Link href="/courses/online-chinese" className="cs-btn cs-btn-s">
            Курс с нуля
          </Link>
        </div>
      </TwelveWeeks>

      <HanziStairs
        title="Что ждёт новичка в первые 3 месяца"
        items={MONTHS.map((month) => ({ title: month.weeks, body: month.body, hanzi: month.hanzi }))}
      />

      <section>
        <div className="cs-block cs-on" style={{ padding: "var(--s-in)", background: "#d3f56b" }}>
          <div className="cs-head">
            <h2>С чего начать: маршрут с нуля до HSK 1</h2>
          </div>
          <ol className="cs-trio">
            {ROADMAP.map((item, index) => (
              <li key={item.href}>
                <b className={s.number}>{index + 1}</b>
                {item.href.startsWith("/blog/") && <BlogArt slug={item.href.slice(6)} />}
                <h3>{item.title}</h3>
                <p>{item.description}</p>
                <Link href={item.href} className="cs-btn cs-btn-s" style={{ marginTop: 20 }}>
                  {item.cta}
                </Link>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <Articles title="Статьи для начинающих" posts={beginnersPosts} />

      <StudioFaq title="Частые вопросы начинающих" items={FAQS} schemaId="learn-beginners-faq-schema" />

      <StudioFinal
        title="Обучение китайскому языку с нуля с преподавателем"
        text="На бесплатном пробном уроке преподаватель оценит ваше произношение, поможет расставить тоны и подскажет, какой темп подойдёт именно вам — с курса или индивидуально."
        pattern={["ren", "#5b45ea", "#cdbeff"]}
        background="#efeaff"
        flip
        source="learn-beginners-hub-cta"
        course="online-chinese"
      />

      <Terms
        title="Базовые термины"
        text="Если встретили незнакомое слово — оно почти наверняка в глоссарии. Здесь самые частотные термины для уровня HSK 1–2."
        terms={beginnersTerms}
        tone="blue"
        open
      />
    </StudioPage>
  );
}
