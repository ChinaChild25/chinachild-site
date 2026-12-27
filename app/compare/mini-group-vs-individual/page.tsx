import type { Metadata } from "next";
import Link from "next/link";
import {
  FormatHero,
  FormatProvider,
  FormatQuiz,
  FormatTable,
  type CompareRow,
} from "@/components/studio/CompareParts";
import { BigPair } from "@/components/studio/Flow";
import { StudioFinal, StudioPage } from "@/components/studio/Studio";
import { COURSE_PACKAGES, lessonPriceLabel } from "@/lib/course-packages";
import { buildMetadata } from "@/lib/metadata";

export const metadata: Metadata = buildMetadata({
  title: "Мини-группа или индивидуальные занятия китайским",
  description:
    "Мини-группа до 5 vs индивидуально по китайскому: темп, стоимость, гибкость, мотивация. Что выбрать новичку и занятому взрослому — таблица сравнения.",
  path: "/compare/mini-group-vs-individual",
  keywords: [
    "мини-группа или индивидуально китайский",
    "групповые или индивидуальные занятия HSK",
    "сравнение форматов обучения китайскому",
    "что лучше группа или репетитор",
  ],
});

const { individual, group } = COURSE_PACKAGES;

const prices = [
  `От ${individual.priceLabel} за ${individual.lessonCount} занятий`,
  `${group.priceLabel} за ${group.lessonCount} занятий`,
] as const;

const rows: CompareRow[] = [
  { feature: "Темп", values: ["Свой: преподаватель подстраивается", "Средний: равняется на группу"] },
  {
    feature: "Цена за урок",
    values: [`≈ ${lessonPriceLabel("individual")}`, `≈ ${lessonPriceLabel("group")}`],
  },
  {
    feature: "Гибкость расписания",
    values: ["Перенос и изменения возможны", "Фиксированное расписание группы"],
  },
  {
    feature: "Разговорная практика",
    values: [
      "Один на один с преподавателем, больше времени на речь",
      "Диалоги в парах и тройках, роли",
    ],
  },
  {
    feature: "Социализация и мотивация",
    values: ["Зависит от внутренней дисциплины", "Высокая: поддержка соучеников"],
  },
  {
    feature: "Контроль ошибок",
    values: ["Каждая ошибка разбирается персонально", "Преподаватель распределяет внимание"],
  },
  {
    feature: "Скорость прогресса",
    values: ["Можно ускорить за счёт интенсивности", "Стабильная, по программе"],
  },
];

export default function CompareFormatsPage() {
  return (
    <StudioPage
      crumbs={[
        { name: "Главная", path: "/" },
        { name: "Сравнения", path: "/compare/mini-group-vs-individual" },
        { name: "Группа или индивидуально", path: "/compare/mini-group-vs-individual" },
      ]}
    >
      <FormatProvider>
        <FormatHero prices={prices}>
          <h1>Мини-группа или индивидуально&nbsp;— что выбрать</h1>
          <p className="cs-lead">
            Оба формата работают, но дают разный результат. Переключите и сравните темп, цену,
            гибкость и практику.
          </p>
        </FormatHero>
        <FormatQuiz prices={prices} />
        <FormatTable title="Семь отличий в одной таблице" rows={rows} />
      </FormatProvider>

      <section>
        <BigPair
          as="h2"
          items={[
            {
              title: "Кому подходит мини-группа",
              big: (
                <>
                  до <i>5</i>
                </>
              ),
              body: "Детям от 7 лет, подросткам, студентам и взрослым, которые хотят учиться размеренно, экономно и в живой атмосфере. Группа задаёт ритм, поддерживает мотивацию, даёт реальные диалоги и снижает страх ошибки.",
              link: { href: "/courses/online-chinese", title: "Курс с нуля в группе" },
              colors: ["#2b3d28", "#d3f56b", "#ffffff"],
            },
            {
              title: "Кому подходит индивидуально",
              big: (
                <>
                  <i>1</i> на 1
                </>
              ),
              body: "Тем, кому нужен максимальный темп, гибкое расписание или специализированная цель — например, поступление в Китай, корпоративные переговоры, конкретный экзамен HSK с дедлайном.",
              link: { href: "/courses/chinese-for-kids", title: "Школьникам индивидуально" },
              colors: ["#ffb9ae", "#1f1f1f", "#1f1f1f"],
            },
          ]}
        />
      </section>

      <StudioFinal
        title={"Не уверены\u00a0— попробуйте бесплатно"}
        text="На пробном уроке преподаватель посмотрит ваш темп и предложит формат под цель. Никаких обязательств — решение остаётся за вами."
        pattern={["shan", "#1f5bff", "#cfe3ff"]}
        background="#e3eeff"
        flip
        source="compare-formats-cta"
      >
        <p className="cs-contacts">
          <Link href="/price">Цены и тарифы</Link>
          <Link href="/courses">Все курсы</Link>
        </p>
      </StudioFinal>
    </StudioPage>
  );
}
