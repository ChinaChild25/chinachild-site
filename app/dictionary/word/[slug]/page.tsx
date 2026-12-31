import { wordPlate } from "@/lib/word-plate";
import type { Metadata } from "next";
import type { CSSProperties } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import AudioButton from "@/components/content/AudioButton";
import StrokeOrderPreview from "@/components/content/StrokeOrderPreview";
import "@/components/studio/studio.css";
import w from "@/components/studio/word.module.css";
import {
  getPublicRelatedWords,
  getPublicWordBySlug,
  getPublicWordSlugs,
} from "@/lib/content/dictionary";
import { getPublicGrammarRelatedForTerm } from "@/lib/content/grammar";
import {
  formatExampleCountRu,
  formatHskBadge,
  hskVersionSlug,
} from "@/lib/content/labels";
import { platformLinks } from "@/lib/content/platform-links";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-config";
import {
  capitalize,
  mainMeaning,
  wordSearchDescription,
  wordSearchTitle,
} from "@/lib/content/word-search-text";
import { createBreadcrumbNode } from "@/lib/schema";

// Fully static (no runtime ISR writes): every public word is rendered during the
// deployment build and refreshed only by the next deploy. Search engines can
// crawl the complete sitemap without lazily creating hundreds of cache entries.
export const revalidate = false;
export const dynamicParams = false;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const slugs = await getPublicWordSlugs();
  return slugs.map((slug) => ({ slug }));
}

type Props = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const word = await getPublicWordBySlug(slug);
  if (!word) {
    return {
      ...buildMetadata({
        title: "Слово не найдено | Словарь ChinaChild",
        description: "Запрошенное слово отсутствует в словаре.",
        path: "/dictionary",
      }),
      robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
      alternates: { canonical: absoluteUrl("/dictionary") },
    };
  }
  const searchSource = { ...word, exampleCount: word.examples.length };
  const meaning = mainMeaning(word.baseTranslationRu);
  return buildMetadata({
    title: wordSearchTitle(searchSource),
    description: wordSearchDescription(searchSource),
    path: `/dictionary/word/${word.slug}`,
    keywords: [
      word.simplified,
      word.primaryPinyin ?? "",
      meaning ? `${meaning} на китайском` : "",
      meaning ? `${meaning} по-китайски` : "",
      "китайский словарь",
      "перевод",
    ].filter(Boolean),
  });
}

