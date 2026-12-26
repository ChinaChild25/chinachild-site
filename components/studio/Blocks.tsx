import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import Avatar from "@/components/ui/Avatar";
import {
  INDIVIDUAL_MODULE_CONTINUATION_COPY,
  INDIVIDUAL_MODULE_TERMS,
  type IndividualCourseModule,
} from "@/lib/course-modules";
import { YANDEX_BUSINESS_REVIEWS_URL } from "@/lib/site-config";
import { getReviewYandexUrl, REVIEW_SOURCE_LABELS, type Review } from "@/lib/site-data";
import { glue } from "./glue";
import ScrollSteps from "./ScrollSteps";
import { Icon } from "./Studio";
import type { IconName } from "./icons";
import { toneStyle, type ToneName } from "./tones";
import { YANDEX_RATING, YANDEX_REVIEW_COUNT } from "./YandexPlace";
import s from "./blocks.module.css";

const { lessonCount, lessonMinutes, priceLabel } = INDIVIDUAL_MODULE_TERMS;

/** Плавная линия через кружки: x в сотых долях полотна на кружок, y в процентах высоты. */
function trailPath(points: readonly number[]) {
  // Концы далеко за краями страницы: линия приходит слева и уходит вправо.
  const xy = [
    [-300, points[0] - 30],
    ...points.map((y, i) => [i * 100 + 50, y]),
    [points.length * 100 + 300, points[points.length - 1] + 40],
  ];
  return xy.slice(1).reduce((d, [x, y], i) => {
    const [px, py] = xy[i];
    const half = (x - px) / 2;
    return `${d}C${px + half} ${py} ${x - half} ${y} ${x} ${y}`;
  }, `M${xy[0].join(" ")}`);
}

/** Тропа: линия с кружками, которая загорается по мере прокрутки. */
function Trail({ points }: { points: readonly number[] }) {
  const d = trailPath(points);
  return (
    <div className={s.trail} style={{ "--count": points.length } as CSSProperties} aria-hidden="true">
      {[s.trailBase, s.trailDone].map((name) => (
        <svg key={name} className={name} viewBox={`0 0 ${points.length * 100} 100`} preserveAspectRatio="none">
          <path d={d} vectorEffect="non-scaling-stroke" />
        </svg>
      ))}
      {points.map((y, i) => (
        <i key={y} style={{ "--n": i, "--y": `${y}%` } as CSSProperties}>
          {i + 1}
        </i>
      ))}
    </div>
  );
}

/** Месяц с преподавателем: восемь занятий на одной тропе, по два на каждую тему. */
export function ModulePlan({ module, tone }: { module: IndividualCourseModule; tone: ToneName }) {
  const perStage = 60 / lessonMinutes;
  return (
    <section
      id="individual-module"
      aria-labelledby="individual-module-title"
      className={s.module}
      style={toneStyle(tone)}
    >
      <div className={s.moduleHead}>
        <div>
          <h2 id="individual-module-title">{module.name}</h2>
          <p className="cs-lead">{module.description}</p>
        </div>
        <p className={s.price}>
          <b>{priceLabel}</b>
          за месяц, {lessonCount} занятий по&nbsp;{lessonMinutes}&nbsp;минут
        </p>
      </div>
      <Trail points={[74, 48, 36, 56, 66, 44, 24, 20]} />
      <ol className={s.stages}>
        {module.stages.map((stage, index) => (
          <li key={stage.order}>
            <div className={s.lessons} aria-hidden="true">
              {Array.from({ length: stage.hours * perStage }, (_, i) => (
                <i key={i}>{index * stage.hours * perStage + i + 1}</i>
              ))}
            </div>
            <div>
              <h3>{stage.title}</h3>
              <small>{stage.hours}&nbsp;часа</small>
              <p>{stage.description}</p>
            </div>
          </li>
        ))}
      </ol>
      <p className={s.terms}>Это не подписка и не рассрочка. {INDIVIDUAL_MODULE_CONTINUATION_COPY}</p>
    </section>
  );
}

