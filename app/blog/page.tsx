import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import { getAllPosts } from "@/lib/blog";
import { ArticleGrid, ArticleRow, BlogNav } from "@/components/studio/Blog";
import Image from "next/image";
import Link from "next/link";
import { Phone } from "@/components/studio/Devices";
import s from "./home.module.css";
import { buildMetadata } from "@/lib/metadata";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Блог о китайском языке: слова, иероглифы, HSK — ChinaChild",
    description:
      "Статьи о китайском языке для начинающих: фразы с пиньинем и переводом, иероглифы, грамматика, подготовка к HSK, праздники и культура Китая.",
    path: "/blog",
    keywords: [
      "блог про китайский язык",
      "статьи про HSK",
      "китайский для детей",
      "китайский для взрослых",
    ],
  });
}

export default async function BlogPage() {
  const posts = await getAllPosts();
  // Reserve the newest issues first. Each post has exactly one place on the page.
  const latest = posts.slice(0, 3);
  const remaining = new Map(posts.slice(latest.length).map(post => [post.slug, post]));
  function pick(slugs: string[]) {
    return slugs.flatMap(slug => {
      const post = remaining.get(slug);
      remaining.delete(slug);
      return post ? [post] : [];
    });
  }

  const featured = pick([
    "100-fraz-na-kitayskom",
    "razgovornik-kitayskogo-dlya-puteshestviy",
    "hongbao-krasnyy-konvert",
    "kitayskie-cifrovye-kody",
    "prilozhenie-chinachild",
    "kitayskie-poslovicy-i-pogovorki",
  ]);
  const basics = pick([
    "how-to-learn-chinese-from-scratch",
    "privetstviya-na-kitayskom",
    "grammatika-kitayskogo-s-nulya",
    "4-tona-kitayskogo-poshagovo",
    "cifry-na-kitayskom",
    "kartochki-dlya-kitayskih-slov",
    "podgotovka-k-hsk-1-za-3-mesyatsa",
  ]);

  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Блог", path: "/blog" },
        ]}
      />
      <div className={s.home}>
        <header className={s.hero}>
          <h1>Статьи о китайском языке</h1>
          <p>Разбираем иероглифы, учимся говорить и знакомимся с культурой Китая</p>
          <BlogNav />
          <ArticleRow title="Выбор редакции" posts={featured} feature />
        </header>

        <section className={s.strip}>
          <Image src="/blog-art/promo-ruble.webp" alt="" width={480} height={480} unoptimized />
          <div>
            <h2>Попробуйте китайский бесплатно</h2>
            <p>На пробном уроке познакомитесь с преподавателем и подберёте программу под свою цель.</p>
          </div>
          <Link className={s.button} href="/free-trial" data-floating-cta-suppress="true">Записаться на урок</Link>
        </section>

        <ArticleRow title="Китайский с нуля" posts={basics} />

        <section className={s.strip + " " + s.test}>
          <Image src="/blog-art/promo-hsk.webp" alt="" width={480} height={480} unoptimized />
          <div>
            <h2>Какой у вас уровень китайского?</h2>
            <p>Проверьте словарный запас, грамматику и чтение в бесплатном тесте HSK 1–4.</p>
          </div>
          <Link className={s.button} href="/chinese/hsk-test" data-floating-cta-suppress="true">Пройти тест</Link>
        </section>

        <section className={s.latest}>
          <h2>Новые статьи</h2>
          <ArticleGrid posts={latest} as="h3" />
          {remaining.size > 0 && (
            <details>
              <summary className={s.button}>
                <span>Ещё статьи ({remaining.size})</span><span>Свернуть статьи</span>
              </summary>
              <ArticleGrid posts={[...remaining.values()]} as="h3" />
            </details>
          )}
        </section>

        <section className={s.why}>
          <h2>Почему выбирают ChinaChild</h2>
          <div className={s.benefits}>
            <div>
              <h3>Занятия с преподавателем</h3>
              <p>С первого урока говорите по-китайски. Преподаватель слушает и помогает поставить тоны.</p>
              <Image src="/studio/teacher-zhao.webp" alt="" width={1400} height={1400} sizes="200px" />
            </div>
            <div className={s.miniGroup}>
              <h3>Мини-группы до 5 человек</h3>
              <p>В парах разыгрываете диалоги, учитесь задавать вопросы и понимать собеседника.</p>
              <Image
                src="/blog/mini-gruppa-kitayskogo-online.webp"
                alt="Преподаватель и четверо учеников на онлайн-уроке китайского языка в мини-группе ChinaChild"
                width={1440}
                height={864}
                sizes="(max-width: 680px) 100vw, (max-width: 1120px) 50vw, min(49vw, 668px)"
              />
            </div>
            <div>
              <h3>Практика между уроками</h3>
              <p>В приложении ChinaChild можно повторять слова по карточкам и тренироваться писать иероглифы.</p>
              <Link href="/app" className={s.button} data-floating-cta-suppress="true">О приложении</Link>
              <Phone screen="cards" sizes="210px" />
              <Phone screen="writing" sizes="210px" />
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
