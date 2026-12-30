import { levelArtwork } from "@/lib/hsk-test/artwork";
import Image from "next/image";
import Link from "next/link";
import { hskTestLevels } from "@/lib/hsk-test/levels";

const CARD_ART_SIZES = "(max-width: 640px) 46vw, (max-width: 1024px) 30vw, 260px";

const LEVEL_CARD: Record<number, [string, string]> = {
  1: ["Базовые слова и", "простые фразы"],
  2: ["Повседневные темы,", "диалоги и общение"],
  3: ["Грамматика, чтение и", "аудирование"],
  4: ["Сложные тексты, устная", "речь и анализ"],
};

/** Pixel ↗ glyph — recoloured from blue-arrow.svg to follow the card ink. */
function CornerArrow() {
  const cells = [
    // top bar
    [10, 10], [13.3344, 10], [16.6661, 10], [20, 10], [23.3344, 10],
    // right bar
    [26.6664, 10], [26.6664, 13.3374], [26.6664, 16.6655], [26.6664, 20],
    [26.6664, 23.3374], [26.6664, 26.6655],
    // diagonal
    [23.3344, 13.3296], [20, 16.6655], [16.6664, 19.9937], [13.3344, 23.3296],
    [10, 26.6655],
  ];
  return (
    <svg
      className="hsk-test-level-card-arrow"
      viewBox="0 0 40 40"
      aria-hidden
      focusable="false"
    >
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="3.33327" height="3.33327" fill="currentColor" />
      ))}
    </svg>
  );
}

export default function LevelGrid(
  {
    /** Kept for call-site compatibility; both targets resolve to the level page. */
    linkToLevelPage = true,
    excludeLevel,
  }: {
    linkToLevelPage?: boolean;
    excludeLevel?: number;
  } = {},
) {
  void linkToLevelPage;
  const levels = excludeLevel
    ? hskTestLevels.filter((meta) => meta.level !== excludeLevel)
    : hskTestLevels;

  return (
    <div className="hsk-test-level-grid">
      {levels.map((meta) => {
        const card = LEVEL_CARD[meta.level];
        const art = levelArtwork[meta.level];
        return (
          <Link
            key={meta.slug}
            href={`/chinese/hsk-test/${meta.slug}`}
            className="hsk-test-level-card"
            data-level={meta.level}
          >
            <CornerArrow />
            <h3 className="hsk-test-level-card-title">HSK&nbsp;{meta.level}</h3>
            <p className="hsk-test-level-card-blurb">
              {card[0]}
              <br />
              {card[1]}
            </p>
            <div className="hsk-test-level-card-art" aria-hidden>
              {/* loading="eager" (NOT lazy): on iOS Safari a lazy <img> inside
                  this card's `container-type: inline-size` context can silently
                  never load (the HSK 2 card rendered blank on iPhone). fetchPriority
                  "low" keeps it from competing with the LCP hero, so the PageSpeed
                  win stands. Do not switch back to lazy. next/image only adds an
                  AVIF/WebP srcset on top — these cards render tiny, so the variant
                  is a few KB instead of the full source. */}
              <Image
                src={art.src}
                alt=""
                width={art.w}
                height={art.h}
                sizes={CARD_ART_SIZES}
                className={`hsk-test-level-card-art-img${art.darkSrc ? " hsk-test-level-card-art-img--light" : ""}`}
                loading="eager"
                fetchPriority="low"
                draggable={false}
              />
              {art.darkSrc && (
                <Image
                  src={art.darkSrc}
                  alt=""
                  width={art.w}
                  height={art.h}
                  sizes={CARD_ART_SIZES}
                  className="hsk-test-level-card-art-img hsk-test-level-card-art-img--dark"
                  loading="lazy"
                  draggable={false}
                />
              )}
            </div>
          </Link>
        );
      })}
    </div>
  );
}
