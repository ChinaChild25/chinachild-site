import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import ReviewsSection, { REVIEWS_FACTS } from "@/components/sections/ReviewsSection";
import { TEACHERS_FACTS } from "@/components/sections/TeachersSection";
import JsonLd from "@/components/seo/JsonLd";
import { Essay, TrailSteps } from "@/components/studio/Blocks";
import CityTiles from "@/components/studio/CityTiles";
import { COURSES } from "@/components/studio/course-list";
import MobileComparison from "@/components/studio/MobileComparison";
import Prices from "@/components/studio/Prices";
import Program from "@/components/studio/Program";
import { StudioFaq, StudioFinal, StudioPage, Team, TrialButton } from "@/components/studio/Studio";
import s from "@/components/studio/hubs.module.css";
import { COURSE_PACKAGES, lessonPriceLabel } from "@/lib/course-packages";
import { buildMetadata } from "@/lib/metadata";
import { createCoursesItemListSchema } from "@/lib/schema";
import { pricingTiers } from "@/lib/site-data";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Курсы китайского языка: программы, цены, пробный урок",
    description:
      "Курсы китайского языка для детей от 7 лет, взрослых и бизнеса, подготовка к HSK 1–6. Цены от 9 990 ₽, мини-группы до 5 человек, лицензия, бесплатный пробный урок.",
    path: "/courses",
    keywords: [
      "курсы китайского языка",
      "курсы китайского для детей",
      "курсы китайского для взрослых",
      "обучение китайскому языку",
      "учить китайский онлайн",
      "подготовка к HSK",
    ],
  });
}

/** Фото афиш в порядке COURSES; at — какая часть снимка видна в узкой афише. */
const POSTERS = [
  { src: "/studio/mockups/laptop-on-lap-lesson.webp", at: "42% 50%" },
  { src: "/studio/photo-detyam.webp", at: "46% 22%" },
  { src: "/studio/photo-vzroslym.webp", at: "39% 50%" },
  { src: "/studio/photo-podgotovka-hsk.webp", at: "51% 40%" },
  { src: "/studio/photo-biznes-kitajskij.webp", at: "52% 44%" },
] as const;

const learningSteps = [
  {
    title: "Пробный урок",
    body: "Бесплатное занятие с преподавателем: определяем уровень, обсуждаем цель и показываем платформу. Продолжать или нет — решаете после него.",
  },
  {
    title: "Формат и расписание",
    body: "Выбираете самостоятельный курс, мини-группу до 5 человек или индивидуальные занятия. Согласуем время и подписываем договор.",
  },
  {
    title: "Занятия онлайн",
    body: "Уроки идут в личном кабинете, в браузере. Отчёт об уроке, домашнее задание и материалы остаются там же.",
  },
  {
    title: "Практика и проверка",
    body: "Между уроками — словарный тренажёр, разбор тонов по записи голоса и пробные тесты в формате HSK.",
  },
];

const { introduction, group, individual } = COURSE_PACKAGES;

/** Самостоятельный курс начинают сразу в кабинете, без заявки. */
const selfStudy = pricingTiers.find((tier) => tier.cta)?.cta;
const FORMAT_NAMES = ["Самостоятельно", "Мини-группа", "Индивидуально"];

/** Rows of the format comparison: self-study, small group, one to one. */
const formatRows: readonly [string, string, string, string][] = [
  ["Цена", introduction.priceLabel, group.priceLabel, `от ${individual.priceLabel}`],
  [
    "Что входит",
    `${introduction.lessonCount} урока по 22–30 минут`,
    `${group.lessonCount} занятий, ${group.durationHours} академических часов`,
    `${individual.lessonCount} занятий по ${individual.lessonMinutes} минут`,
  ],
  [
    "Одно занятие",
    `около ${lessonPriceLabel("introduction")}`,
    `около ${lessonPriceLabel("group")}`,
    `от ${lessonPriceLabel("individual")}`,
  ],
  ["Преподаватель", "Нет: голос сверяете с образцом в тренажёре", "Живой урок, группа до 5 человек", "Живой урок один на один"],
  ["Расписание", "Когда удобно вам", "Общее для группы", "Подбирается под вас"],
  [
    "Кому подойдёт",
    "Попробовать язык и поставить тоны",
    "Нужны диалоги и цена ниже, чем у репетитора",
    "Нужен быстрый темп, экзамен к дате или занятия для ребёнка",
  ],
];

