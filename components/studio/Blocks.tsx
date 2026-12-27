import type { CSSProperties, ReactElement, ReactNode } from "react";
import Avatar from "@/components/ui/Avatar";
import {
  INDIVIDUAL_MODULE_CONTINUATION_COPY,
  INDIVIDUAL_MODULE_TERMS,
  type IndividualCourseModule,
} from "@/lib/course-modules";
import { YANDEX_BUSINESS_REVIEWS_URL } from "@/lib/site-config";
import { getReviewYandexUrl, REVIEW_SOURCE_LABELS, type Review } from "@/lib/site-data";
import { Laptop, Phone, Scene, Tablet, type PhoneName, type SceneName, type ScreenName } from "./Devices";
import { glue } from "./glue";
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
    ...points.map((y, i) => [i * 100, y]),
    [points.length * 100 + 300, points[points.length - 1] + 40],
  ];
  return xy.slice(1).reduce((d, [x, y], i) => {
    const [px, py] = xy[i];
    const half = (x - px) / 2;
    return `${d}C${px + half} ${py} ${x - half} ${y} ${x} ${y}`;
  }, `M${xy[0].join(" ")}`);
}

/** Тропа: линия с кружками, которая загорается по мере прокрутки. Кружки стоят по левому краю колонок текста под ней. */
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
        <i key={i} style={{ "--n": i, "--y": `${y}%` } as CSSProperties}>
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

// Что стоит в плитке шага: компьютер с кабинетом или телефон с приложением.
type Shot = { laptop?: ScreenName; phone?: PhoneName; tablet?: true; scene?: SceneName };

/** Устройства чередуются: одно и то же дважды на странице не ставим. */
const SHOTS = {
  lesson: { laptop: "lesson" },
  summary: { laptop: "review" },
  duo: { laptop: "lesson", phone: "chat" },
  practice: { laptop: "trainer", phone: "words" },
  writing: { phone: "writing" },
  call: { phone: "lesson" },
  cards: { phone: "cards" },
  tablet: { tablet: true },
  window: { scene: "window" },
  table: { scene: "table" },
  violet: { scene: "violet" },
  test: { scene: "test" },
  pocket: { scene: "pocket" },
} as const satisfies Record<string, Shot>;

/** Сутки двадцатью четырьмя полосками: подсвечено время, когда школа отвечает. */
function Hours() {
  return (
    <div className={s.hours} aria-hidden="true">
      <b>09:00–21:00</b>
      <span>по Москве, каждый день</span>
      <div>
        {Array.from({ length: 24 }, (_, hour) => (
          <i key={hour} data-on={hour >= 9 && hour < 21} />
        ))}
      </div>
    </div>
  );
}

const STEP_COLORS = ["pale", "soft", "strong"] as const;

/** Шаги лесенкой: первый стоит вровень с заголовком, дальше слева и справа по очереди. */
export function Steps({
  id,
  title,
  lead,
  items,
  marks,
  shots,
  tone,
}: {
  id?: string;
  title: ReactNode;
  lead?: ReactNode;
  items: readonly { title: ReactNode; body: ReactNode; key?: string }[];
  /** Иероглифы вместо номеров. */
  marks?: readonly string[];
  /** Экран к каждому шагу; hours — часы, в которые отвечаем на заявку; можно передать своё. */
  shots: readonly (keyof typeof SHOTS | "hours" | ReactElement)[];
  tone: ToneName;
}) {
  return (
    <section id={id} className={s.steps} style={toneStyle(tone)}>
      <div className="cs-head">
        <h2>{title}</h2>
        {lead ? <p>{glue(lead)}</p> : null}
      </div>
      <ol role="list">
        {items.map((item, index) => {
          const shot = shots[index];
          return (
            <li key={item.key ?? index} style={{ "--n": index + 1 } as CSSProperties}>
              <div
                className={`cs-on ${s.shot}`}
                data-color={STEP_COLORS[index % STEP_COLORS.length]}
                data-free={shot === "duo" || shot === "practice" || shot === "tablet" || undefined}
              >
                {shot === "hours" ? <Hours /> : typeof shot === "string" ? <Device {...SHOTS[shot]} /> : shot}
              </div>
              <b lang={marks ? "zh" : undefined} aria-hidden="true">
                {marks ? marks[index] : index + 1}
              </b>
              <div>
                <h3>{item.title}</h3>
                <p>{glue(item.body)}</p>
              </div>
            </li>
          );
        })}
      </ol>
    </section>
  );
}

function Device({ laptop, phone, tablet, scene }: Shot) {
  if (scene) return <Scene name={scene} sizes="(max-width: 760px) 100vw, 860px" />;
  if (tablet) return <Tablet sizes="(max-width: 760px) 70vw, 480px" />;
  return (
    <>
      {laptop ? <Laptop screen={laptop} sizes="(max-width: 760px) 90vw, 620px" /> : null}
      {phone ? <Phone screen={phone} sizes="(max-width: 760px) 60vw, 300px" /> : null}
    </>
  );
}

/** Короткая статья на цветной полосе без краёв: слева листок прописей со словом, справа текст. */
export function Essay({
  title,
  sign,
  tone,
  children,
}: {
  title: ReactNode;
  /** Иероглиф, чтение и перевод. */
  sign: readonly [hanzi: string, pinyin: string, ru: string];
  tone: ToneName;
  children: ReactNode;
}) {
  return (
    <section className={s.essay} style={toneStyle(tone)}>
      <div className={s.essayPic}>
        <b lang="zh">{sign[0]}</b>
        <span>
          <strong>{sign[1]}</strong>
          {sign[2]}
        </span>
      </div>
      <div className={s.essayText}>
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
