import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { COURSE_PACKAGES, lessonPriceLabel, type CoursePackageId } from "@/lib/course-packages";
import s from "./prices.module.css";

const { introduction, group, individual } = COURSE_PACKAGES;

const ROWS: Record<CoursePackageId, { name: string; lessons: string; price: string }> = {
  introduction: {
    name: "Китайский с нуля",
    lessons: `${introduction.lessonCount} урока в своём темпе`,
    price: introduction.priceLabel,
  },
  group: {
    name: "Мини-группа до 5 человек",
    lessons: `${group.lessonCount} занятий`,
    price: group.priceLabel,
  },
  individual: {
    name: "Индивидуально",
    lessons: `${individual.lessonCount} занятий по ${individual.lessonMinutes} минут`,
    price: `от ${individual.priceLabel}`,
  },
};

const PALETTES = {
  pink: ["#ffb9ae", "#ff6338", "#7c463d"],
  lime: ["#d3f56b", "#b4dc3c", "#4e6118"],
  sky: ["#cfe3ff", "#8fb8ff", "#3d5272"],
} as const;

/** Три формата обучения и цены из тарифов сайта, одной таблицей. */
export default function Prices({
  title,
  hanzi,
  palette = "pink",
  note = "Пробный урок бесплатный.",
  formats = ["introduction", "group", "individual"],
}: {
  title: ReactNode;
  hanzi: string;
  palette?: keyof typeof PALETTES;
  note?: ReactNode;
  formats?: readonly CoursePackageId[];
}) {
  const [bg, sign, muted] = PALETTES[palette];
  return (
    <section
      id="tseny"
      className={`cs-block cs-on ${s.prices}`}
      style={{ "--bg": bg, "--sign": sign, "--note": muted } as CSSProperties}
    >
      <b className={s.sign} lang="zh" aria-hidden="true">
        {hanzi}
      </b>
      <div className={s.top}>
        <h2>{title}</h2>
      </div>
      <table>
        <caption className="cs-vh">Форматы обучения и цены</caption>
        <thead>
          <tr>
            <th scope="col">Формат</th>
            <th scope="col">Занятия</th>
            <th scope="col">Цена</th>
            <th scope="col">За урок</th>
          </tr>
        </thead>
        <tbody>
          {formats.map((id) => (
            <tr key={id}>
              <th scope="row">{ROWS[id].name}</th>
              <td className={s.lessons}>{ROWS[id].lessons}</td>
              <td className={s.sum}>{ROWS[id].price}</td>
              <td>≈ {lessonPriceLabel(id)}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <div className={`cs-actions ${s.foot}`}>
        <Link href="/price" className="cs-btn cs-btn-s">
          Все тарифы
        </Link>
        <p>{note}</p>
      </div>
    </section>
  );
}
