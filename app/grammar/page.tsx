import { BlogArt } from "@/components/content/BlogArt";
import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/layout/PageHero";
import JsonLd from "@/components/seo/JsonLd";
import { BigSigns, Rules, toRule } from "@/components/studio/Library";
import { groupRules } from "@/components/studio/rule-topics";
import { groupClass, Jump, Seals } from "@/components/studio/ReferenceTiles";
import { StudioFaq } from "@/components/studio/Studio";
import GrammarFilterBar from "@/components/content/GrammarFilterBar";
import { getPublicGrammarHomeData } from "@/lib/content/grammar";
import { formatArticleCountRu } from "@/lib/content/labels";
import { buildMetadata } from "@/lib/metadata";
import { absoluteUrl } from "@/lib/site-config";
import type { FaqItem } from "@/lib/site-data";

export const revalidate = false;

const grammarBasics = [
  {
    hanzi: "看",
    title: "Слова не меняют форму",
    text: "В китайском нет падежей, рода и спряжений. 我看书 — «я читаю книгу», 他看书 — «он читает книгу»: глагол 看 остаётся прежним.",
    links: [{ label: "Предложения с 是", slug: "shi-sentences" }],
  },
  {
    hanzi: "序",
    title: "Порядок слов решает всё",
    text: "Сначала кто, потом когда и где, затем действие и предмет: 我今天在家学习中文 — «я сегодня дома учу китайский».",
    links: [
      { label: "Базовый порядок слов", slug: "basic-sentence-structure" },
      { label: "Время перед действием", slug: "time-before-verb" },
      { label: "Место перед действием", slug: "place-before-verb" },
    ],
  },
  {
    hanzi: "了",
    title: "Время показывают слова и частицы",
    text: "О времени говорят слова вроде 昨天 «вчера» и 明天 «завтра». Частица 了 отмечает завершение или перемену, 过 — опыт, 着 — длящееся состояние.",
    links: [
      { label: "Частица 了", slug: "le" },
      { label: "过 для опыта", slug: "guo-experience" },
      { label: "Частица 着", slug: "zhe-aspect" },
    ],
  },
  {
    hanzi: "不",
    title: "Два отрицания: 不 и 没",
    text: "我不喝 — «я не пью» или «не буду пить», 我没喝 — «я не пил». С глаголом 有 «иметь» всегда ставят 没.",
    links: [
      { label: "Отрицание с 不 и 没", slug: "bu-mei-negative-sentences" },
      { label: "Отрицательные предложения", slug: "negative-sentences" },
    ],
  },
  {
    hanzi: "吗",
    title: "Вопрос без перестановки слов",
    text: "Добавьте 吗 в конец фразы: 你是学生吗？ — «ты студент?». Вопросительное слово стоит там, где будет ответ: 你去哪儿？ — «ты куда идёшь?».",
    links: [
      { label: "Вопросы с 吗", slug: "ma-questions" },
      { label: "Вопросительные слова", slug: "question-words-basic" },
    ],
  },
  {
    hanzi: "个",
    title: "Счётные слова",
    text: "Между числом и предметом нужно счётное слово: 三个人 — «три человека», 一本书 — «одна книга». Самое частое из них — 个.",
    links: [
      { label: "Счётные слова", slug: "measure-words" },
      { label: "Счётное слово 个", slug: "ge-measure-word" },
    ],
  },
];

const grammarFaqs: FaqItem[] = [
  {
    question: "Сложная ли грамматика в китайском языке?",
    answer:
      "На старте она проще русской: слова не склоняются и не спрягаются, нет рода и согласования. Труднее становится на среднем уровне: приходится разбираться с частицей 了, конструкцией 把 и дополнениями результата.",
  },
  {
    question: "Есть ли в китайском языке времена?",
    answer:
      "Глагол не меняется по временам. Когда происходит действие, понятно из слов «вчера», «сейчас», «завтра» и из контекста. Частицы 了, 过 и 着 показывают, завершено ли действие, был ли такой опыт и длится ли состояние.",
  },
  {
    question: "С чего начать изучение китайской грамматики?",
    answer:
      "С порядка слов в простом предложении. Затем — предложения с 是 и 有, вопросы с 吗, отрицания 不 и 没, счётные слова. Этого хватает, чтобы строить короткие фразы о себе, семье и планах.",
  },
  {
    question: "Чем отличаются 的, 得 и 地?",
    answer:
      "Все три читаются de, но стоят в разных местах. 的 связывает определение с предметом: 我的书 — «моя книга». 得 стоит после глагола и вводит оценку: 说得很好 — «говорит хорошо». 地 стоит перед глаголом и описывает, как выполняют действие: 慢慢地走 — «идти медленно».",
  },
  {
    question: "Можно ли выучить китайскую грамматику самостоятельно?",
    answer:
      "Базовые правила — да: разберите схему, прочитайте примеры и составьте несколько своих фраз. Ошибки в собственных предложениях заметить труднее, поэтому их полезно показывать преподавателю.",
  },
];

