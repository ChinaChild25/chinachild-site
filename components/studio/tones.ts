import type { CSSProperties } from "react";

// Пары цветов школы. Внутри блока живёт одна пара, у соседних блоков они разные.
const TONES = {
  violet: { strong: "#5b45ea", on: "#ffffff", pale: "#cdbeff", soft: "#efeaff" },
  orange: { strong: "#ff6338", on: "#1f1f1f", pale: "#ffb9ae", soft: "#ffe9e3" },
  lime: { strong: "#2b3d28", on: "#ffffff", pale: "#d3f56b", soft: "#eef4d9" },
  blue: { strong: "#1f5bff", on: "#ffffff", pale: "#cfe3ff", soft: "#e3eeff" },
} as const;

export type ToneName = keyof typeof TONES;

export function toneStyle(name: ToneName): CSSProperties {
  const tone = TONES[name];
  return {
    "--t-strong": tone.strong,
    "--t-on": tone.on,
    "--t-pale": tone.pale,
    "--t-soft": tone.soft,
  } as CSSProperties;
}
