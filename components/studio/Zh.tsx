import type { ReactNode } from "react";

const RUN = /([\u4e00-\u9fff][\u4e00-\u9fff，。？！、…]*)/;

/** Китайские слова внутри русского текста получают свой шрифт. */
export function Zh({ children }: { children: string }): ReactNode {
  return children.split(RUN).map((bit, i) => (i % 2 ? <i key={i} lang="zh">{bit}</i> : bit));
}
