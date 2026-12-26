import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  FormatHero,
  FormatProvider,
  FormatQuiz,
  FormatTable,
  type CompareRow,
} from "@/components/studio/CompareParts";
import { Hanzi, StudioFinal, StudioPage } from "@/components/studio/Studio";
import s from "@/components/studio/compare.module.css";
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
        <FormatHero prices={prices} hanzi={<Hanzi name="zhong" />}>
          <h1>Мини-группа или индивидуально&nbsp;— что выбрать</h1>
          <p className="cs-lead">
            Оба формата работают, но дают разный результат. Переключите и сравните темп, цену,
            гибкость и практику.
          </p>
        </FormatHero>
        <FormatQuiz prices={prices} />
        <FormatTable title="Семь отличий в одной таблице" rows={rows} />
      </FormatProvider>

      <section className={s.who}>
        <div>
          <div className={s.image}>
            <Image
              src="/careers/online-chinese-school-team.webp"
              alt="Люди за общим столом, на экране видеоурок"
              width={1200}
              height={800}
              sizes="(max-width: 760px) 92vw, 800px"
            />
          </div>
          <h2>Кому подходит мини-группа</h2>
          <p>
            Детям от 7 лет, подросткам, студентам и взрослым, которые хотят учиться размеренно,
            экономно и в живой атмосфере. Группа задаёт ритм, поддерживает мотивацию, даёт реальные
            диалоги и снижает страх ошибки.
          </p>
          <Link href="/courses/online-chinese" className="cs-link">
            Курс с нуля в группе
          </Link>
        </div>
        <div>
          <div className={s.image}>
            <Image
              src="/careers/story-methodology.webp"
              alt="Занятие с конспектом за ноутбуком"
              width={1200}
              height={800}
              sizes="(max-width: 760px) 140vw, 960px"
            />
          </div>
          <h2>Кому подходит индивидуально</h2>
          <p>
            Тем, кому нужен максимальный темп, гибкое расписание или специализированная цель —
            например, поступление в Китай, корпоративные переговоры, конкретный экзамен HSK с
            дедлайном.
          </p>
          <Link href="/courses/chinese-for-kids" className="cs-link">
            Школьникам индивидуально
          </Link>
        </div>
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
