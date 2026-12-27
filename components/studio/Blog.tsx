import Link from "next/link";
import { formatPostDate, type BlogPost } from "@/lib/blog";
import { glue } from "./glue";
import { ArticleFan, FAN } from "./Reading";
import { articleSign } from "./signs";
import { toneStyle, type ToneName } from "./tones";
import "./studio.css";
import s from "./blog.module.css";

/** Сколько статей рубрики видно до раскрытия списка. */
const VISIBLE = { side: 4, "side-flip": 4, plate: 6, half: 5 } as const;

type Shelf = {
  title: string;
  hanzi: string;
  tone: ToneName;
  categories: readonly string[];
  /** Большая плита сбоку, вся полка на плите или две небольшие полки в ряд. */
  look: "side" | "side-flip" | "plate" | "half";
};

const SHELVES: readonly Shelf[] = [
  { title: "Для начинающих", hanzi: "始", tone: "violet", categories: ["Для начинающих"], look: "side" },
  { title: "Культура", hanzi: "文", tone: "orange", categories: ["Культура"], look: "plate" },
  {
    title: "Экзамены",
    hanzi: "考",
    tone: "lime",
    categories: ["Экзамены", "HSK", "Подготовка", "Сроки"],
    look: "side-flip",
  },
  { title: "Методика", hanzi: "学", tone: "blue", categories: ["Методика"], look: "side" },
  { title: "Бизнес и карьера", hanzi: "工", tone: "violet", categories: ["Бизнес", "Карьера"], look: "plate" },
  { title: "Дети и подростки", hanzi: "童", tone: "orange", categories: ["Дети и подростки"], look: "half" },
];

const OTHER: Omit<Shelf, "categories"> = { title: "Грамматика и школа", hanzi: "语", tone: "lime", look: "half" };

/** Весь блог: свежие статьи веером, остальные по рубрикам. */
export function BlogShelves({ posts }: { posts: readonly BlogPost[] }) {
  const rest = posts.slice(FAN);
  const known = new Set(SHELVES.flatMap((shelf) => shelf.categories));
  const shelves = [
    ...SHELVES.map((shelf) => ({
      ...shelf,
      posts: rest.filter((post) => shelf.categories.includes(post.category)),
    })),
    { ...OTHER, posts: rest.filter((post) => !known.has(post.category)) },
  ].filter((shelf) => shelf.posts.length > 0);
  const halves = shelves.filter((shelf) => shelf.look === "half");

  return (
    <>
      <section>
        <h2 className="cs-vh">Все статьи</h2>
        <ArticleFan label="Новые статьи" posts={posts.slice(0, FAN)} />
      </section>
      {shelves
        .filter((shelf) => shelf.look !== "half")
        .map((shelf) => (
          <section key={shelf.title}>
            <ShelfBlock shelf={shelf} />
          </section>
        ))}
      {halves.length > 0 ? (
        <section className={s.halves}>
          {halves.map((shelf) => (
            <ShelfBlock key={shelf.title} shelf={shelf} />
          ))}
        </section>
      ) : null}
    </>
  );
}

function ShelfBlock({ shelf }: { shelf: Omit<Shelf, "categories"> & { posts: readonly BlogPost[] } }) {
  const visible = VISIBLE[shelf.look];
  const more = shelf.posts.slice(visible);
  return (
    <div
      className={shelf.look.startsWith("side") ? s.shelf : `cs-on ${s.shelf}`}
      data-look={shelf.look} style={toneStyle(shelf.tone)}
    >
      <div className={s.sign}>
        <h2>{shelf.title}</h2>
        <b lang="zh" aria-hidden="true">
          {shelf.hanzi}
        </b>
      </div>
      <div className={s.list}>
        <Rows posts={shelf.posts.slice(0, visible)} />
        {more.length > 0 ? (
          <details className="cs-more">
            <summary className="cs-btn cs-btn-s">Ещё статьи: {more.length}</summary>
            <Rows posts={more} />
          </details>
        ) : null}
      </div>
    </div>
  );
}

function Rows({ posts }: { posts: readonly BlogPost[] }) {
  return (
    <ul>
      {posts.map((post) => (
        <li key={post.slug} className="cs-row">
          <h3>
            <Link href={`/blog/${post.slug}`} className="cs-go">
              {glue(post.title)}
            </Link>
          </h3>
          <p>{glue(post.excerpt)}</p>
          <Meta post={post} />
        </li>
      ))}
    </ul>
  );
}

function Meta({ post }: { post: BlogPost }) {
  return (
    <small>
      <time dateTime={post.date}>{formatPostDate(post.date)}</time>
      {/* В части статей время записано одним числом. */}
      <span>{/^\d+$/.test(post.readingTime) ? `${post.readingTime} минут` : post.readingTime}</span>
    </small>
  );
}

const SIGN_TONES: readonly ToneName[] = ["orange", "violet", "blue", "lime"];

/** Статьи списком, у каждой свой крупный знак. */
export function SignedArticles({ posts, as: Title }: { posts: readonly BlogPost[]; as: "h2" | "h3" }) {
  return (
    <ul className={s.signs}>
      {posts.map((post, index) => (
        <li key={post.slug} className="cs-row" style={toneStyle(SIGN_TONES[Math.floor(index / 2) % SIGN_TONES.length])}>
          <b lang="zh" aria-hidden="true">
            {articleSign(post.title)}
          </b>
          <div>
            <Title>
              <Link href={`/blog/${post.slug}`} className="cs-go">
                {glue(post.title)}
              </Link>
            </Title>
            <p>{glue(post.excerpt)}</p>
            <Meta post={post} />
          </div>
        </li>
      ))}
    </ul>
  );
}

/** Статьи одной рубрики: свежие веером, остальные списком. */
export function RubricArticles({ label, posts }: { label: string; posts: readonly BlogPost[] }) {
  // Из двух-трёх статей веер не складывается.
  const fan = posts.length >= 4 ? posts.slice(0, FAN) : [];
  const rest = posts.slice(fan.length);
  return (
    <>
      {fan.length > 0 ? (
        <section>
          <ArticleFan label={label} posts={fan} as="h2" />
        </section>
      ) : null}
      {rest.length > 0 ? (
        <section>
          <SignedArticles posts={rest} as="h2" />
        </section>
      ) : null}
    </>
  );
}
