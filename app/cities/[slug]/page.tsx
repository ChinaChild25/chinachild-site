import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import JsonLd from "@/components/seo/JsonLd";
import { Quotes } from "@/components/studio/Blocks";
import { CityClock, CityName } from "@/components/studio/CityParts";
import Prices from "@/components/studio/Prices";
import Program from "@/components/studio/Program";
import {
  Icon,
  Pattern,
  StudioFaq,
  StudioFinal,
  StudioPage,
  Team,
  TrialButton,
} from "@/components/studio/Studio";
import { CITY_LOOKS } from "@/components/studio/city-looks";
import { glue } from "@/components/studio/glue";
import s from "@/components/studio/city.module.css";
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
import { LICENSE_REGION_INSTRUMENTAL } from "@/lib/site-config";
import { reviews, type FaqItem } from "@/lib/site-data";

type CityPageProps = {
  params: Promise<{ slug: string }>;
};

export const revalidate = false;

const courseLinks = [
  {
    href: "/courses/online-chinese",
    icon: "play-list-1",
    title: "С нуля онлайн",
    body: "Без подготовки: тоны, пиньинь, первые фразы и иероглифы.",
  },
  {
    href: "/courses/chinese-for-adults",
    icon: "airplane-enabled",
    title: "Взрослым",
    body: "Для поездок, работы и для себя. Разговорный китайский вечером или в выходные.",
  },
  {
    href: "/courses/chinese-for-kids",
    icon: "smiley-laughing-1",
    title: "Детям и школьникам",
    body: "С 7 лет, по возрасту и школьной нагрузке. Старшим — подготовка к ОГЭ и ЕГЭ.",
  },
  {
    href: "/repetitor-kitayskogo",
    icon: "class-lesson",
    title: "Репетитор",
    body: "Один на один: личный план, свой темп и расписание. Преподавателя подбираем под цель.",
  },
  {
    href: "/courses/hsk-preparation",
    icon: "target-3",
    title: "Подготовка к HSK",
    body: "Уровни 1–6: формат заданий, слова, аудирование и пробные тесты.",
  },
  {
    href: "/courses/business-chinese",
    icon: "chat-two-bubbles-oval",
    title: "Китайский для работы",
    body: "Переписка, переговоры и лексика вашей сферы. Для компаний — корпоративные группы.",
  },
] as const;

/** Преподавательница из Санкт-Петербурга в своём городе стоит первой. */
const team = [
  {
    slug: "zhao-li",
    text: "Носитель путунхуа из Хэбэя: живая речь, культура и разговорная скорость.",
  },
  {
    slug: "anastasia-ponomareva",
    text: "Училась в Даляньском университете иностранных языков. Ставит произношение и объясняет грамматику по-русски.",
  },
  {
    slug: "milena-karlova",
    text: "Востоковед и автор учебных пособий. Ведёт школьников, студентов и взрослых с нуля.",
  },
] as const;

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

/** «A, B и C»: официальные страницы центров, где принимают экзамен. */
function CenterLinks({ centers }: { centers: CityData["hskCenters"] }) {
  return centers.map((center, index) => (
    <span key={center.url}>
      {index > 0 ? ", " : null}
      <a href={center.url} target="_blank" rel="noopener noreferrer" className="cs-link">
        {center.name}
      </a>
    </span>
  ));
}

/** Открытка города без полей: в карусели видна только сама достопримечательность. */
function CityPicture({ slug }: { slug: string }) {
  const [x, y, width, height] = CITY_LOOKS[slug].crop;
  return (
    <span className={s.image} style={{ aspectRatio: `${width} / ${height}` }}>
      <Image
        src={`/cities/${slug}.webp`}
        alt=""
        width={748}
        height={734}
        sizes="(max-width: 760px) 150vw, 700px"
        style={{
          width: `${74800 / width}%`,
          left: `${(-100 * x) / width}%`,
          top: `${(-100 * y) / height}%`,
        }}
      />
    </span>
  );
}

