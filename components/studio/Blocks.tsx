import type { CSSProperties, ReactNode } from "react";
import {
  INDIVIDUAL_MODULE_CONTINUATION_COPY,
  INDIVIDUAL_MODULE_TERMS,
  type IndividualCourseModule,
} from "@/lib/course-modules";
import { glue } from "./glue";
import { Icon } from "./Studio";
import type { IconName } from "./icons";
import { toneStyle, type ToneName } from "./tones";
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

/** Короткая статья на цветной полосе без краёв: слева листок прописей со словом, справа текст. */
export function Essay({
  title,
  sign,
  tone,
  night,
  children,
}: {
  title: ReactNode;
  /** Иероглиф, чтение и перевод. */
  sign: readonly [hanzi: string, pinyin: string, ru: string];
  tone: ToneName;
  /** Свой цвет полосы в тёмной теме. */
  night?: string;
  children: ReactNode;
}) {
  return (
    <section className={s.essay} style={{ ...toneStyle(tone), ...(night ? { "--night": night } : null) } as CSSProperties}>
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
