import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/layout/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { TermIndex } from "@/components/studio/Library";
import { getAllGlossaryTerms } from "@/lib/glossary";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-config";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Глоссарий китайского языка — термины и понятия | ChinaChild",
    description:
      "Глоссарий ChinaChild: HSK, пиньинь, путунхуа, тоны и другие ключевые термины китайского языка. Краткие определения с подробным разбором.",
    path: "/glossary",
    keywords: [
      "глоссарий китайского",
      "термины китайского языка",
      "HSK что это",
      "пиньинь что это",
      "путунхуа",
    ],
  });
}

export default async function GlossaryPage() {
  const terms = await getAllGlossaryTerms();

  const glossarySchema = {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${absoluteUrl("/glossary")}#defined-term-set`,
    name: "Глоссарий китайского языка ChinaChild",
    description:
      "Краткий справочник терминов китайского языка: HSK, пиньинь, путунхуа, тоны и другое.",
    url: absoluteUrl("/glossary"),
    image: absoluteUrl("/heroes/glossary.webp"),
    inLanguage: "ru-RU",
    hasDefinedTerm: terms.map((t) => ({
      "@type": "DefinedTerm",
      "@id": `${absoluteUrl(`/glossary/${t.slug}`)}#defined-term`,
      name: t.term,
      description: t.shortDefinition,
      url: absoluteUrl(`/glossary/${t.slug}`),
      inLanguage: "ru-RU",
    })),
  };

  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Глоссарий", path: "/glossary" },
        ]}
      />
      <JsonLd data={glossarySchema} id="glossary-defined-term-set" />
      <PageHero
        variant="lime"
        eyebrow="Глоссарий"
        title="Термины и понятия китайского языка"
        description="Краткий справочник с определениями ключевых терминов: HSK, пиньинь, путунхуа, тоны и другое. Каждый термин ведёт на отдельную страницу с разбором."
        primaryCta={{ label: "Записаться на пробное", modal: true }}
        secondaryCta={{ label: "Все курсы", href: "/courses" }}
        illustration="/heroes/glossary.webp"
        illustrationAlt="Стеклянная клавиша с иероглифом 汉 (hàn)"
        illustrationWidth={1201}
        illustrationHeight={1065}
      />

      <div className="cs cs-under">
        <section>
          <TermIndex terms={terms} />
        </section>
      </div>
    </main>
  );
}
