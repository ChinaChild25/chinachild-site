import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/layout/PageHero";
import FAQSection from "@/components/sections/FAQSection";
import PricingSection from "@/components/sections/PricingSection";
import ReviewsSection from "@/components/sections/ReviewsSection";
import JsonLd from "@/components/seo/JsonLd";
import { courseMediaBySlug, type CourseMedia } from "@/lib/course-media";
import { COURSE_PACKAGES } from "@/lib/course-packages";
import { buildMetadata } from "@/lib/metadata";
import { createCoursesItemListSchema } from "@/lib/schema";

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

const courses = [
  {
    title: "Курсы китайского языка онлайн",
    description:
      "Лицензированная программа HSK 1–2 для детей от 7 лет, подростков, студентов и взрослых. Мини-группы до 5 человек или индивидуально.",
    href: "/courses/online-chinese",
    tone: "card-course-violet",
    badge: "Самый популярный",
  },
  {
    title: "Подготовка к HSK 1–6",
    description:
      "Все уровни международного экзамена. Базовый курс HSK 1–2 за 6 месяцев, далее на платформе до HSK 6.",
    href: "/courses/hsk-preparation",
    tone: "card-course-blue",
    badge: "HSK 1–6",
  },
  {
    title: "Китайский язык для детей",
    description:
      "Индивидуальный модуль для детей от 7 лет и подростков: от 17 990 ₽ за месяц и 8 занятий по 60 минут. Продолжение — отдельным модулем по решению ученика.",
    href: "/courses/chinese-for-kids",
    tone: "card-course-sand",
    badge: "7+",
  },
  {
    title: "Китайский для взрослых",
    description:
      "Курс для взрослых без подготовки: разговорный уровень за 6 месяцев. Гибкий формат, налоговый вычет 13%.",
    href: "/courses/chinese-for-adults",
    tone: "card-course-rose",
    badge: "С нуля",
  },
  {
    title: "Бизнес-китайский для команд",
    description:
      "Корпоративное обучение по программе HSK 1–2. Отчётность для HR, закрывающие документы, ЭДО.",
    href: "/courses/business-chinese",
    tone: "card-course-lime",
    badge: "Корпоративно",
  },
];

const coursesCardMediaOverride: Record<string, CourseMedia> = {
  "chinese-for-kids": {
    src: "/heroes/kitajskij-dlya-detej-card.webp",
    alt: "Курс китайского языка для детей от 7 лет в ChinaChild",
    width: 2000,
    height: 3000,
  },
};

const learningSteps = [
  {
    tone: "card-violet-soft",
    title: "1. Пробный урок",
    body: "Бесплатное занятие с преподавателем: определяем уровень, обсуждаем цель и показываем платформу. Продолжать или нет — решаете после него.",
  },
  {
    tone: "card-cream-soft",
    title: "2. Формат и расписание",
    body: "Выбираете самостоятельный курс, мини-группу до 5 человек или индивидуальные занятия. Согласуем время и подписываем договор.",
  },
  {
    tone: "card-lime-soft",
    title: "3. Занятия онлайн",
    body: "Уроки идут в личном кабинете, в браузере. Запись занятия, домашнее задание и материалы остаются там же.",
  },
  {
    tone: "card-sky-soft",
    title: "4. Практика и проверка",
    body: "Между уроками — словарный тренажёр, разбор тонов по записи голоса и пробные тесты в формате HSK.",
  },
];

