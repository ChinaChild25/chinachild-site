import type { CSSProperties, ReactNode } from "react";
import Link from "next/link";
import { glue } from "./glue";
import s from "./tiles.module.css";

/* У каждого курса свой цвет и своя картинка прямо на нём: чему здесь учат. */
const LOOKS: Record<string, { bg: string; fg: string; mark: string; sheet: ReactNode }> = {
  kids: {
    bg: "#d3f56b",
    fg: "#1f1f1f",
    mark: "#2b3d28",
    sheet: (
      <>
        <b lang="zh" className={s.word}>
          玩
        </b>
        <span>
          wán
          <br />
          играть
        </span>
      </>
    ),
  },
  adults: {
    bg: "#ffb9ae",
    fg: "#1f1f1f",
    mark: "#ffe9e3",
    sheet: (
      <p>
        <b lang="zh">去北京的火车票</b>
        qù Běijīng de huǒchēpiào
        <br />
        билет на поезд в Пекин
      </p>
    ),
  },
  hsk: {
    bg: "#cfe3ff",
    fg: "#1f1f1f",
    mark: "#1f5bff",
    sheet: [1, 2, 3, 4, 5, 6].map((level) => (
      <i key={level} style={{ "--level": level } as CSSProperties}>
        {level}
      </i>
    )),
  },
  business: {
    bg: "#2b3d28",
    fg: "#ffffff",
    mark: "#d3f56b",
    sheet: (
      <>
        <b lang="zh">价格是多少？</b>
        <b lang="zh">能打折吗？</b>
      </>
    ),
  },
};

export type CourseTile = {
  look: "kids" | "adults" | "hsk" | "business";
  title: string;
  body: string;
  href?: string;
};

/** Мозаика курсов: сверху текст, снизу картинка одной высоты у всех плиток. */
export default function CourseTiles({ items }: { items: readonly CourseTile[] }) {
  return (
    <ul className={s.tiles} data-count={items.length}>
      {items.map(({ look, title, body, href }) => {
        const { bg, fg, mark, sheet } = LOOKS[look];
        return (
          <li
            key={look}
            className="cs-tile"
            data-look={look}
            style={{ "--bg": bg, "--fg": fg, "--mark": mark } as CSSProperties}
          >
            <div>
              <h3>
                {href ? (
                  <Link href={href} className="cs-go">
                    {title}
                  </Link>
                ) : (
                  title
                )}
              </h3>
              <p>{glue(body)}</p>
            </div>
            <div className={s.sheet} aria-hidden="true">
              {sheet}
            </div>
          </li>
        );
      })}
    </ul>
  );
}
