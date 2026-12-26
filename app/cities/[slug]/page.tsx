import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import LeadModal from "@/components/forms/LeadModal";
import PageHero from "@/components/layout/PageHero";
import CourseProgramSection from "@/components/sections/CourseProgramSection";
import LinkRows from "@/components/sections/LinkRows";
import FAQSection from "@/components/sections/FAQSection";
import PricingSection from "@/components/sections/PricingSection";
import ReviewsSection, { REVIEWS_FACTS } from "@/components/sections/ReviewsSection";
import TeachersSection, { TEACHERS_FACTS } from "@/components/sections/TeachersSection";
import JsonLd from "@/components/seo/JsonLd";
import { buttonStyles } from "@/components/ui/button";
import {
  cities,
  describeCityTime,
  getCityBySlug,
  getCitySlugs,
  type CityData,
} from "@/lib/cities";
import { COURSE_PACKAGES, lessonPriceLabel } from "@/lib/course-packages";
import { buildMetadata } from "@/lib/metadata";
import { createCityServiceSchema } from "@/lib/schema";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
  LICENSE_REGION_INSTRUMENTAL,
} from "@/lib/site-config";
import type { FaqItem } from "@/lib/site-data";

type CityPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = false;

const courseLinks = [
  {
    href: "/courses/online-chinese",
    label: "Без подготовки",
    title: "С нуля онлайн",
    body: "Тоны, пиньинь, первые фразы и иероглифы.",
  },
  {
    href: "/courses/chinese-for-adults",
    label: "Поездки, работа, для себя",
    title: "Взрослым",
    body: "Разговорный китайский, занятия вечером или в выходные.",
  },
  {
    href: "/courses/chinese-for-kids",
    label: "С 7 лет",
    title: "Детям и школьникам",
    body: "По возрасту и школьной нагрузке. Старшим — подготовка к ОГЭ и ЕГЭ.",
  },
  {
    href: "/repetitor-kitayskogo",
    label: "Один на один",
    title: "Репетитор",
    body: "Личный план, свой темп и расписание. Преподавателя подбираем под цель.",
  },
  {
    href: "/courses/hsk-preparation",
    label: "Экзамен",
    title: "Подготовка к HSK",
    body: "Уровни 1–6: формат заданий, слова, аудирование и пробные тесты.",
  },
  {
    href: "/courses/business-chinese",
    label: "Себе или команде",
    title: "Китайский для работы",
    body: "Переписка, переговоры и лексика вашей сферы. Для компаний — корпоративные группы.",
  },
];

/** Where the exam is held: only places whose own site confirms it are named. */
function describeHsk(city: CityData): string {
  if (city.hskCenters.length > 0) {
    const names = city.hskCenters.map((center) => center.name).join(" и ");
    const verb = city.hskCenters.length > 1 ? "принимают" : "принимает";
    return `Экзамен HSK ${city.inCity} ${verb} ${names}. Дату и регистрацию смотрите на chinesetest.cn.`;
  }
  return `Площадки и даты экзамена HSK меняются, их список публикует chinesetest.cn. Если ${city.inCity} нужного уровня нет, можно сдать его в Москве: там экзамен принимают Центр «Хуамин» и Институт Конфуция РГГУ.`;
}

function buildCityFaqs(city: CityData): FaqItem[] {
  const { group, individual, introduction } = COURSE_PACKAGES;
  const time = describeCityTime(city);
  return [
    {
      question: `Сколько стоят курсы китайского языка ${city.inCity}?`,
      answer: `Занятия идут онлайн, поэтому цена не зависит от города. Мини-группа до 5 человек — ${group.priceLabel} за ${group.lessonCount} занятий, это около ${lessonPriceLabel("group")} за урок. Индивидуально — от ${individual.priceLabel} за ${individual.lessonCount} занятий по ${individual.lessonMinutes} минут. Самостоятельный курс с нуля из ${introduction.lessonCount} уроков — ${introduction.priceLabel}, первые 3 урока бесплатно. Пробный урок с преподавателем тоже бесплатный.`,
    },
    {
      question: `Можно ли начать учить китайский ${city.inCity} с нуля?`,
      answer:
        "Да, подготовка не нужна. На первых занятиях разбираем четыре тона и пиньинь, затем переходим к коротким диалогам и иероглифам уровня HSK 1.",
    },
    {
      question: "Есть ли занятия для детей и школьников?",
      answer:
        "Да, с 7 лет. Ребёнок занимается индивидуально, программа и длительность заданий зависят от возраста. Старшеклассникам помогаем готовиться к ОГЭ, ЕГЭ и HSK.",
    },
    {
      question: `Нужно ли куда-то ездить ${city.inCity}?`,
      answer: `Нет, уроки проходят онлайн с живым преподавателем. Заниматься можно из дома, а также ${city.nearby}. Нужны компьютер, планшет или телефон, наушники и интернет.`,
    },
    {
      question: `В какое время проходят занятия, если я живу ${city.inCity}?`,
      answer: `Утром, вечером или в выходные. ${time.lesson}`,
    },
    {
      question: `Где сдать экзамен HSK ${city.inCity}?`,
      answer: `${describeHsk(city)} Заявку обычно подают за 4–5 недель до экзамена. ChinaChild готовит к HSK, но сам экзамен не принимает.`,
    },
  ];
}

