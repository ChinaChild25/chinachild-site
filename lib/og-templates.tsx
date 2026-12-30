import sharp from "sharp";
import { ChinaChildWordmark } from "@/components/brand/ChinaChildWordmark";
import { ImageResponse } from "next/og";
import { readFileSync } from "node:fs";
import path from "node:path";
import type { ReactElement } from "react";

/* eslint-disable @next/next/no-img-element */

export const OG_SIZE = { width: 1200, height: 630 } as const;
export const OG_FONT_FAMILY = "Inter";
const OG_INK = "#1b1b1b";

let ogFonts: NonNullable<ConstructorParameters<typeof ImageResponse>[1]>["fonts"] | null = null;
let logoDataUrl: string | null = null;

function getLogoDataUrl() {
  logoDataUrl ??=
    "data:image/svg+xml;utf8," +
    encodeURIComponent(
      readFileSync(path.join(process.cwd(), "public", "brand", "chinachild-mark.svg"), "utf8"),
    );

  return logoDataUrl;
}

function getOgFonts() {
  ogFonts ??= [
    {
      name: OG_FONT_FAMILY,
      data: readFileSync(path.join(process.cwd(), "public", "fonts", "inter-regular.ttf")),
      weight: 400,
      style: "normal",
    },
    {
      name: OG_FONT_FAMILY,
      data: readFileSync(path.join(process.cwd(), "public", "fonts", "inter-semibold.ttf")),
      weight: 600,
      style: "normal",
    },
    {
      name: OG_FONT_FAMILY,
      data: readFileSync(path.join(process.cwd(), "public", "fonts", "inter-bold.ttf")),
      weight: 700,
      style: "normal",
    },
  ];

  return ogFonts;
}

export function getOgImageOptions(size: { width: number; height: number } = OG_SIZE) {
  return {
    ...size,
    fonts: getOgFonts(),
  };
}

export function Logo({ size = 56 }: { size?: number }): ReactElement {
  return (
    <div style={{ display: "flex", alignItems: "center", gap: size * 0.3 }}>
      <img src={getLogoDataUrl()} alt="" width={size} height={size} />
      <ChinaChildWordmark height={Math.round(size * 13 / 32)} />
    </div>
  );
}

type HeroCard = {
  title: string;
  section: string;
  artwork: string | Buffer;
  background: string;
  color?: string;
  alignBottom?: boolean;
  pinyin?: string;
  meaning?: string;
};

let kai: Buffer | undefined;

// Only trusted, local artwork selected by the page. Satori needs PNG or JPEG.
export async function renderHeroOg({
  title, section, artwork, background, color = OG_INK, pinyin, meaning, alignBottom,
}: HeroCard) {
  const { data, info } = await sharp(typeof artwork === "string" ? path.join(process.cwd(), "public", artwork) : artwork)
    .resize(580, 510, { fit: "inside" }).png().toBuffer({ resolveWithObject: true });
  const { fonts = [] } = getOgImageOptions();
  const hanzi = /[\p{Script=Han}〇]/u.test(title);
  const word = Boolean(pinyin || meaning);
  // Keep the Chinese spelling of a glossary term on its own line.
  const lines = title.split(/ (?=\([^()]*\p{Script=Han}[^()]*\)$)/u);
  const length = Array.from(title).length;
  const longest = Math.max(...title.split(/\s+/).map(w => w.length));
  const fontSize = word
    ? Math.min(124, Math.floor(535 / length))
    : Math.min(70, Math.floor(420 / Math.sqrt(length)), Math.floor(845 / longest));
  return new ImageResponse(
    <div style={{
      width: "100%", height: "100%", display: "flex", background, color,
      fontFamily: OG_FONT_FAMILY, fontWeight: 600, alignItems: "center",
    }}>
      <div style={{ position: "absolute", left: 56, top: 46, display: "flex" }}><Logo size={50} /></div>
      <div style={{ display: "flex", flexDirection: "column", width: 546, marginLeft: 56, marginTop: 16 }}>
        {lines.map((line, index) => (
          <div key={index} style={{
            fontSize: index ? Math.min(50, fontSize) : fontSize,
            letterSpacing: word ? "0" : "-0.04em",
            lineHeight: 1.08,
          }}>{line}</div>
        ))}
        {pinyin && <div style={{ fontSize: 36, marginTop: 12, fontWeight: 400 }}>{pinyin}</div>}
        {meaning && <div style={{ fontSize: 32, marginTop: 16 }}>{meaning}</div>}
      </div>
      <img src={`data:image/png;base64,${data.toString("base64")}`} width={info.width} height={info.height}
        alt="" style={{
          position: "absolute",
          ...(alignBottom
            ? { bottom: 0, right: 0 }
            : { left: 894 - info.width / 2, top: 315 - info.height / 2, borderRadius: info.channels === 4 ? 0 : 28 }),
        }} />
      <div style={{ position: "absolute", bottom: 46, left: 56, fontWeight: 400, fontSize: 26 }}>{section}</div>
    </div>,
    {
      ...OG_SIZE,
      fonts: hanzi ? [...fonts, {
        name: "WenKai", data: kai ??= readFileSync(path.join(process.cwd(), "lib/fonts/dictionary-kai.ttf")), weight: 600,
      }] : fonts,
    },
  );
}

// A neutral folder with no exam, licence or course labels.
export function renderDocumentOg(input: Pick<HeroCard, "title" | "background">) {
  return renderHeroOg({
    ...input,
    section: "Документы",
    artwork: "/home-redesign/korporativnyy-kitajskiy-papka-dokumenty.webp",
  });
}
