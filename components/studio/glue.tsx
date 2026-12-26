import { Fragment, type ReactNode } from "react";

const RANGE = /(\d+–\d+)/;

/**
 * Держит вместе то, что нельзя рвать на две строки: тире с предыдущим словом,
 * «19 500 ₽» и промежутки вроде «1–2». Сами слова и цифры не меняются.
 */
export function glue(text: ReactNode): ReactNode {
  if (typeof text !== "string") return text;
  const joined = text
    .replace(/ (?=—)/g, "\u00a0")
    .replace(/(\d) (?=\d{3}(?!\d))/g, "$1\u00a0")
    .replace(/(\d) (?=₽)/g, "$1\u00a0");
  if (!RANGE.test(joined)) return joined;
  return joined.split(RANGE).map((part, index) =>
    index % 2 ? (
      <span key={index} className="cs-nowrap">
        {part}
      </span>
    ) : (
      <Fragment key={index}>{part}</Fragment>
    ),
  );
}
