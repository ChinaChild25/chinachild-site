import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/layout/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import DictionarySearch from "@/components/content/DictionarySearch";
import { groupClass, Jump, WordStrips } from "@/components/studio/ReferenceTiles";
import { tint } from "@/components/studio/tints";
import {
  getPublicHskLevelTerms,
  getPublicHskVersions,
  isIndexableHskDeck,
} from "@/lib/content/dictionary";
import {
  formatWordCountRu,
  hskVersionLabel,
  hskVersionSlug,
  normalizeHskVersionParam,
} from "@/lib/content/labels";
import { groupWords } from "@/lib/content/word-themes";
import { platformLinks } from "@/lib/content/platform-links";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-config";
import { createBreadcrumbNode } from "@/lib/schema";

const scaleTicks = Array.from({ length: 51 }, (_, index) => {
  const height = index % 10 === 0 ? 25 : index % 5 === 0 ? 16 : 9;
  return `M${54 + index * 9} 375v${height}`;
}).join(" ");

export const revalidate = false;
export const dynamicParams = false;

export async function generateStaticParams(): Promise<Array<{ version: string; level: string }>> {
  const versions = await getPublicHskVersions();
  return versions.flatMap((version) =>
    version.decks.map((deck) => ({
      version: hskVersionSlug(version.id),
      level: deck.hskLevel,
    })),
  );
}

type Props = {
  params: Promise<{ version: string; level: string }>;
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function readParam(value: string | string[] | undefined): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value[0] ?? "";
  return "";
}

export async function generateMetadata({ params, searchParams }: Props): Promise<Metadata> {
  const { version: versionParam, level } = await params;
  const sp = await searchParams;
  const query = readParam(sp.q).trim();
  const version = normalizeHskVersionParam(versionParam);
  if (!version) {
    return {
      ...buildMetadata({
        title: "Уровень HSK не найден | ChinaChild",
        description: "Запрошенный уровень HSK не существует.",
        path: "/dictionary/hsk",
      }),
      robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
      alternates: { canonical: absoluteUrl("/dictionary/hsk") },
    };
  }
  const versionLabel = hskVersionLabel(version);
  const heading = version === "3.0" ? `Новый HSK ${level}` : `HSK ${level}`;
  const path = `/dictionary/hsk/${versionParam}/${level}`;
  const versions = await getPublicHskVersions();
  const versionSummary = versions.find((candidate) => candidate.id === version);
  const deck = versionSummary?.decks.find((candidate) => candidate.hskLevel === level);
  if (!deck) {
    const versionPath = `/dictionary/hsk/${versionParam}`;
    return {
      ...buildMetadata({
        title: "Уровень HSK не найден | ChinaChild",
        description: "Запрошенный уровень HSK не существует.",
        path: versionPath,
      }),
      robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
      alternates: { canonical: absoluteUrl(versionPath) },
    };
  }
  if (!isIndexableHskDeck(deck)) {
    return {
      ...buildMetadata({
        title: `${heading} — список слов готовится | ChinaChild`,
        description: `Список слов уровня ${heading} (${versionLabel}) готовится к публикации.`,
        path,
      }),
      robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
    };
  }
  const metadata = buildMetadata({
    title: `Слова ${version === "3.0" ? "нового " : ""}HSK ${level}: список с переводом и пиньинем | ChinaChild`,
    description: `Полный список слов уровня ${heading} (${versionLabel}). Пиньинь, переводы и примеры — бесплатно и без регистрации.`,
    path,
    keywords: [heading.toLowerCase(), `${heading.toLowerCase()} слова`, "китайский словарь", "пиньинь"],
  });
  if (!query) return metadata;
  return {
    ...metadata,
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
    alternates: { canonical: absoluteUrl(path) },
  };
}

