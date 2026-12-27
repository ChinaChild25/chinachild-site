import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { SignedArticles } from "@/components/studio/Blog";
import { glue } from "@/components/studio/glue";
import "@/components/studio/studio.css";
import s from "@/components/studio/search.module.css";
import { getAllPosts } from "@/lib/blog";
import { getAllGlossaryTerms } from "@/lib/glossary";
import { buildMetadata } from "@/lib/metadata";

type SearchPageProps = {
  searchParams: Promise<{ q?: string | string[] }>;
};

/** A repeated `q` in the address comes as a list: the first one counts. */
function readQuery(q: string | string[] | undefined): string {
  return (Array.isArray(q) ? q[0] : q) ?? "";
}

export async function generateMetadata({
  searchParams,
}: SearchPageProps): Promise<Metadata> {
  const query = readQuery((await searchParams).q).trim();

  return buildMetadata({
    title: query
      ? `Поиск: «${query}» | ChinaChild`
      : "Поиск по сайту | ChinaChild",
    description: query
      ? `Результаты поиска по запросу «${query}» в блоге и глоссарии ChinaChild.`
      : "Поиск по статьям блога и терминам глоссария ChinaChild.",
    path: query ? `/search?q=${encodeURIComponent(query)}` : "/search",
  });
}

function normalize(s: string): string {
  return s.toLowerCase().trim();
}

export default async function SearchPage({ searchParams }: SearchPageProps) {
  const q = readQuery((await searchParams).q);
  const query = normalize(q);
  const hasQuery = query.length > 0;

  const [posts, terms] = await Promise.all([getAllPosts(), getAllGlossaryTerms()]);

  const matchedPosts = hasQuery
    ? posts.filter((p) => {
        const haystack = normalize(
          `${p.title} ${p.excerpt} ${p.description ?? ""} ${(p.keywords ?? []).join(" ")}`,
        );
        return haystack.includes(query);
      })
    : [];

  const matchedTerms = hasQuery
    ? terms.filter((t) => {
        const haystack = normalize(`${t.term} ${t.shortDefinition} ${t.body}`);
        return haystack.includes(query);
      })
    : [];

  const total = matchedPosts.length + matchedTerms.length;

  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Поиск", path: "/search" },
        ]}
      />

      <div className="cs">
        <section className={`cs-block cs-on ${s.head}`}>
          <div>
            <h1>{hasQuery ? `Результаты по запросу «${q.trim()}»` : "Поиск по сайту"}</h1>
            <p>
              {hasQuery
                ? `Найдено ${total} ${total === 1 ? "результат" : total >= 2 && total <= 4 ? "результата" : "результатов"} в блоге и глоссарии.`
                : "Поиск идёт по статьям блога и терминам глоссария."}
            </p>
            <form action="/search" method="get" role="search">
              <label htmlFor="search-q" className="cs-vh">
                Поиск
              </label>
              <input
                id="search-q"
                name="q"
                type="search"
                defaultValue={q}
                placeholder="HSK, пиньинь, китайский с нуля…"
                autoComplete="off"
              />
              <button type="submit" className="cs-btn">
                Найти
              </button>
            </form>
          </div>
          <b lang="zh" aria-hidden="true">
            找
          </b>
        </section>

        {hasQuery && total === 0 ? (
          <section>
            <h2>Ничего не нашли</h2>
            <p className="cs-lead">
              Попробуйте другой запрос или загляните в{" "}
              <Link href="/blog" className="cs-link">
                блог
              </Link>{" "}
              и{" "}
              <Link href="/glossary" className="cs-link">
                глоссарий
              </Link>
              .
            </p>
          </section>
        ) : null}

        {matchedPosts.length > 0 ? (
          <section>
            <div className="cs-head">
              <h2>Статьи блога: {matchedPosts.length}</h2>
            </div>
            <SignedArticles posts={matchedPosts} as="h3" />
          </section>
        ) : null}

        {matchedTerms.length > 0 ? (
          <section>
            <div className="cs-head">
              <h2>Термины глоссария: {matchedTerms.length}</h2>
            </div>
            <ul className={s.terms}>
              {matchedTerms.map((term) => (
                <li key={term.slug} className="cs-row">
                  <h3>
                    <Link href={`/glossary/${term.slug}`} className="cs-go">
                      {term.term}
                    </Link>
                  </h3>
                  <p>{glue(term.shortDefinition)}</p>
                </li>
              ))}
            </ul>
          </section>
        ) : null}
      </div>
    </main>
  );
}