export default async function CityLandingPage({ params }: CityPageProps) {
  const { slug } = await params;
  const city = getCityBySlug(slug);
  const look = CITY_LOOKS[slug];
  if (!city || !look) notFound();
  const time = describeCityTime(city);
  const [background, hanzi, text] = look.colors;
  const { photo } = look;
  const people = slug === "saint-petersburg" ? [...team].reverse() : team;

  return (
    <StudioPage
      crumbs={[
        { name: "Главная", path: "/" },
        { name: "Города", path: "/cities" },
        { name: city.name, path: `/cities/${city.slug}` },
      ]}
    >
      <JsonLd data={createCityServiceSchema(city)} id={`city-${city.slug}-service`} />

      <section>
        <div
          className={`cs-block ${s.hero}`}
          style={
            {
              "--bg": background,
              "--hz": hanzi,
              "--fg": text,
              "--n": look.name.length,
              "--width": photo.width,
              "--right": photo.right,
              "--bottom": photo.bottom,
              "--mobile": photo.mobile,
            } as CSSProperties
          }
        >
          <h1>
            Курсы китайского языка <span>{city.inCity}</span> онлайн
          </h1>
          <div className={s.action}>
            <TrialButton source={`city-${city.slug}-hero`} light={text !== "#1f1f1f"} />
            <p>С нуля, детям от 7 лет и взрослым. Группы до 5 человек или один на один.</p>
          </div>
          <Image
            className={photo.multiply ? `${s.landmark} ${s.multiply}` : s.landmark}
            src={`/studio/city-${city.slug}.webp`}
            alt={city.imageAlt}
            width={1000}
            height={800}
            sizes="(max-width: 760px) 90vw, 700px"
            priority
          />
          <CityName syllables={look.name} />
        </div>
        <div className={s.caption}>
          <span>{look.note}</span>
          <span>Нажмите на иероглиф и послушайте</span>
        </div>
      </section>

      <section className={`cs-block cs-on ${s.about}`}>
        <div className={s.portrait}>
          <Image
            src="/studio/teacher-cut.webp"
            alt="Преподаватель ведёт онлайн-урок"
            width={1400}
            height={934}
            sizes="(max-width: 760px) 140vw, 1000px"
          />
        </div>
        <div className={s.aboutText}>
          <h2>
            Обучение китайскому языку {city.inCity} <span>без дороги через город</span>
          </h2>
          <p className="cs-lead">{glue(city.about[0])}</p>
          {city.about.slice(1).map((paragraph) => (
            <p key={paragraph}>{glue(paragraph)}</p>
          ))}
          <details className="cs-more">
            <summary>Лицензия и документ об обучении</summary>
            <p>
              {city.licensedRegion
                ? `Образовательная лицензия выдана ${LICENSE_REGION_INSTRUMENTAL}. Документ о прохождении программы дополнительного профессионального образования можно использовать для возврата налогового вычета 13%.`
                : `Программа HSK 1–2 лицензирована ${LICENSE_REGION_INSTRUMENTAL}. По итогам курса получаете документ о прохождении программы дополнительного профессионального образования.`}{" "}
              Номер, дата и скан — на странице{" "}
              <Link href="/license" className="cs-link">
                образовательной лицензии
              </Link>
              .
            </p>
          </details>
        </div>
      </section>

      <section className={`cs-block ${s.time}`}>
        <div>
          <h2>Удобное расписание</h2>
          <p>Утром до работы, вечером или в выходные. {time.lesson}</p>
        </div>
        <CityClock city={city.name} mskOffset={city.mskOffset} />
      </section>

      <section>
        <div className="cs-head">
          <h2>Какой курс китайского выбрать {city.inCity}</h2>
          <p>
            Занятия открыты из любой точки {city.ofCity}, а также {city.nearby}.
          </p>
        </div>
        <ul className={s.courses}>
          {courseLinks.map((course) => (
            <li key={course.href}>
              <Icon name={course.icon} />
              <h3>
                <Link href={course.href}>{course.title}</Link>
              </h3>
              <p>{course.body}</p>
            </li>
          ))}
        </ul>
        <div className="cs-actions">
          <Link href="/courses" className="cs-link">
            Все курсы китайского языка
          </Link>
          <Link href="/chinese/hsk-test" className="cs-link">
            Проверить уровень
          </Link>
        </div>
      </section>

      <Prices
        title={
          <>
            Цена не зависит <span>от города</span>
          </>
        }
        hanzi="城"
        palette={look.prices}
      />

      <Program title="Чему вы научитесь на курсе китайского" tone={look.prices === "lime" ? "orange" : "lime"} />

      <section id="prepodavateli">
        <div className="cs-head">
          <h2>Преподаватели школы</h2>
          <p>
            Русскоязычные преподаватели, которые учились в университетах Китая, и носитель путунхуа.
            Урок, материалы и запись занятия&nbsp;— в одном личном кабинете.
          </p>
        </div>
        <Team people={people} />
        <div className="cs-actions">
          <Link href="/team" className="cs-link">
            Все преподаватели
          </Link>
        </div>
      </section>

      <Quotes title="Отзывы наших учеников" items={reviews.slice(0, 2)} tone="violet" />

      <section className={`cs-block ${s.hsk}`}>
        <Pattern of={["ren", "#1f5bff", "#cfe3ff"]} className={s.pattern} />
        <div>
          <h2>Где сдать экзамен HSK {city.inCity}</h2>
          <div>
            <p className="cs-lead">{describeHsk(city)}</p>
            <p className={s.hskNote} style={{ marginTop: 16 }}>
              {city.hskCenters.length > 0 ? (
                <>
                  Официальные страницы экзамена: <CenterLinks centers={city.hskCenters} />.{" "}
                </>
              ) : null}
              ChinaChild готовит к HSK, но сам экзамен не принимает.
            </p>
          </div>
        </div>
      </section>

      <StudioFaq
        title={`Вопросы о курсах китайского ${city.inCity}`}
        items={buildCityFaqs(city)}
        schemaId={`city-${city.slug}-faq`}
      />

      <section>
        <div className="cs-head">
          <h2>Курсы китайского в других городах</h2>
        </div>
        <ul className={`cs-snap ${s.cities}`}>
          {cities
            .filter((item) => item.slug !== city.slug)
            .map((item) => (
              <li key={item.slug}>
                <Link href={`/cities/${item.slug}`}>
                  <CityPicture slug={item.slug} />
                  {item.name}
                </Link>
              </li>
            ))}
        </ul>
      </section>

      <StudioFinal
        title="Первый урок бесплатно"
        text={`За 60 минут преподаватель проверит уровень и подскажет формат под вашу цель. ${time.contact} Обычно отвечаем в течение 1–2 часов.`}
        pattern={look.pattern}
        background={look.form}
        source={`city-${city.slug}-contact-card`}
      />
    </StudioPage>
  );
}
