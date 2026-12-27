import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { glue } from "./glue";
import type { IconName } from "./icons";
import { Icon } from "./Studio";
import { toneStyle, type ToneName } from "./tones";
import s from "./flow.module.css";

type Step = { title: ReactNode; body: ReactNode; key?: string };

/** Снимок или плита слева, шаги с крупными цифрами справа. */
export function SideSteps({
  items,
  tone,
  children,
}: {
  items: readonly Step[];
  tone: ToneName;
  /** Левая колонка: заголовок и картинка. */
  children: ReactNode;
}) {
  return (
    <section className={s.side} style={toneStyle(tone)}>
      <div>{children}</div>
      <ol>
        {items.map((item, index) => (
          <li key={item.key ?? index}>
            <b aria-hidden="true">{index + 1}</b>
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

/** Чёрный блок: шаги в ряд, над каждым значок или отрезок общей линии. */
export function NightSteps({
  title,
  lead,
  items,
  tone,
  icons,
}: {
  title: ReactNode;
  lead?: string;
  items: readonly Step[];
  tone: ToneName;
  /** Без значков шаги связаны линией. */
  icons?: readonly IconName[];
}) {
  return (
    <section className={`cs-block ${s.night}`} style={toneStyle(tone)}>
      <div>
        <h2>{title}</h2>
        {lead ? <p className="cs-lead">{glue(lead)}</p> : null}
      </div>
      <ol data-line={icons ? undefined : true}>
        {items.map((item, index) => (
          <li key={item.key ?? index}>
            {icons ? <Icon name={icons[index]} /> : null}
            <h3>{item.title}</h3>
            <p>{glue(item.body)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Цветная плита: слева список шагов, справа устройство во всю высоту. */
export function PlateSteps({
  title,
  lead,
  items,
  tone,
  plain,
  device = "phone",
  children,
}: {
  title: ReactNode;
  lead?: ReactNode;
  items: readonly Step[];
  tone: ToneName;
  /** phone — корпус по центру, hand — рука из правого угла, neon — снимок на всю правую половину. */
  device?: "phone" | "hand" | "neon";
  /** Перечень, а не шаги: без цифр. */
  plain?: boolean;
  /** Телефон или другой прибор: стоит на нижнем крае плиты. */
  children: ReactNode;
}) {
  return (
    <section
      className={device === "neon" ? `cs-block ${s.plate}` : `cs-block cs-on ${s.plate}`}
      data-device={device}
      style={toneStyle(tone)}
    >
      <div>
        <h2>{title}</h2>
        {lead ? <p className="cs-lead">{glue(lead)}</p> : null}
        <ol className={plain ? "cs-list" : "cs-list cs-steps"}>
          {items.map((item, index) => (
            <li key={item.key ?? index}>
              <h3>{item.title}</h3>
              <p>{glue(item.body)}</p>
            </li>
          ))}
        </ol>
      </div>
      <div className={s.device}>{children}</div>
    </section>
  );
}

/** Ступени программы полосами: каждая следующая шире и темнее. */
export function Ladder({
  id,
  title,
  lead,
  items,
}: {
  id?: string;
  title: ReactNode;
  lead?: string;
  items: readonly Step[];
}) {
  return (
    <section id={id}>
      <div className="cs-head">
        <h2>{title}</h2>
        {lead ? <p>{glue(lead)}</p> : null}
      </div>
      <ol className={s.ladder} style={{ "--count": items.length } as CSSProperties}>
        {items.map((item, index) => (
          <li key={item.key ?? index} className="cs-on" style={{ "--n": index } as CSSProperties}>
            <h3>{item.title}</h3>
            <p>{glue(item.body)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

/** Крупные ступени: каждая карточка выше прошлой, на каждой один иероглиф. */
export function HanziStairs({
  title,
  items,
}: {
  title: string;
  items: readonly (Step & { hanzi: string })[];
}) {
  return (
    <section className={s.stairs}>
      <h2>{title}</h2>
      <ol style={{ "--count": items.length } as CSSProperties}>
        {items.map((item, index) => (
          <li key={item.hanzi} className="cs-on" style={{ "--n": index } as CSSProperties}>
            <h3>{item.title}</h3>
            <b lang="zh" aria-hidden="true">
              {item.hanzi}
            </b>
            <p>{glue(item.body)}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

type Plate = {
  title: string;
  /** Крупная надпись; то, что внутри <i>, крупнее остального. */
  big: ReactNode;
  body: string;
  link?: { href: string; title: string };
  colors: readonly [background: string, big: string, text: string];
};

/** Две плиты с очень крупной цифрой: форматы, соседние уровни. */
export function BigPair({
  as: Heading = "h3",
  items,
}: {
  as?: "h2" | "h3";
  items: readonly [Plate, Plate];
}) {
  return (
    <div className={s.pair}>
      {items.map(({ title, big, body, link, colors: [background, accent, color] }) => (
        <div key={title} className="cs-block" style={{ background, color, "--big": accent } as CSSProperties}>
          <Heading>{title}</Heading>
          <b aria-hidden="true">{big}</b>
          <p>{glue(body)}</p>
          {link ? (
            <Link href={link.href} className="cs-link">
              {link.title}
            </Link>
          ) : null}
        </div>
      ))}
    </div>
  );
}
