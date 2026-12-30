import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import TermTheses from "@/components/studio/TermTheses";
import { getAllGlossaryTerms, getGlossarySlugs, getGlossaryTermBySlug } from "@/lib/glossary";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-config";
import { createBreadcrumbNode } from "@/lib/schema";

type GlossaryTermPageProps = {
  params: Promise<{ slug: string }>;
};

// Fully static: regenerated only on deploy, never on a daily timer — daily ISR
// revalidation of large pages is what blew the Vercel free-tier budgets.
// updatedAt bumps surface on the next deploy.
export const revalidate = false;

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const slugs = await getGlossarySlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: GlossaryTermPageProps): Promise<Metadata> {
  const { slug } = await params;
  const term = await getGlossaryTermBySlug(slug);
  if (!term) {
    return buildMetadata({
      title: "Термин не найден | Глоссарий ChinaChild",
      description: "Запрошенный термин отсутствует в глоссарии.",
      path: `/glossary/${slug}`,
    });
  }
  return buildMetadata({
    title: term.seoTitle
      ? `${term.seoTitle} | ChinaChild`
      : `${term.term} — что это в китайском языке | Глоссарий ChinaChild`,
    description: term.shortDefinition,
    path: `/glossary/${term.slug}`,
    keywords: [term.term.toLowerCase(), `${term.term.toLowerCase()} что это`, "китайский язык"],
  });
}

export default async function GlossaryTermPage({ params }: GlossaryTermPageProps) {
  const { slug } = await params;
  const term = await getGlossaryTermBySlug(slug);
  if (!term) notFound();

  const allTerms = await getAllGlossaryTerms();
  const related = term.related
    .map((rs) => allTerms.find((t) => t.slug === rs))
    .filter((t): t is NonNullable<typeof t> => Boolean(t));

  const url = absoluteUrl(`/glossary/${term.slug}`);
  const articleId = `${url}#defined-term`;

  const graph = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "DefinedTerm",
        "@id": articleId,
        name: term.term,
        description: term.shortDefinition,
        url,
        inLanguage: "ru-RU",
        inDefinedTermSet: {
          "@type": "DefinedTermSet",
          name: "Глоссарий ChinaChild",
          url: absoluteUrl("/glossary"),
        },
      },
      {
        ...createBreadcrumbNode([
          { name: "Главная", path: "/" },
          { name: "Глоссарий", path: "/glossary" },
          { name: term.term, path: `/glossary/${term.slug}` },
        ]),
        "@id": `${articleId}#breadcrumb`,
      },
    ],
  };

  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Глоссарий", path: "/glossary" },
          { name: term.term, path: `/glossary/${term.slug}` },
        ]}
      />
      <JsonLd data={graph} id={`glossary-${term.slug}-graph`} />

      <TermTheses term={term} related={related} />
    </main>
  );
}