/** Шаги вдоль тропы, когда на странице уже есть другая история с кадрами. */
export function TrailSteps({
  title,
  lead,
  items,
  tone,
}: {
  title: string;
  lead?: string;
  items: readonly { title: string; body: string }[];
  tone: ToneName;
}) {
  return (
    <section className={s.module} style={toneStyle(tone)}>
      <div className="cs-head">
        <h2>{title}</h2>
        {lead ? <p>{glue(lead)}</p> : null}
      </div>
      <Trail points={[70, 38, 54, 22]} />
      <ol className={s.stages}>
        {items.map((item, index) => (
          <li key={item.title}>
            <div className={s.lessons} aria-hidden="true">
              <i>{index + 1}</i>
            </div>
            <div>
              <h3>{item.title}</h3>
              <p>{glue(item.body)}</p>
            </div>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Отзывы как переписка: портрет, реплика и ссылка на источник. */
export function Quotes({
  title,
  text,
  items,
  tone,
  full = false,
}: {
  title: string;
  text?: string;
  items: readonly Review[];
  tone: ToneName;
  /** С оценкой, датой и источником: на странице отзывов. */
  full?: boolean;
}) {
  if (items.length === 0) return null;
  return (
    <section style={toneStyle(tone)}>
      <div className="cs-head">
        <h2>{title}</h2>
        {text ? <p>{glue(text)}</p> : null}
        <p>
          {YANDEX_RATING} на Яндекс Картах,{" "}
          <a
            href={YANDEX_BUSINESS_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="cs-link"
          >
            {YANDEX_REVIEW_COUNT} отзывов
          </a>
        </p>
      </div>
      <div className={s.chat}>
        {items.map((review) => {
          const href = getReviewYandexUrl(review);
          return (
            <figure key={review.author}>
              <Avatar name={review.author} src={review.image || undefined} size={72} className={s.face} />
              <div>
                <figcaption>
                  {review.author}
                  {review.result ? <small>{review.result}</small> : null}
                </figcaption>
                {full ? <Rating review={review} /> : null}
                <blockquote>{review.body}</blockquote>
                {href ? (
                  <a href={href} target="_blank" rel="noopener noreferrer nofollow" className="cs-link">
                    Отзыв на Яндексе
                  </a>
                ) : null}
              </div>
            </figure>
          );
        })}
      </div>
    </section>
  );
}

function Rating({ review }: { review: Review }) {
  const rating = review.rating ?? 5;
  return (
    <p className={s.stars}>
      <span role="img" aria-label={`Оценка ${rating} из 5`}>
        {"★".repeat(rating)}
      </span>
      {review.date ? (
        <time dateTime={review.date}>
          {new Date(review.date).toLocaleDateString("ru-RU", { year: "numeric", month: "long" })}
        </time>
      ) : null}
      {review.source ? <span>{REVIEW_SOURCE_LABELS[review.source]}</span> : null}
    </p>
  );
}

/** Факты о курсе: значки в кружках, на фоне страницы. */
export function Facts({
  id,
  title,
  items,
  tone,
}: {
  id: string;
  title: string;
  items: readonly { icon: IconName; term: string; value: ReactNode }[];
  tone: ToneName;
}) {
  return (
    <section aria-labelledby={id} className={s.facts} style={toneStyle(tone)}>
      <h2 id={id}>{title}</h2>
      <dl>
        {items.map((item) => (
          <div key={item.term}>
            <span aria-hidden="true">
              <Icon name={item.icon} />
            </span>
            <dt>{item.term}</dt>
            <dd>{glue(item.value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

// Кадры платформы для шагов: у окна одна форма, лишнее справа и снизу обрезано.
const SHOTS = {
  lesson: { src: "/studio/platform-lesson.webp", alt: "Видеоурок в личном кабинете ChinaChild", width: 1700, height: 967 },
  schedule: { src: "/studio/platform-schedule.webp", alt: "Расписание ближайших уроков в личном кабинете", width: 1500, height: 405 },
  skills: { src: "/studio/platform-skills.webp", alt: "Оценка навыков ученика: говорение, лексика, грамматика", width: 1500, height: 656 },
  summary: { src: "/studio/platform-summary.webp", alt: "Резюме урока в личном кабинете", width: 1500, height: 411 },
  trainer: { src: "/studio/platform-trainer.webp", alt: "Тренажёр иероглифов в личном кабинете", width: 1500, height: 970 },
} as const;

/** Шаги: окно платформы стоит на месте и меняет кадр, пока посетитель идёт по шагам. */
export function Steps({
  id,
  title,
  lead,
  items,
  marks,
  shots,
  tone,
  flip,
}: {
  id?: string;
  title: ReactNode;
  lead?: ReactNode;
  items: readonly { title: ReactNode; body: ReactNode; key?: string }[];
  /** Иероглифы вместо номеров. */
  marks?: readonly string[];
  /** Кадр к каждому шагу. */
  shots: readonly (keyof typeof SHOTS)[];
  tone: ToneName;
  flip?: boolean;
}) {
  return (
    <ScrollSteps id={id} className={flip ? `${s.steps} ${s.stepsFlip}` : s.steps} style={toneStyle(tone)}>
      <div className={s.side}>
        <h2>{title}</h2>
        {lead ? <p className="cs-lead">{glue(lead)}</p> : null}
        <div className={s.stage}>
          <div>
            {shots.map((name, index) => (
              <Image key={name} {...SHOTS[name]} alt={SHOTS[name].alt} data-n={index + 1} sizes="(max-width: 1000px) 120vw, 1100px" />
            ))}
          </div>
        </div>
      </div>
      <ol>
        {items.map((item, index) => (
          <li key={item.key ?? index}>
            <b lang={marks ? "zh" : undefined} aria-hidden="true">
              {marks ? marks[index] : index + 1}
            </b>
            <h3>{item.title}</h3>
            <p>{glue(item.body)}</p>
          </li>
        ))}
      </ol>
    </ScrollSteps>
  );
}

/** Короткая статья: иероглиф вкатывается в круге из-за края страницы. */
export function Essay({
  title,
  sign,
  tone,
  flip,
  children,
}: {
  title: string;
  /** Иероглиф, чтение и перевод. */
  sign: readonly [hanzi: string, pinyin: string, ru: string];
  tone: ToneName;
  flip?: boolean;
  children: ReactNode;
}) {
  return (
    <section
      className={flip ? `${s.essay} ${s.essayFlip}` : s.essay}
      style={toneStyle(tone)}
    >
      <p className={s.sign}>
        <b lang="zh">{sign[0]}</b>
        <span>
          {sign[1]}, {sign[2]}
        </span>
      </p>
      <div>
        <h2>{title}</h2>
        {children}
      </div>
    </section>
  );
}

/** Доводы со значками: без карточек, на фоне страницы. */
export function Points({
  items,
  tone,
  columns = 2,
}: {
  items: readonly { icon: IconName; title: string; body: ReactNode }[];
  tone: ToneName;
  columns?: 2 | 4;
}) {
  return (
    <ul className={columns === 4 ? `${s.points} ${s.points4}` : s.points} style={toneStyle(tone)}>
      {items.map((item) => (
        <li key={item.title}>
          <Icon name={item.icon} />
          <div>
            <h3>{item.title}</h3>
            <p>{glue(item.body)}</p>
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Кому и какой курс: иероглиф в крупной фигуре, под ней подпись. */
export function Shapes({
  items,
}: {
  items: readonly { hanzi: string; title: string; body: string; href?: string }[];
}) {
  return (
    <ul className={s.shapes}>
      {items.map((item) => (
        <li key={item.title}>
          <div lang="zh" aria-hidden="true">
            {item.hanzi}
          </div>
          <h3>{item.href ? <Link href={item.href}>{item.title}</Link> : item.title}</h3>
          <p>{glue(item.body)}</p>
        </li>
      ))}
    </ul>
  );
}