export default async function HskLevelPage({ params, searchParams }: Props) {
  const { version: versionParam, level } = await params;
  const sp = await searchParams;
  const version = normalizeHskVersionParam(versionParam);
  if (!version) notFound();
  const query = readParam(sp.q);

  const data = await getPublicHskLevelTerms(version, level, {
    query: query || undefined,
  });
  if (!data) notFound();
  const { deck, terms, totalImported } = data;
  // Поиск даёт короткий список, поэтому он идёт без тем.
  const themes = query.trim()
    ? [{ id: "naydeno", name: "", words: terms }]
    : groupWords(terms, version, level);
  const planned = deck.displayCount ?? 0;
  const heading = version === "3.0" ? `Новый HSK ${level}` : `HSK ${level}`;
  const hasArtwork = (version === "3.0" ? /^[1-6]$/ : /^[1-4]$/).test(level);
  const basePath = `/dictionary/hsk/${versionParam}/${level}`;
  const url = absoluteUrl(basePath);

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#collection`,
        name: heading,
        url,
        inLanguage: "ru-RU",
        description: deck.description ?? undefined,
      },
      {
        ...createBreadcrumbNode([
          { name: "Главная", path: "/" },
          { name: "Словарь", path: "/dictionary" },
          { name: "HSK", path: "/dictionary/hsk" },
          { name: hskVersionLabel(version), path: `/dictionary/hsk/${versionParam}` },
          { name: heading, path: basePath },
        ]),
        "@id": `${url}#breadcrumb`,
      },
    ],
  };

  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Словарь", path: "/dictionary" },
          { name: "HSK", path: "/dictionary/hsk" },
          { name: hskVersionLabel(version), path: `/dictionary/hsk/${versionParam}` },
          { name: heading, path: basePath },
        ]}
      />
      <JsonLd data={graph} id={`hsk-${versionParam}-${level}-graph`} />

      <PageHero
        heroToneClass="card-lime dictionary-level-hero"
        illustrationContent={hasArtwork && (
          <div className="dictionary-level-art">
            <svg viewBox="0 0 1072 504" fill="currentColor" aria-hidden="true">
              <text x="40" y="335" fontSize="219" fontWeight="600" letterSpacing="-13">HSK</text>
              {Array.from({ length: 6 }, (_, index) => (
                <rect
                  key={index}
                  x={54 + index * 77}
                  y="106"
                  width="62"
                  height="22"
                  rx="11"
                  fill={index < Number(level) ? "currentColor" : "none"}
                  stroke="currentColor"
                  strokeWidth="3"
                />
              ))}
              <path d="M54 375H504" stroke="currentColor" strokeWidth="3" />
              <path d={scaleTicks} stroke="currentColor" strokeWidth="2" />
            </svg>
            <Image
              src={`/dictionary/${hskVersionSlug(version)}-${level}.webp`}
              alt={heading}
              width={445}
              height={488}
              priority
              unoptimized
            />
          </div>
        )}
        eyebrow={hskVersionLabel(version)}
        title={`Слова ${version === "3.0" ? "нового " : ""}HSK ${level}`}
        description={
          planned > 0
            ? `Список из ${formatWordCountRu(planned)} уровня ${heading}. Пиньинь, переводы и примеры.`
            : `Список слов уровня ${heading} с пиньинем и переводами.`
        }
        primaryCta={{ label: "Записаться на пробное", modal: true }}
        secondaryCta={{ label: "Все уровни шкалы", href: `/dictionary/hsk/${versionParam}` }}
      />

      <section className="page-shell-wide section-space">
        <header className="mb-6 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 className="text-[1.5rem] font-medium tracking-[-0.01em] text-[#1b1b1b]">
              Слова уровня
            </h2>
            <p className="mt-2 text-sm text-[#6b6b6b]">
              {planned > 0 ? `В плане ${formatWordCountRu(planned)}. ` : ""}
              {totalImported > 0
                ? `Уже загружено: ${totalImported}.`
                : "Импорт production-списка скоро."}
            </p>
          </div>
          <DictionarySearch
            basePath={basePath}
            initialQuery={query}
            placeholder="Ищи слово, pinyin или перевод"
          />
        </header>

        {terms.length === 0 ? (
          <p className="text-sm text-[#9a9a9a]">
            {totalImported === 0
              ? "Слова этого уровня появятся после импорта production-словаря."
              : "По этому запросу ничего не нашли. Попробуйте другой."}
          </p>
        ) : (
          <div className="cs p-0">
            <Jump items={themes} />
            {themes.map((theme, index) => (
              <div key={theme.id} id={theme.id} className={groupClass} style={tint(index)}>
                {theme.name ? <h2>{theme.name}</h2> : null}
                <WordStrips
                  shift={index}
                  words={theme.words.map((word) => ({
                    slug: word.slug,
                    hanzi: word.simplified,
                    pinyin: word.primaryPinyin,
                    ru: word.baseTranslationRu,
                  }))}
                />
              </div>
            ))}
          </div>
        )}
      </section>

      <section className="page-shell-wide section-space">
        <div className="card-block card-block-lg card-ink">
          <h2 className="text-[1.5rem] font-medium tracking-[-0.01em] leading-[1.2] text-white">
            Учите эти слова на платформе
          </h2>
          <p className="mt-3 text-base leading-7 text-white/85">
            Интерактивные карточки SRS, аудио, тренажёр написания иероглифов и прогресс — всё в одном месте.
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <a
              href={platformLinks.vocabularyHskLevel(versionParam, level)}
              target="_blank"
              rel="noreferrer"
              className="btn-pill btn-white"
            >
              Открыть уровень в платформе
            </a>
            <Link
              href="/free-trial"
              className="btn-pill"
              data-floating-cta-suppress="true"
              style={{ background: "rgba(255,255,255,0.15)", color: "#fff" }}
            >
              Записаться на пробный урок
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
