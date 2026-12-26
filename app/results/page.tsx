import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/layout/PageHero";
import { StudioFinal } from "@/components/studio/Studio";
import { glue } from "@/components/studio/glue";
import s from "@/components/studio/results.module.css";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Результаты учеников ChinaChild — кейсы и прогресс",
    description:
      "Результаты учеников ChinaChild: разговорный уровень, HSK 2 и мини-группы до 5. Налоговый вычет: до 19 500 ₽ за себя или до 14 300 ₽ за ребёнка.",
    path: "/results",
    keywords: [
      "результаты обучения китайскому",
      "кейсы учеников китайского",
      "выучить китайский за 6 месяцев",
      "разговорный китайский результат",
    ],
  });
}

const outcomes = [
  {
    mark: "HSK 2",
    title: "Разговорный уровень за 6 месяцев",
    body:
      "Базовая лицензированная программа выводит на уровень HSK 2. Это около 300 слов, 347 иероглифов и уверенный диалог в типовых ситуациях.",
  },
  {
    mark: "证",
    title: "Сертификат HSK как документ для резюме",
    body:
      "После HSK 2 многие ученики идут на официальный экзамен и получают международный сертификат, который признают вузы Китая и работодатели.",
  },
  {
    mark: "HSK 4–5",
    title: "Готовность к поступлению в Китае",
    body:
      "Дальнейшее обучение на платформе доводит до HSK 4–5 — уровней, признанных большинством университетов Китая для поступления на бакалавриат и магистратуру.",
  },
];

const cases = [
  {
    months: 4,
    name: "Школьник 12 лет",
    track: "Индивидуальный курс HSK 1",
    body:
      "За 4 месяца — постановка фонетики, 174 иероглифа уровня HSK 1, уверенный диалог о школе, увлечениях и семье. Сейчас готовится к HSK 2.",
  },
  {
    months: 6,
    name: "Взрослый с нуля",
    track: "Мини-группа HSK 1–2",
    body:
      "За 6 месяцев — разговорный уровень HSK 2. По итогу программы запланирована поездка в Шанхай и сдача официального экзамена.",
  },
  {
    months: 8,
    name: "Сотрудник логистической компании",
    track: "Корпоративная мини-группа",
    body:
      "За 8 месяцев — деловая переписка с китайскими поставщиками, понимание счетов и спецификаций, простые созвоны без переводчика.",
  },
];

export default function ResultsPage() {
  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Результаты", path: "/results" },
        ]}
      />
      <PageHero
        eyebrow="Результаты"
        title="Что получают ученики ChinaChild"
        description="Программа рассчитана на конкретный измеримый результат: разговорный уровень HSK 2 за 6 месяцев, сертификат HSK для резюме и понятный маршрут к HSK 4 для поступления в Китай."
        primaryCta={{ label: "Записаться на пробное", modal: true }}
        secondaryCta={{ label: "Все курсы", href: "/courses" }}
        heroToneClass="card-hero-results"
        illustration="/heroes/rezultaty-uchenikov-chinachild-optimized.webp"
        illustrationAlt="Прогресс учеников ChinaChild: сертификат, процент результата и учебные цели"
        illustrationWidth={1134}
        illustrationHeight={752}
        illustrationFill
      />

      <div className="cs cs-under">
        <section>
          <ul className={s.outcomes}>
            {outcomes.map((outcome) => (
              <li key={outcome.title}>
                <b aria-hidden="true" lang={outcome.mark === "证" ? "zh" : undefined}>
                  {outcome.mark}
                </b>
                <h2>{glue(outcome.title)}</h2>
                <p>{glue(outcome.body)}</p>
              </li>
            ))}
          </ul>
        </section>

        <section>
          <div className="cs-head">
            <h2>Кейсы учеников</h2>
            <p>
              Маршруты, по которым проходят разные категории учеников&nbsp;— от школьников до
              корпоративных команд.
            </p>
          </div>
          <ul className={s.cases}>
            {cases.map((item) => (
              <li key={item.name}>
                <div className={s.months} style={{ "--months": item.months } as CSSProperties} aria-hidden="true">
                  <b>{item.months}</b>
                  <span>{item.months === 4 ? "месяца" : "месяцев"}</span>
                </div>
                <div>
                  <small>{item.track}</small>
                  <h3>{item.name}</h3>
                </div>
                <p>{glue(item.body)}</p>
              </li>
            ))}
          </ul>
        </section>

        <StudioFinal
          title="Хотите такой же результат?"
          text="Запишитесь на бесплатное пробное занятие. Преподаватель оценит ваш уровень, поставит цель и подберёт подходящий курс."
          pattern={["mi", "#1f5bff", "#cfe3ff"]}
          background="#e3eeff"
          source="results-cta"
        >
          <p className="cs-contacts">
            <Link href="/reviews">Отзывы учеников</Link>
          </p>
        </StudioFinal>
      </div>
    </main>
  );
}
