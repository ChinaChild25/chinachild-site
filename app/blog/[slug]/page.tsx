import s from "@/components/content/article.module.css";
import { BlogArt, BlogExample, articlePalette } from "@/components/content/BlogArt";
import { coverFor, coverImages } from "@/lib/blog-art";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import ShareButtons from "@/components/ui/ShareButtons";
import Avatar from "@/components/ui/Avatar";
import ArticleFaq from "@/components/content/article-blocks/ArticleFaq";
import Callout from "@/components/content/article-blocks/Callout";
import MistakesBlock from "@/components/content/article-blocks/MistakesBlock";
import StatsStrip from "@/components/content/article-blocks/StatsStrip";
import TLDRBox from "@/components/content/article-blocks/TLDRBox";
import ArticleToc, { type TocItem } from "@/components/content/article-blocks/ArticleToc";
import InlineAudio from "@/components/content/article-blocks/InlineAudio";
import HanziCards from "@/components/content/article-blocks/HanziCards";
import { BarChart, StepsBlock } from "@/components/content/article-blocks/ArticleVisuals";
import ScrollDepthTracker from "@/components/analytics/ScrollDepthTracker";
import ArticleEndCta from "@/components/content/ArticleEndCta";
import RelatedPosts from "@/components/content/RelatedPosts";
import {
  formatPostDate,
  formatShortPostDate,
  getBlogPostBySlug,
  getBlogPostSlugs,
  getRelatedPosts,
  parseArticleBlocks,
  slugifyHeading,
  type ArticleBlock,
} from "@/lib/blog";
import { makeAutolinker } from "@/lib/blog-autolinker";
import { BLOG_HUBS, isPostInHub } from "@/lib/blog-hubs";
import { getBlogHowTo } from "@/lib/blog-howto";
import { buildMetadata } from "@/lib/metadata";
import { createArticleGraph, createBlogHowToNode } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site-config";
import { teachers } from "@/lib/site-data";

type BlogPostPageProps = {
  params: Promise<{ slug: string }>;
};

// Fully static: regenerated only at build/deploy, never on a timer. Daily ISR
// revalidation of large pages is what burned the Vercel free-tier ISR-Writes
// and Active-CPU budgets, so it is disabled. Content edits + dateModified bumps
// surface on the next deploy (the scheduled blog bot deploys 2×/week).
export const revalidate = false;

/** Разбирает inline-markdown: `code` + **жирный** + autolink, возвращает
 *  массив React-узлов. `code` режется первым и не участвует в bold/links —
 *  иначе бектики из таблиц рендерились бы как литеральные символы. */