export function generateStaticParams() {
  return getCitySlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: CityPageProps): Promise<Metadata> {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) {
    return buildMetadata({
      title: "Город не найден | ChinaChild",
      description: "Запрошенный город отсутствует в каталоге.",
      path: `/cities/${slug}`,
    });
  }
  return buildMetadata({
    title: `Курсы китайского языка ${city.inCity} онлайн — школа ChinaChild`,
    description: city.metaDescription,
    path: `/cities/${city.slug}`,
    keywords: [
      `курсы китайского ${city.inCity}`,
      `учить китайский ${city.inCity}`,
      `школа китайского ${city.name}`,
      `репетитор китайского ${city.name} онлайн`,
      `HSK ${city.name}`,
      `китайский язык ${city.name}`,
      `обучение китайскому языку ${city.inCity}`,
    ],
  });
}

export default async function CityLandingPage({ params }: CityPageProps) {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  if (!city) notFound();
  const time = describeCityTime(city);

  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Города", path: "/cities" },
          { name: city.name, path: `/cities/${city.slug}` },
        ]}
      />
      <JsonLd data={createCityServiceSchema(city)} id={`city-${city.slug}-service`} />

      <PageHero
        eyebrow={city.name}
        title={`Курсы китайского языка ${city.inCity} онлайн`}
        description={
          city.licensedRegion
            ? `ChinaChild — онлайн-школа китайского языка с образовательной лицензией, выданной ${LICENSE_REGION_INSTRUMENTAL}. Мини-группы до 5 человек, индивидуальные занятия, программа HSK 1–2. При наличии права доступен социальный налоговый вычет.`
            : `ChinaChild — онлайн-школа китайского языка с лицензированной программой HSK 1–2. Группы до 5 человек, индивидуальные уроки, детям от 7 лет и взрослым. Заниматься можно из любой точки ${city.ofCity}, а также ${city.nearby}.`
        }
        primaryCta={{ label: "Записаться на пробное", modal: true }}
        secondaryCta={{ label: "Все курсы", href: "/courses" }}
        heroToneClass="city-detail-hero"
        illustration={`/cities/${city.slug}.webp`}
        illustrationAlt={`${city.name}: городская достопримечательность`}
        illustrationWidth={748}
        illustrationHeight={734}
        illustrationFill
      />

      <section className="page-shell-wide section-space">
        <div className="grid gap-5 md:grid-cols-3">
          <article className="card-block card-violet-soft">
            <h2 className="text-[1.25rem] font-medium tracking-[-0.01em] leading-[1.2] text-[#1b1b1b]">
              {city.licensedRegion ? "Лицензия Москвы" : "Лицензированная программа"}
            </h2>
            <p className="mt-3 text-sm leading-[1.55] text-[#4b4b4b]">
              {city.licensedRegion
                ? `Образовательная лицензия выдана ${LICENSE_REGION_INSTRUMENTAL}. Документ о прохождении программы дополнительного профессионального образования можно использовать для возврата налогового вычета 13%.`
                : `Программа лицензирована ${LICENSE_REGION_INSTRUMENTAL}. Получаете документ о прохождении программы дополнительного профессионального образования по итогам курса.`}
            </p>
          </article>
          <article className="card-block card-cream">
            <h2 className="text-[1.25rem] font-medium tracking-[-0.01em] leading-[1.2] text-[#1b1b1b]">
              Удобное расписание
            </h2>
            <p className="mt-3 text-sm leading-[1.55] text-[#4b4b4b]">
              Утром до работы, вечером или в выходные. {time.lesson}
            </p>
          </article>
          <article className="card-block card-lime-soft">
            <h2 className="text-[1.25rem] font-medium tracking-[-0.01em] leading-[1.2] text-[#1b1b1b]">
              Сдача HSK {city.inCity}
            </h2>
            <p className="mt-3 text-sm leading-[1.55] text-[#4b4b4b]">
              {describeHsk(city)}
            </p>
          </article>
        </div>
      </section>

      <section className="page-shell-wide section-space">
        <h2 className="text-[1.75rem] font-normal tracking-[-0.02em] leading-[1.15] text-[#1b1b1b] sm:text-4xl">
          Какой курс китайского выбрать {city.inCity}
        </h2>
        <div className="mt-8">
          <LinkRows rows={courseLinks} />
        </div>
      </section>

      <PricingSection />

      <section className="page-shell-wide section-space">
        <div className="card-block card-block-lg card-cream">
          <h2 className="text-[1.75rem] font-normal tracking-[-0.02em] leading-[1.15] text-[#1b1b1b] sm:text-4xl">
            Обучение китайскому языку {city.inCity}
          </h2>
          <div className="mt-6 grid max-w-3xl gap-3 text-base leading-[1.6] text-[#4b4b4b]">
            {city.about.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
            <p>
              Урок проходит в личном кабинете: видеосвязь, материалы и запись занятия в одном месте.
              Между уроками повторяете слова в тренажёре и проверяете тоны по записи своего голоса.
            </p>
            {city.licensedRegion ? (
              <p>
                Номер, дату и скан документа смотрите на странице{" "}
                <Link href="/license" className="font-medium text-[#1b1b1b] underline! underline-offset-4">
                  образовательной лицензии
                </Link>
                .
              </p>
            ) : null}
            {city.hskCenters.length > 0 ? (
              <p>
                Официальные страницы экзамена HSK {city.inCity}:{" "}
                {city.hskCenters.map((center, index) => (
                  <span key={center.url}>
                    {index > 0 ? ", " : null}
                    <a
                      href={center.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="font-medium text-[#1b1b1b] underline! underline-offset-4"
                    >
                      {center.name}
                    </a>
                  </span>
                ))}
                .
              </p>
            ) : null}
          </div>
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link href="/courses" className={buttonStyles({})}>
              Все курсы китайского языка
            </Link>
            <Link href="/chinese/hsk-test" className="font-medium text-[#1b1b1b] underline! underline-offset-4">
              Проверить уровень
            </Link>
          </div>
        </div>
      </section>

      <CourseProgramSection title="Чему вы научитесь на курсе китайского" />

      <TeachersSection description={TEACHERS_FACTS} />

      <ReviewsSection note={REVIEWS_FACTS} />

      <section className="page-shell-wide section-space">
        <div className="card-block card-block-lg card-ink">
          <div className="grid gap-6 lg:grid-cols-2">
            <div>
              <h2 className="text-[1.75rem] font-normal tracking-[-0.02em] leading-[1.15] text-white sm:text-4xl">
                Контакты для жителей {city.ofCity}
              </h2>
              <p className="mt-4 text-base leading-7 text-white/85">
                Звоните или пишите. {time.contact} Обычно отвечаем в течение 1–2 часов
                в этот период. Все консультации бесплатны.
              </p>
            </div>
            <div className="grid gap-3 text-white">
              <a
                href={`tel:${CONTACT_PHONE_TEL}`}
                className="text-[1.5rem] font-medium tracking-[-0.01em] leading-[1.2]"
              >
                {CONTACT_PHONE}
              </a>
              <a href={`mailto:${CONTACT_EMAIL}`} className="text-base text-white/80">
                {CONTACT_EMAIL}
              </a>
              <LeadModal
                triggerClassName={buttonStyles({
                  variant: "secondary",
                  size: "large",
                  className: "mt-4 w-fit",
                })}
                source={`city-${city.slug}-contact-card`}
                suppressFloatingCta
              >
                Записаться на пробное
              </LeadModal>
            </div>
          </div>
        </div>
      </section>

      <FAQSection
        title={`Вопросы о курсах китайского ${city.inCity}`}
        items={buildCityFaqs(city)}
        schemaId={`city-${city.slug}-faq`}
      />

      <section className="page-shell-wide section-space">
        <h2 className="text-[1.5rem] font-medium tracking-[-0.01em] text-[#262626] leading-[1.2]">
          Курсы китайского в других городах
        </h2>
        <ul className="mt-6 flex flex-wrap gap-3">
          {cities
            .filter((c) => c.slug !== city.slug)
            .map((c) => (
              <li key={c.slug}>
                <Link href={`/cities/${c.slug}`} className="tag-pill">
                  {c.name}
                </Link>
              </li>
            ))}
        </ul>
      </section>
    </main>
  );
}
