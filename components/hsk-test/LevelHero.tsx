import { levelArtwork } from "@/lib/hsk-test/artwork";
import Image from "next/image";
import Link from "next/link";
import type { HskTestLevelMeta } from "@/lib/hsk-test/levels";

const HERO_ART_SIZES = "(max-width: 859px) 74vw, (max-width: 1440px) 42vw, 600px";

export default function LevelHero({ meta }: { meta: HskTestLevelMeta }) {
  const art = levelArtwork[meta.level];
  return (
    <div className="hsk-test-level-hero" data-level={meta.level}>
      <div className="hsk-test-level-hero-body">
        <span className="hsk-test-level-hero-eyebrow">
          Уровень HSK&nbsp;{meta.level} · CEFR&nbsp;{meta.cefr}
        </span>
        <h1 className="hsk-test-level-hero-title">
          Тест HSK&nbsp;{meta.level} онлайн — проверьте свой уровень китайского за 10 минут
        </h1>
        <p className="hsk-test-level-hero-sub">{meta.blurb}</p>
        <div className="hsk-test-level-hero-chips">
          <span className="hsk-test-level-hero-chip">{meta.vocabSize}</span>
          <span className="hsk-test-level-hero-chip">{meta.hanziCount}</span>
          <span className="hsk-test-level-hero-chip">{meta.hours}</span>
        </div>
        <div className="hsk-test-level-hero-cta">
          <Link href="#start" className="hsk-test-level-hero-btn" data-floating-cta-suppress="true">
            Пройти тест бесплатно
          </Link>
          <Link href={`/hsk/hsk-${meta.level}`} className="hsk-test-level-hero-btn-ghost">
            Подробнее о HSK&nbsp;{meta.level}
          </Link>
        </div>
      </div>

      <div className="hsk-test-level-hero-art">
        <Image
          src={art.src}
          alt={art.alt}
          width={art.w}
          height={art.h}
          sizes={HERO_ART_SIZES}
          className={`hsk-test-level-hero-img${art.darkSrc ? " hsk-test-level-hero-img--light" : ""}`}
          priority
          draggable={false}
        />
        {art.darkSrc && (
          <Image
            src={art.darkSrc}
            alt={art.alt}
            width={art.w}
            height={art.h}
            sizes={HERO_ART_SIZES}
            className="hsk-test-level-hero-img hsk-test-level-hero-img--dark"
            // Dark-theme variant: shown only under [data-theme="dark"]. `lazy`
            // keeps it OUT of the <head> preload (a bare next/image `eager`
            // still emits one), so the light-theme majority don't fetch a
            // display:none image that would compete with the real LCP hero.
            // It's not in a container-query context (unlike the level cards), so
            // lazy is safe here, and dark-theme users get it immediately since
            // the hero sits in the initial viewport.
            loading="lazy"
            draggable={false}
          />
        )}
      </div>
    </div>
  );
}
