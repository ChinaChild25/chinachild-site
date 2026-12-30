import type { CSSProperties } from "react";

/**
 * Цвета справочника. f и h: фон плитки и знак на ней; soft: светлые клетки внутри страницы;
 * own и on: обведённая клетка и знак на ней.
 */
type Tint = { f: string; h: string; soft: string; own: string; on: string };
const ORANGE: Tint = { f: "#ff6338", h: "#fff", soft: "#ffd0b5", own: "#ff6338", on: "#fff" };
const VIOLET: Tint = { f: "#5b45ea", h: "#fff", soft: "#cdbeff", own: "#5b45ea", on: "#fff" };
const PINK: Tint = { f: "#ffb9ae", h: "#1f1f1f", soft: "#ffb9ae", own: "#1f1f1f", on: "#ffb9ae" };
const BLUE: Tint = { f: "#1f5bff", h: "#fff", soft: "#cfe3ff", own: "#1f5bff", on: "#fff" };
const LIME: Tint = { f: "#d3f56b", h: "#2b3d28", soft: "#d3f56b", own: "#2b3d28", on: "#d3f56b" };
const LILAC: Tint = { f: "#cdbeff", h: "#1f1f1f", soft: "#cdbeff", own: "#5b45ea", on: "#fff" };
const FOREST: Tint = { f: "#2b3d28", h: "#d3f56b", soft: "#cbdcb9", own: "#2b3d28", on: "#d3f56b" };
const SKY: Tint = { f: "#cfe3ff", h: "#1f5bff", soft: "#cfe3ff", own: "#1f5bff", on: "#fff" };

/** Цветов у школы восемь, тем одиннадцать: последние три берут знакомый фон с другим знаком. */
const ORDER = [
  ORANGE, VIOLET, LIME, BLUE, PINK, FOREST, LILAC, SKY,
  { ...ORANGE, h: "#1f1f1f" }, { ...VIOLET, h: "#d3f56b" }, { ...BLUE, h: "#cfe3ff" },
];

export function tint(index: number): CSSProperties {
  const t = ORDER[index % ORDER.length];
  // На тёмной странице чёрная и тёмно-зелёная клетки пропали бы, поэтому меняются местами со знаком.
  const swap = t.own === "#1f1f1f" || t.own === "#2b3d28";
  return {
    "--f": t.f, "--h": t.h, "--soft": t.soft, "--own": t.own, "--on": t.on,
    "--done": swap ? t.on : t.own, "--done-ink": swap ? t.own : t.on,
  } as CSSProperties;
}
