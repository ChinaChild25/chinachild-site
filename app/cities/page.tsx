import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/layout/PageHero";
import { StudioFaq, StudioFinal } from "@/components/studio/Studio";
import CityCard from "@/components/ui/CityCard";
import Reveal from "@/components/ui/Reveal";
import { cities } from "@/lib/cities";
import { COURSE_PACKAGES } from "@/lib/course-packages";
import { buildMetadata } from "@/lib/metadata";
import type { FaqItem } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Курсы китайского языка по городам России — школа ChinaChild онлайн",
  description:
    "Курсы китайского языка онлайн в Москве, Санкт-Петербурге, Казани, Краснодаре и других городах России: занятия по местному времени, бесплатный пробный урок.",
  path: "/cities",
  keywords: [
    "курсы китайского по городам",
    "китайский онлайн города России",
    "школа китайского регионы",
  ],
});

const { introduction, group, individual } = COURSE_PACKAGES;

const CITIES_FAQS: FaqItem[] = [
  {
    question: "Есть ли у школы очные курсы китайского в моём городе?",
    answer:
      "Нет, все занятия проходят онлайн с живым преподавателем. Поэтому программа, цена и преподаватели одинаковы для любого города, а время на дорогу не тратится.",
  },
  {
    question: "Моего города нет в списке. Можно ли учиться?",
    answer:
      "Да. Нужны компьютер, планшет или телефон, наушники и стабильный интернет. Список городов показывает только местные подробности: часовой пояс и где сдают HSK.",
  },
  {
    question: "По какому времени идут уроки?",
    answer:
      "Расписание подбираем под ваш часовой пояс: можно заниматься утром, вечером или в выходные. В заявке укажите город, и мы сразу предложим местное время.",
  },
  {
    question: "Сколько стоят курсы китайского языка?",
    answer: `Цена не зависит от города. Самостоятельный курс с нуля — ${introduction.priceLabel}, мини-группа до 5 человек — ${group.priceLabel} за ${group.lessonCount} занятий, индивидуально — от ${individual.priceLabel} за ${individual.lessonCount} занятий по ${individual.lessonMinutes} минут. Пробный урок бесплатный.`,
  },
  {
    question: "Где сдать экзамен HSK?",
    answer:
      "Даты и площадки публикует chinesetest.cn. На страницах городов мы называем только те центры, которые сами подтверждают приём экзамена. ChinaChild готовит к HSK, но экзамен не принимает.",
  },
];

export default function CitiesIndexPage() {
  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Города", path: "/cities" },
        ]}
      />
      <PageHero
        eyebrow="Города"
        title="Курсы китайского языка в России"
        description="Учим китайскому онлайн детей от 7 лет и взрослых по всей России. Уроки ставим по вашему местному времени. Выберите город: на его странице есть расписание, цены и место сдачи HSK."
        primaryCta={{ label: "Записаться на пробное", modal: true }}
        secondaryCta={{ label: "Все курсы", href: "/courses" }}
        heroToneClass="card-hero-cities"
        illustration="/heroes/kursy-kitajskogo-v-gorodah-rossii.webp"
        illustrationAlt="Открытка с собором Василия Блаженного между указателем направлений и глобусом"
        illustrationWidth={3024}
        illustrationHeight={1730}
        illustrationFill
      />

      <section className="page-shell-wide section-space">
        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {cities.map((city) => (
            <Reveal key={city.slug}>
              <CityCard city={city} heading="h2" />
            </Reveal>
          ))}
        </div>
      </section>

      <div className="cs cs-under">
        <StudioFaq title="Вопросы о курсах китайского в городах" items={CITIES_FAQS} schemaId="cities-faq-schema" />

        <StudioFinal
          title="Попробуйте урок в своём городе"
          text="60 минут с преподавателем онлайн, в удобное для вас местное время. Проверим уровень, обсудим цель и покажем платформу."
          pattern={["mi", "#1f5bff", "#cfe3ff"]}
          background="#e3eeff"
          source="cities-final"
        >
          <p className="cs-contacts">
            <Link href="/courses">Все курсы</Link>
          </p>
        </StudioFinal>
      </div>
    </main>
  );
}