const coursesFaqs = [
  {
    question: "Сколько стоят курсы китайского языка?",
    answer: `Самостоятельный курс «${COURSE_PACKAGES.introduction.title}» — ${COURSE_PACKAGES.introduction.priceLabel} за ${COURSE_PACKAGES.introduction.lessonCount} урока, первые 3 урока бесплатно. Мини-группа до 5 человек — ${COURSE_PACKAGES.group.priceLabel} за 8 занятий. Индивидуальный модуль — от ${COURSE_PACKAGES.individual.priceLabel} за месяц и ${COURSE_PACKAGES.individual.lessonCount} занятий по ${COURSE_PACKAGES.individual.lessonMinutes} минут.`,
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
    question: "Кто преподаёт на курсах?",
    answer:
      "Русскоязычные преподаватели, которые ставят произношение и объясняют грамматику по-русски, и носитель путунхуа Чжао Ли — для живой речи и аудирования.",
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
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Курсы", path: "/courses" },
        ]}
      />
      <PageHero
        eyebrow="Курсы школы"
        title="Курсы китайского языка: все программы ChinaChild"
        description="Подбираем формат под уровень, возраст и темп: мини-группа до 5 человек, индивидуальные занятия или корпоративное обучение. Программа лицензирована департаментом города Москвы."
        primaryCta={{ label: "Записаться на пробное", modal: true }}
        secondaryCta={{ label: "О школе", href: "/about" }}
        heroToneClass="card-hero-courses"
        illustration="/heroes/courses.webp"
        illustrationAlt="Иероглиф 课程 курсы"
        illustrationWidth={1500}
        illustrationHeight={1500}
      />
      <JsonLd data={createCoursesItemListSchema()} id="courses-item-list-schema" />

      <section className="page-shell-wide section-space">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {courses.map((c) => {
            const slug = c.href.replace("/courses/", "");
            const media = coursesCardMediaOverride[slug] ?? courseMediaBySlug[slug];
            const isKidsCardMedia = media?.src === "/heroes/kitajskij-dlya-detej-card.webp";
            return (
              <Link
                key={c.href}
                href={c.href}
                className={`courses-card card-block group flex h-full flex-col transition hover:-translate-y-1 ${c.tone}`}
              >
                <div className="courses-card-copy flex h-full flex-col">
                  <span className="tag-pill self-start">{c.badge}</span>
                  <h2 className="mt-6 text-[1.5rem] font-medium tracking-[-0.01em] leading-[1.2] text-[#1b1b1b]">
                    {c.title}
                  </h2>
                  <p className="mt-3 text-sm leading-[1.55] text-[#4b4b4b]">{c.description}</p>
                  <div className="mt-auto pt-6 text-sm font-semibold text-[#1b1b1b] underline-offset-4 group-hover:underline">
                    Подробнее →
                  </div>
                </div>
                {media ? (
                  <Image
                    src={media.src}
                    alt=""
                    width={media.width}
                    height={media.height}
                    className={`courses-card-art${isKidsCardMedia ? " courses-card-art-kids" : ""}`}
                    sizes="(min-width: 1280px) 220px, (min-width: 768px) 36vw, 44vw"
                    aria-hidden
                  />
                ) : null}
              </Link>
            );
          })}
        </div>
      </section>

      <section className="page-shell-wide section-space">
        <div className="card-block card-block-lg card-cream">
          <h2 className="text-[1.75rem] font-normal tracking-[-0.02em] leading-[1.15] text-[#1b1b1b] sm:text-4xl">
            Какой курс китайского выбрать
          </h2>
          <div className="mt-6 grid gap-3 text-base leading-[1.55] text-[#4b4b4b]">
            <p>
              Программы школы ChinaChild построены на единой методике, лицензированной
              департаментом города Москвы. Если вы взрослый и никогда не учили китайский —
              начинайте с курса для взрослых: лицензированная программа HSK 1–2, разговорный
              уровень за 6 месяцев. Если ребёнку от 7 лет — доступен адаптированный по возрасту
              индивидуальный модуль: от 17 990 ₽ за месяц и 8 занятий по 60 минут,
              без подписки и автоматического списания. После него можно продолжить
              обучение, отдельно оплатив следующий модуль.
            </p>
            <p>
              Если у вас уже есть какая-то база и вы готовитесь к экзамену HSK — переходите на
              страницу подготовки к HSK. Там разобраны все шесть уровней и сроки. Если вы —
              руководитель команды и хотите обучить сотрудников, посмотрите формат бизнес-
              китайского: мини-группы под расписание команды, отчётность HR, закрывающие
              документы.
            </p>
            <p>
              Если вы не уверены в своём уровне, пройдите бесплатный тест на уровень HSK на
              сайте chinachild.ru. По результатам мы порекомендуем подходящий курс.
            </p>
          </div>
        </div>
      </section>

      <PricingSection />

      <section className="page-shell-wide section-space">
        <div className="section-head-center mx-auto max-w-3xl">
          <h2 className="section-title">Как проходит обучение китайскому</h2>
          <p className="section-description">
            От бесплатного урока до регулярных занятий — четыре шага
          </p>
        </div>
        <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {learningSteps.map((step) => (
            <article key={step.title} className={`card-block h-full ${step.tone}`}>
              <h3 className="text-[1.125rem] font-medium leading-[1.25] text-[#1b1b1b]">
                {step.title}
              </h3>
              <p className="mt-3 text-sm leading-[1.6] text-[#4b4b4b]">{step.body}</p>
            </article>
          ))}
        </div>
      </section>

      <ReviewsSection />

      <FAQSection
        id="courses-faq"
        title="Вопросы о курсах китайского"
        items={coursesFaqs}
        schemaId="courses-faq-schema"
      />
    </main>
  );
}