function renderInline(
  text: string,
  autolink: (text: string) => React.ReactNode | string,
): React.ReactNode {
  // Outer split вокруг `inline code` — нечётные сегменты остаются как есть.
  const codeParts = text.split(/`([^`]+)`/g);
  return codeParts.flatMap((segment, codeIdx) => {
    if (codeIdx % 2 === 1) {
      return <code key={`code-${codeIdx}`}>{segment}</code>;
    }
    // Внутри не-code сегментов — bold и links как раньше.
    const parts = segment.split(/\*\*(.+?)\*\*/g);
    return parts.map((part, i) => {
      if (i % 2 === 1) {
        return (
          <strong key={`bold-${codeIdx}-${i}`}>
            {renderMarkdownLinks(part, autolink, `bold-${codeIdx}-${i}`)}
          </strong>
        );
      }
      return (
        <span key={`text-${codeIdx}-${i}`}>
          {renderMarkdownLinks(part, autolink, `text-${codeIdx}-${i}`)}
        </span>
      );
    });
  });
}

function renderMarkdownLinks(
  text: string,
  autolink: (text: string) => React.ReactNode | string,
  keyPrefix: string,
): React.ReactNode {
  const parts: React.ReactNode[] = [];
  const linkPattern = /\[([^\]]+)\]\(([^)]+)\)/g;
  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = linkPattern.exec(text))) {
    const before = text.slice(lastIndex, match.index);
    if (before) parts.push(autolink(before));

    const href = match[2];
    const isExternal = /^https?:\/\//i.test(href);
    parts.push(
      <Link
        key={`${keyPrefix}-${match.index}`}
        href={href}
        target={isExternal ? "_blank" : undefined}
        rel={isExternal ? "noreferrer" : undefined}
        className="font-semibold text-[#1b1b1b] underline underline-offset-4 decoration-[rgba(0,0,0,0.18)] hover:decoration-[rgba(0,0,0,0.6)]"
      >
        {match[1]}
      </Link>,
    );
    lastIndex = match.index + match[0].length;
  }

  const rest = text.slice(lastIndex);
  if (rest) parts.push(autolink(rest));
  return parts.length > 0 ? parts : autolink(text);
}

function renderBlock(
  block: ArticleBlock,
  index: number,
  autolink: (text: string) => React.ReactNode | string,
  firstImageIndex: number,
  headingId?: string,
): React.ReactNode {
  if (block.type === "heading" && block.level === 2) {
    return (
      <h2 key={`heading2-${index}`} id={headingId}>
        {block.text}
      </h2>
    );
  }
  if (block.type === "heading" && block.level === 3) {
    return (
      <h3 key={`heading3-${index}`} id={headingId}>
        {block.text}
      </h3>
    );
  }
  if (block.type === "list") {
    return (
      <ul key={`list-${index}`}>
        {block.items.map((item, idx) => (
          <li key={`${item}-${idx}`}>{renderInline(item, autolink)}</li>
        ))}
      </ul>
    );
  }
  if (block.type === "table") {
    return (
      <div key={`table-${index}`} className="prose-table-wrap">
        <table className="prose-table">
          <thead>
            <tr>
              {block.headers.map((cell, idx) => (
                <th key={idx} scope="col">
                  {renderInline(cell, autolink)}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {block.rows.map((row, rowIdx) => (
              <tr key={rowIdx}>
                {row.map((cell, cellIdx) => (
                  <td key={cellIdx}>{renderInline(cell, autolink)}</td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  }
  if (block.type === "image") {
    // src может быть пустым на этапе scaffolding — генератор заполнит после
    // первого прогона. Не показываем сломанный <img>, оставляем подпись как
    // подсказку для следующего билда.
    if (!block.src) {
      return (
        <div
          key={`image-pending-${index}`}
          className="article-image-pending"
          aria-label="Иллюстрация будет добавлена"
        >
          {block.caption ?? block.alt}
        </div>
      );
    }
    // Первое изображение статьи — кандидат на LCP. priority + fetchPriority high
    // дают браузеру шанс начать загрузку до того, как React-гидратация дошла
    // до дальних блоков. Остальные картинки лениво — экономим начальный байт.
    const isFirstImage = index === firstImageIndex;
    return (
      <figure key={`image-${index}`} className="prose-figure">
        <Image
          src={block.src}
          alt={block.alt}
          width={block.width ?? 1536}
          height={block.height ?? 1024}
          className="h-auto w-full"
          sizes="(max-width: 768px) 100vw, 768px"
          priority={isFirstImage}
          fetchPriority={isFirstImage ? "high" : undefined}
        />
        {(block.caption ?? block.alt) ? (
          <figcaption>{block.caption ?? block.alt}</figcaption>
        ) : null}
      </figure>
    );
  }
  if (block.type === "audio") {
    return (
      <InlineAudio
        key={`audio-${index}`}
        src={block.src}
        hanzi={block.hanzi}
        pinyin={block.pinyin}
        translation={block.translation}
      />
    );
  }
  if (block.type === "tldr") {
    return <TLDRBox key={`tldr-${index}`} points={block.points} />;
  }
  if (block.type === "callout") {
    return (
      <Callout
        key={`callout-${index}`}
        variant={block.variant}
        title={block.title}
        body={block.body}
      />
    );
  }
  if (block.type === "mistakes") {
    return (
      <MistakesBlock
        headingId={headingId}
        key={`mistakes-${index}`}
        heading={block.heading}
        intro={block.intro}
        items={block.items}
      />
    );
  }
  if (block.type === "stats") {
    return <StatsStrip key={`stats-${index}`} items={block.items} />;
  }
  if (block.type === "cards") {
    return (
      <HanziCards
        key={`cards-${index}`}
        title={block.title}
        subtitle={block.subtitle}
        caption={block.caption}
        columns={block.columns}
        quiz={block.quiz}
        items={block.items}
      />
    );
  }
  if (block.type === "bars") {
    return (
      <BarChart
        key={`bars-${index}`}
        title={block.title}
        subtitle={block.subtitle}
        caption={block.caption}
        items={block.items}
      />
    );
  }
  if (block.type === "steps") {
    return <StepsBlock key={`steps-${index}`} title={block.title} caption={block.caption} items={block.items} />;
  }
  if (block.type === "faq") {
    return (
      <ArticleFaq
        headingId={headingId}
        key={`faq-${index}`}
        items={block.items}
        title={block.title}
        description={block.description}
        jsonLd={block.jsonLd}
        schemaId={`faq-block-${index}`}
      />
    );
  }
  return <p key={`paragraph-${index}`}>{renderInline(block.text, autolink)}</p>;
}

export async function generateStaticParams(): Promise<Array<{ slug: string }>> {
  const slugs = await getBlogPostSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: BlogPostPageProps): Promise<Metadata> {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    return buildMetadata({
      title: "Статья не найдена | ChinaChild",
      description: "Материал не найден.",
      path: `/blog/${slug}`,
    });
  }

  const author = teachers.find((t) => t.slug === post.authorSlug) ?? teachers[0];

  return buildMetadata({
    title: `${post.searchTitle} | Блог ChinaChild`,
    description: post.description,
    path: `/blog/${post.slug}`,
    keywords: post.keywords,
    imagePath: `/blog/${post.slug}/opengraph-image`,
    imageAlt: `${post.searchTitle}. ${coverFor(post.slug).alt}`,
    article: {
      publishedTime: post.date,
      modifiedTime: post.dateModified,
      authors: [author.name],
      section: post.category,
      tags: post.keywords,
    },
  });
}

export default async function BlogPostPage({ params }: BlogPostPageProps) {
  const { slug } = await params;
  const post = await getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const author = teachers.find((t) => t.slug === post.authorSlug) ?? teachers[0];
  const relatedPosts = await getRelatedPosts(post.slug, post.category, 6);
  const categoryHub = BLOG_HUBS.find((hub) => isPostInHub(hub, post));
  const blocks = parseArticleBlocks(post.content);
  const autolink = makeAutolinker(post.slug);
  const howto = getBlogHowTo(post.slug);
  const articleUrl = absoluteUrl(`/blog/${post.slug}`);

  // Keep the first URL for each heading, including existing H3 deep links.
  const tocItems: TocItem[] = [];
  const used = new Set<string>();
  const headingIds = blocks.map((block, index) => {
    const text = block.type === "heading" ? block.text
      : block.type === "faq" ? block.title ?? "Отвечаем на вопросы"
      : block.type === "mistakes" ? block.heading : undefined;
    if (!text) return;
    const base = slugifyHeading(text) || `section-${index + 1}`;
    let id = base;
    for (let n = 2; used.has(id); n++) id = `${base}-${n}`;
    used.add(id);
    if (block.type !== "heading" || block.level === 2) tocItems.push({ id, text });
    return id;
  });

  const firstImageIndex = blocks.findIndex((b) => b.type === "image" && Boolean(b.src));

  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Блог", path: "/blog" },
          { name: post.title, path: `/blog/${post.slug}` },
        ]}
      />

      <JsonLd
        data={createArticleGraph({
          url: `/blog/${post.slug}`,
          title: post.title,
          description: post.description,
          category: post.category,
          images: coverImages(post.slug),
          imageCaption: coverFor(post.slug).alt,
          datePublished: post.date,
          dateModified: post.dateModified,
          authorSlug: post.authorSlug,
          breadcrumbs: [
            { name: "Главная", path: "/" },
            { name: "Блог", path: "/blog" },
            { name: post.title, path: `/blog/${post.slug}` },
          ],
          keywords: post.keywords,
        })}
        id={`article-${post.slug}-graph`}
      />
      {howto ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            ...createBlogHowToNode({
              url: articleUrl,
              name: howto.name,
              description: howto.description,
              totalTime: howto.totalTime,
              steps: howto.steps,
            }),
          }}
          id={`article-${post.slug}-howto`}
        />
      ) : null}

      <article className={s.article}>
        <header className={s.hero} style={articlePalette(slug)}>
          <div className={s.headline}>
            <div className={s.meta}>
              {categoryHub ? (
                <Link href={`/blog/category/${categoryHub.slug}`}>{post.category}</Link>
              ) : <span>{post.category}</span>}
              <time dateTime={post.date}>{formatShortPostDate(post.date)}</time>
              <span>{post.readingTime.replace(/^(\d+).*/, "$1 мин")}</span>
              {post.dateModified && post.dateModified !== post.date ? (
                <time dateTime={post.dateModified}>Обновлено {formatPostDate(post.dateModified)}</time>
              ) : null}
            </div>
            <h1>{post.title}</h1>
            <Link href={`/team/${author.slug}`} className={s.author} aria-label={`Профиль автора: ${author.name}`}>
              <Avatar name={author.name} src={author.image} alt={author.imageAlt} title={author.imageTitle} />
              <div>{author.name}<small>{author.specialization}</small></div>
            </Link>
          </div>
          <BlogArt slug={post.slug} hero />
        </header>
        {slug === "besplatnye-prilozheniya-dlya-kitayskogo" && (
          <p className={s.brandNote}>
            Названия и логотипы Duolingo, Pleco и HelloChinese принадлежат их правообладателям.
          </p>
        )}

        <div className={s.reading}>
          <div className={s.sidebar}>
            {tocItems.length > 0 && <ArticleToc items={tocItems} />}
            <ArticleEndCta slug={post.slug} category={post.category} />
          </div>
          <div className={`prose-article ${s.prose}`}>
            <p>{post.description}</p>
            {blocks.map((block, index) => {
              const node = renderBlock(block, index, autolink, firstImageIndex, headingIds[index]);
              return block.type === "heading" && block.level === 2
                ? [node, <BlogExample key={`example-${index}`} slug={post.slug} heading={block.text} />]
                : node;
            })}
            <ShareButtons url={articleUrl} title={post.title} article />
          </div>
        </div>
      </article>

      <RelatedPosts posts={relatedPosts} />
      <ScrollDepthTracker slug={post.slug} />
    </main>
  );
}