const coursesFaqs = [
  {
    question: "Сколько стоят курсы китайского языка?",
    answer: `Самостоятельный курс «${COURSE_PACKAGES.introduction.title}» — ${COURSE_PACKAGES.introduction.priceLabel} за ${COURSE_PACKAGES.introduction.lessonCount} урока, первые 3 урока бесплатно. Мини-группа до 5 человек — ${COURSE_PACKAGES.group.priceLabel} за ${COURSE_PACKAGES.group.lessonCount} занятий, около ${lessonPriceLabel("group")} за урок. Индивидуальный модуль — от ${COURSE_PACKAGES.individual.priceLabel} за месяц и ${COURSE_PACKAGES.individual.lessonCount} занятий по ${COURSE_PACKAGES.individual.lessonMinutes} минут.`,
  },
  {
    question: "Можно ли начать учить китайский с нуля?",
    answer:
      "Да, подготовка не нужна. Начинаем с пиньиня и четырёх тонов, затем переходим к первым фразам и иероглифам уровня HSK 1.",
  },
  {
    question: "За какой срок можно выучить китайский?",
    answer:
      "Базовый курс HSK 1–2 рассчитан на 6 месяцев: за это время вы научитесь поддерживать простой разговор на бытовые темы. Дальше срок зависит от цели и того, сколько часов в неделю вы занимаетесь.",
  },
  {
    question: "Что выбрать: группу или индивидуальные занятия?",
    answer:
      "В мини-группе до 5 человек дешевле и есть с кем практиковать диалоги. Индивидуальные занятия подходят, если нужен гибкий график, быстрый темп или подготовка к экзамену к определённой дате.",
  },
  {
    question: "Можно ли заниматься интенсивно?",
    answer:
      "Да, в индивидуальном формате: уроки китайского можно ставить до трёх раз в неделю, а программу собрать под дату поездки, экзамена или переезда. Между уроками понадобится около 30 минут самостоятельной практики в день, иначе быстрый темп не удержать.",
  },
  {
    question: "Кто преподаёт на курсах?",
    answer:
      "Русскоязычные преподаватели, которые учились в университетах Китая: ставят произношение и объясняют грамматику по-русски. Для живой речи и аудирования — носитель путунхуа Чжао Ли.",
  },
  {
    question: "В каком городе проходят курсы?",
    answer:
      "Занятия идут онлайн, поэтому учиться можно из любого города: понадобятся компьютер, планшет или телефон, наушники и интернет. Время уроков подбираем под ваш часовой пояс.",
  },
  {
    question: "С какого возраста принимают детей?",
    answer:
      "С 7 лет. Программа и длительность активностей подстраиваются под возраст и школьную нагрузку.",
  },
  {
    question: "Можно ли вернуть часть денег за обучение?",
    answer:
      "Школа работает по образовательной лицензии, поэтому при наличии права доступен социальный налоговый вычет: до 19 500 ₽ за своё обучение или до 14 300 ₽ за обучение каждого ребёнка.",
  },
];