export async function generateMetadata({ searchParams }: GrammarPageProps): Promise<Metadata> {
  const params = await searchParams;
  const query = readParam(params.q).trim();
  const tags = readParam(params.tags).trim();
  const limit = readParam(params.limit).trim();
  const hasFilters = Boolean(query || tags || limit);
  const metadata = buildMetadata({
    title: "Грамматика китайского языка — справочник и правила | ChinaChild",
    description:
      "Бесплатный справочник по грамматике китайского: схемы, конструкции, исключения, примеры с пиньинем и переводом. Уровни HSK 1–6 и Новый HSK 3.0.",
    path: "/grammar",
    keywords: [
      "грамматика китайского",
      "китайский язык правила",
      "HSK грамматика",
      "счётные слова",
      "порядок слов в китайском",
    ],
  });
  if (!hasFilters) return metadata;
  return {
    ...metadata,
    robots: { index: false, follow: true, googleBot: { index: false, follow: true } },
    alternates: { canonical: absoluteUrl("/grammar") },
  };
}

type GrammarPageProps = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

function readParam(value: string | string[] | undefined): string {
  if (typeof value === "string") return value;
  if (Array.isArray(value)) return value[0] ?? "";
  return "";
}

export default async function GrammarPage({ searchParams }: GrammarPageProps) {
  const params = await searchParams;
  const query = readParam(params.q);
  const tagSlugs = readParam(params.tags).split(",").filter(Boolean);
  const data = await getPublicGrammarHomeData({
    query: query || undefined,
    tagSlugs,
    limit: Infinity,
  });

  const featuredTopics = data.featuredTopics;
  const articles = data.articles;
  // Поиск и теги дают короткий список: темы в нём только мешают.
  const topics = query.trim() || tagSlugs.length ? [] : groupRules(articles);

  const collectionSchema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    "@id": `${absoluteUrl("/grammar")}#collection`,
    name: "Грамматика китайского языка",
    url: absoluteUrl("/grammar"),
    inLanguage: "ru-RU",
    description:
      "Справочник правил, схем и примеров грамматики китайского языка. Бесплатные материалы для самостоятельного изучения и подготовки к HSK.",
    hasPart: articles.slice(0, 21).map((article) => ({
      "@type": "LearningResource",
      "@id": `${absoluteUrl(`/grammar/${article.slug}`)}#article`,
      name: article.title,
      url: absoluteUrl(`/grammar/${article.slug}`),
      inLanguage: "ru-RU",
    })),
  };

  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Грамматика", path: "/grammar" },
        ]}
      />
      <JsonLd data={collectionSchema} id="grammar-collection" />
      <PageHero
        variant="violet"
        heroToneClass="card-hero-grammar"
        eyebrow="Грамматика"
        title="Грамматика китайского языка"
        description="Правила, схемы, примеры и объяснения для изучающих китайский. Структурированный справочник: от порядка слов до сложных конструкций."
        primaryCta={{ label: "Записаться на пробное", modal: true }}
        secondaryCta={{ label: "Все термины и понятия", href: "/glossary" }}
        illustration="/heroes/grammatika-kitajskogo-yazyka.webp"
        illustrationAlt="Справочник по грамматике китайского языка ChinaChild с правилами и примерами"
        illustrationWidth={1500}
        illustrationHeight={1500}
        illustrationFill
      />

      <div className="cs cs-under">
        <section>
          <div className="cs-head">
            <h2>С чего начать</h2>
            <p>Шесть базовых тем, без которых не обойтись на старте.</p>
          </div>
          <Rules
            numbered
            rules={featuredTopics.map((topic) => ({
              ...(topic.article ? toRule(topic.article) : { labels: [...topic.chips, "Статья скоро появится"] }),
              key: topic.key,
              title: topic.title,
              summary: topic.description,
            }))}
          />
        </section>

        <section>
          <div className="cs-head cs-center">
            <h2>Все правила</h2>
            <p>
              Найдено {formatArticleCountRu(data.totalArticles)}. Используйте теги и поиск, чтобы
              сузить выборку.
            </p>
            <p>
              <Link href="/grammar/tags" className="cs-btn cs-btn-s">
                Все теги
              </Link>
            </p>
          </div>

          <GrammarFilterBar groups={data.filters} initialQuery={query} />

          {articles.length === 0 ? (
            <p className="mt-12">
              Ничего не нашли. Попробуйте сбросить фильтры или другой запрос.
            </p>
          ) : (
            <div className="mt-12">
              <Jump items={topics} />
              {topics.length ? (
                topics.map((topic) => (
                  <div key={topic.id} id={topic.id} className={groupClass}>
                    <h2>{topic.name}</h2>
                    <Seals rules={topic.rules} />
                  </div>
                ))
              ) : (
                <Seals rules={articles} />
              )}
            </div>
          )}
        </section>

        <BigSigns
          title="Как устроена грамматика китайского языка"
          text="Шесть особенностей, которые объясняют большинство правил начального уровня."
          tone="violet"
          items={grammarBasics.map((basic) => ({
            ...basic,
            links: basic.links.map((link) => ({ label: link.label, href: `/grammar/${link.slug}` })),
          }))}
        >
          <p className="mt-12">
            <BlogArt slug="grammatika-kitayskogo-s-nulya" />
            Подробный разбор с таблицами&nbsp;— в статье{" "}
            <Link href="/blog/grammatika-kitayskogo-s-nulya" className="cs-link">
              грамматика китайского с нуля
            </Link>
            .
          </p>
        </BigSigns>

        <StudioFaq title="Вопросы о китайской грамматике" items={grammarFaqs} schemaId="grammar-faq-schema" />
      </div>
    </main>
  );
}
