import type { HskTestLevel } from "./types";

export type TestArtName =
  | "result-photo" | "result-shapes" | "rings"
  | "shape-pro" | "shape-spinner" | "shape-folder" | "shape-toggle";

type LevelArtwork = {
  src: string;
  darkSrc?: string;
  alt: string;
  w: number;
  h: number;
};

// The grid, level page and social preview use the same camera framing.
// In the original HSK 4 URLs "dark" describes the metal on the light card.
export const levelArtwork: Record<HskTestLevel, LevelArtwork> = {
  1: { src: "/hsk-test/hsk-1.webp", w: 720, h: 720, alt: "Надпись HSK 1 под прозрачной плёнкой" },
  2: { src: "/hsk-test/hsk-2.webp", w: 760, h: 760, alt: "Электронное табло с надписью HSK 2" },
  3: { src: "/hsk-test/hsk-3.webp", w: 900, h: 900, alt: "Рельефная надпись HSK 3 на оранжевой силиконовой рамке" },
  4: {
    src: "/hsk-test/hsk-4-dark.webp", darkSrc: "/hsk-test/hsk-4.webp",
    w: 720, h: 720, alt: "Надпись HSK 4 в восьмигранной серебристой рамке",
  },
};