export default async function WordDetailPage({ params }: Props) {
  const { slug } = await params;
  const word = await getPublicWordBySlug(slug);
  if (!word) notFound();

  const relatedGrammar = await getPublicGrammarRelatedForTerm({
    slug: word.slug,
    simplified: word.simplified,
    defaultDisplay: word.defaultDisplay,
  });

  const relatedWords = await getPublicRelatedWords(word);

  const url = absoluteUrl(`/dictionary/word/${word.slug}`);
  const firstHsk = word.hskBadges[0];
  const translated = mainMeaning(word.baseTranslationRu);
  const alternateNames = [word.traditional, word.primaryPinyin].filter(Boolean);

  const [plate, tone, action] = wordPlate(word.simplified);

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTerm",
        "@id": `${url}#term`,
        name: word.simplified,
        alternateName: alternateNames.length > 0 ? alternateNames : undefined,
        description: word.primarySense ?? word.baseTranslationRu ?? undefined,
        url,
        inLanguage: ["zh", "ru-RU"],
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          name: "Китайский словарь ChinaChild",
          url: absoluteUrl("/dictionary"),
        },
      },
      {
        ...createBreadcrumbNode([
          { name: "Главная", path: "/" },
          { name: "Словарь", path: "/dictionary" },
          { name: word.simplified, path: `/dictionary/word/${word.slug}` },
        ]),
        "@id": `${url}#breadcrumb`,
      },
    ],
  };

  return (
    <main className="dictionary-kai">
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Словарь", path: "/dictionary" },
          { name: word.simplified, path: `/dictionary/word/${word.slug}` },
        ]}
      />
      <JsonLd data={graph} id={`word-${word.slug}-graph`} />

      <article
        className="cs cs-under"
        style={{ "--plate": plate, "--tone": tone, "--signs": [...word.simplified].length } as CSSProperties}
      >
        <section className={w.cols}>
          <header
            className={`cs-block cs-on ${w.word}`}
            style={{ background: plate, "--plate-action": action } as CSSProperties}
          >
            {word.hskBadges.length > 0 || word.frequencyRank ? (
              <div className={`cs-chips ${w.badges}`}>
                {word.hskBadges.map((badge) => {
                  const label = formatHskBadge(badge.version, badge.level);
                  if (!label) return null;
                  return (
                    <Link
                      key={`${badge.version}-${badge.level}`}
                      href={`/dictionary/hsk/${hskVersionSlug(badge.version)}/${badge.level}`}
                    >
                      {label}
                    </Link>
                  );
                })}
                {word.frequencyRank ? <span>Частотность #{word.frequencyRank}</span> : null}
              </div>
            ) : null}
            <StrokeOrderPreview
              key={word.slug}
              word={word.simplified}
              characters={word.characters.map(({ hanzi, strokes, medians }) => ({
                hanzi,
                strokes,
                medians,
              }))}
            >
              {word.primaryPinyin ? <b>{word.primaryPinyin}</b> : null}
              <AudioButton
                src={word.audioUrl}
                lazyRequest={{ ownerType: "term", ownerId: word.id }}
                ariaLabel="Прослушать слово"
              />
            </StrokeOrderPreview>
            <div className={w.details}>
              {word.baseTranslationRu ? <p>{word.baseTranslationRu}</p> : null}
              {word.traditional && word.traditional !== word.simplified ? (
                <p>Традиционное написание: {word.traditional}</p>
              ) : null}
            </div>
          </header>

          <div>
            {word.senses.length > 0 ? (
              <div>
                <h2>Значения</h2>
                {translated ? (
                  <p className={w.lead}>
                    «{capitalize(translated)}» на китайском — {word.simplified}
                    {word.primaryPinyin ? ` (${word.primaryPinyin})` : ""}.
                  </p>
                ) : null}
                <ol className={w.senses}>
                  {word.senses.map((sense, index) => (
                    <li key={index}>{sense.definition}</li>
                  ))}
                </ol>
              </div>
            ) : word.baseTranslationRu ? (
              <div>
                <h2>Значение</h2>
                <p className={w.lead}>{word.baseTranslationRu}</p>
              </div>
            ) : null}
            {word.pronunciations.length > 1 ? (
              <div className={w.alternates}>
                <h2>Произношение</h2>
                <ul className={w.readings}>
                  {word.pronunciations.map((pron, index) => (
                    <li key={index}>
                      {pron.pinyinDisplay}
                      {pron.isPrimary ? ", основное" : null}
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </section>

        {word.examples.length > 0 || word.characters.length > 0 ? (
          <section className={w.cols}>
            {word.examples.length > 0 ? (
              <div>
                <h2>Примеры — {formatExampleCountRu(word.examples.length)}</h2>
                <ol className={w.examples}>
                  {word.examples.map((example, index) => (
                    <li key={example.id ?? index}>
                      <b>{example.hanzi}</b>
                      <div className={w.exampleReading}>
                        {example.pinyin ? <span>{example.pinyin}</span> : null}
                        <AudioButton
                          src={example.audioUrl}
                          lazyRequest={
                            example.id ? { ownerType: "example", ownerId: example.id } : undefined
                          }
                          ariaLabel="Прослушать пример"
                        />
                      </div>
                      {example.translationRu ? <p>{example.translationRu}</p> : null}
                    </li>
                  ))}
                </ol>
              </div>
            ) : null}
            {word.characters.length > 0 ? (
              <div>
                <h2>Иероглифы в слове</h2>
                <ul className={w.signs}>
                  {word.characters.map((char) => (
                    <li key={char.hanzi}>{char.hanzi}</li>
                  ))}
                </ul>
                {relatedWords.length > 0 ? (
                  <>
                    <h3>Слова с {word.characters.length > 1 ? "этими иероглифами" : "этим иероглифом"}</h3>
                    <ul className={w.related}>
                      {relatedWords.map((related) => (
                        <li key={related.slug}>
                          <Link
                            href={`/dictionary/word/${related.slug}`}
                            prefetch={false}
                            className={w.tile}
                          >
                            <b>{related.simplified}</b>
                            {related.pinyin ? <span>{related.pinyin}</span> : null}
                            {related.translation ? <p>{related.translation}</p> : null}
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </>
                ) : null}
              </div>
            ) : null}
          </section>
        ) : null}

        {relatedGrammar.length > 0 ? (
          <section>
            <h2 className={w.rulesHeading}>Связанные правила</h2>
            <ul className={w.rules}>
              {relatedGrammar.map((article) => (
                <li key={article.id}>
                  <Link href={`/grammar/${article.slug}`} className={w.tile}>
                    <b>{article.title}</b>
                    {article.summary ? <p>{article.summary}</p> : null}
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ) : null}

        <section className={`cs-block ${w.practice}`}>
          <div>
            <h2>Учите это слово в платформе</h2>
            <p>
              Сохраняйте слова в карточки, повторяйте их по SRS, тренируйте письмо и следите за личным прогрессом.
            </p>
            <p>
              Хотите не только переводить, но и говорить? Начните с плана{" "}
              <Link href="/learn/beginners" prefetch={false} className="cs-link">
                китайский язык с нуля
              </Link>
              , посмотрите{" "}
              <Link href="/courses" prefetch={false} className="cs-link">
                курсы китайского языка
              </Link>{" "}
              с преподавателем или проверьте себя в{" "}
              <Link href="/chinese/hsk-test" prefetch={false} className="cs-link">
                бесплатном тесте HSK
              </Link>
              .
            </p>
            <div className={w.actions}>
              <a
                href={platformLinks.vocabularyWord(word.slug)}
                target="_blank"
                rel="noreferrer"
                className="cs-btn cs-btn-w"
              >
                Добавить в карточки на платформе
              </a>
              <a
                href={platformLinks.vocabularyTrain()}
                target="_blank"
                rel="noreferrer"
                className="cs-btn cs-btn-g"
              >
                Тренировать написание
              </a>
              {firstHsk ? (
                <Link
                  href={`/dictionary/hsk/${hskVersionSlug(firstHsk.version)}/${firstHsk.level}`}
                  className="cs-btn cs-btn-g"
                >
                  Назад к уровню
                </Link>
              ) : null}
            </div>
          </div>
          <div className={w.hanzi} aria-hidden="true">
            <span>{word.simplified}</span>
          </div>
        </section>
      </article>
    </main>
  );
}