export default function CoursesIndexPage() {
  return (
    <StudioPage
      crumbs={[
        { name: "Главная", path: "/" },
        { name: "Курсы", path: "/courses" },
      ]}
    >
      <JsonLd data={createCoursesItemListSchema()} id="courses-item-list-schema" />

      <section className={s.opening}>
        <h1>Курсы китайского языка: все программы ChinaChild</h1>
        <ul className={s.posters}>
          {COURSES.map((course, index) => (
            <li key={course.href} className="cs-tile">
              <Image
                src={POSTERS[index].src}
                alt=""
                fill
                sizes="(max-width: 900px) 78vw, 560px"
                style={{ objectPosition: POSTERS[index].at }}
                priority={index === 0}
              />
              <div>
                <h2>
                  <Link href={course.href} className="cs-go">
                    {course.title}
                  </Link>
                </h2>
                <p>{course.body}</p>
              </div>
            </li>
          ))}
        </ul>
        <div className={s.openingNote}>
          <p>
            Подбираем формат под уровень, возраст и темп: мини-группа до 5 человек, индивидуальные
            занятия или корпоративное обучение. Программа лицензирована департаментом города Москвы.
          </p>
          <div className="cs-actions">
            <TrialButton source="courses-hero" />
            <Link href="/about" className="cs-btn cs-btn-s">
              О школе
            </Link>
          </div>
        </div>
      </section>

      <Essay title="Какой курс китайского выбрать" sign={["选", "xuǎn", "выбирать"]} tone="blue">
        <p className="cs-lead">
            Если не уверены в своём уровне, пройдите{" "}
            <Link href="/chinese/hsk-test" className="cs-link">
              бесплатный тест на уровень HSK
            </Link>
            . По результатам мы порекомендуем подходящий курс.
          </p>
          <p>
            Взрослый и никогда не учили китайский — начинайте с{" "}
            <Link href="/courses/chinese-for-adults" className="cs-link">
              курса для взрослых
            </Link>
            : лицензированная программа HSK 1–2, разговорный уровень за 6 месяцев. Прочитайте,{" "}
            <Link href="/learn/beginners" className="cs-link">
              как учить китайский с нуля
            </Link>
            .
          </p>
          <p>
            Ребёнку от 7 лет доступен адаптированный по возрасту индивидуальный модуль: от 17&nbsp;990&nbsp;₽ за
            месяц и 8 занятий по 60 минут, без подписки и автоматического списания. После него можно
            продолжить обучение, отдельно оплатив следующий модуль.
          </p>
          <p>
            Уже есть база и готовитесь к экзамену — переходите на страницу{" "}
            <Link href="/courses/hsk-preparation" className="cs-link">
              подготовки к HSK
            </Link>
            . Там разобраны все шесть уровней и сроки. Обучаете сотрудников — посмотрите{" "}
            <Link href="/courses/business-chinese" className="cs-link">
              курс бизнес-китайского
            </Link>
            : мини-группы под расписание команды, отчётность HR, закрывающие документы.
          </p>
        </Essay>

      <Program title="Программа курса китайского языка по уровням" />

      <section>
        <div className="cs-head">
          <h2>Сравнение форматов: самостоятельно, в группе или индивидуально</h2>
        </div>
        <MobileComparison
          names={FORMAT_NAMES}
          rows={formatRows.map(([feature, ...values]) => ({ feature, values }))}
        />
        <table className={`cs-table cs-formats ${s.versus}`}>
          <thead>
            <tr>
              <th scope="col">
                <span className="cs-vh">Параметр</span>
              </th>
              {FORMAT_NAMES.map((name) => (
                <th key={name} scope="col">
                  {name}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {formatRows.map(([label, ...cells]) => (
              <tr key={label}>
                <th scope="row">{label}</th>
                {cells.map((cell, index) => (
                  <td key={FORMAT_NAMES[index]}>
                    {cell}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
        <div className="cs-actions">
          <Link href="/repetitor-kitayskogo" className="cs-btn cs-btn-s">
            Репетитор 1 на 1
          </Link>
          <Link href="/compare/mini-group-vs-individual" className="cs-btn cs-btn-s">
            Группа или индивидуально
          </Link>
        </div>
      </section>

      <Prices
        title={
          <>
            Сколько стоят <span>курсы китайского</span>
          </>
        }
        hanzi="课"
        palette="lime"
        note={
          <>
            Пробный урок бесплатный.
            {selfStudy ? (
              <>
                {" "}
                В&nbsp;курсе с&nbsp;нуля{" "}
                <a href={selfStudy.href} className="cs-link">
                  первые 3&nbsp;урока бесплатно
                </a>
                .
              </>
            ) : null}
          </>
        }
      />

      <TrailSteps
        title="Как проходит обучение китайскому"
        lead="От бесплатного урока до регулярных занятий — четыре шага."
        items={learningSteps}
        tone="violet"
      />

      <section>
        <div className="cs-head">
          <h2>Преподаватели школы</h2>
          <p>{TEACHERS_FACTS}</p>
        </div>
        <Team
          people={[
            {
              slug: "anastasia-ponomareva",
              text: "Старт с нуля и HSK 1–2: фонетика, пиньинь и первые иероглифы.",
            },
            { slug: "zhao-li", text: "Носитель путунхуа: живая речь, аудирование и произношение." },
            {
              slug: "milena-karlova",
              text: "Востоковед, автор самоучителей и словарей. Школьники и взрослые.",
            },
            { slug: "anastasia-erina", text: "Бизнес-китайский и HSK 1–4." },
          ]}
        />
        <div className="cs-actions">
          <Link href="/team" className="cs-btn cs-btn-s">
            Все преподаватели
          </Link>
        </div>
      </section>

      <ReviewsSection note={REVIEWS_FACTS} />

      <StudioFaq title="Вопросы о курсах китайского" items={coursesFaqs} schemaId="courses-faq-schema" />

      <StudioFinal
        title="Начните с бесплатного урока"
        text="60 минут с преподавателем онлайн: определим уровень, обсудим цель и покажем платформу. Продолжать или нет, решаете после него."
        pattern={["ton", "#5b45ea", "#cdbeff"]}
        background="#efeaff"
        source="courses-final"
      />

      <CityTiles title="Курсы китайского в вашем городе" />
    </StudioPage>
  );
}
