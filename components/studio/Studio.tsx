import "./studio.css";
import type { CSSProperties, ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import LeadForm from "@/components/forms/LeadForm";
import JsonLd from "@/components/seo/JsonLd";
import { createBreadcrumbSchema, createFaqSchema, type BreadcrumbItem } from "@/lib/schema";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL } from "@/lib/site-config";
import type { FaqItem } from "@/lib/site-data";
import { glue } from "./glue";
import { ICONS, type IconName } from "./icons";
import { patternBackground, type PatternName } from "./patterns";
import { STROKES, type StrokeName } from "./strokes";
import Tone from "./Tone";
import type { LeadContext } from "./TrialButton";

export { TrialButton } from "./TrialButton";

export function StudioPage({
  crumbs,
  className,
  children,
}: {
  crumbs: BreadcrumbItem[];
  className?: string;
  children: ReactNode;
}) {
  return (
    <main className={className ? `cs ${className}` : "cs"}>
      <JsonLd data={createBreadcrumbSchema(crumbs)} />
      <nav aria-label="Хлебные крошки" className="cs-crumbs">
        <ol>
          {crumbs.map((item, index) => (
            <li key={`${item.path}-${index}`}>
              {index === crumbs.length - 1 ? (
                <span aria-current="page">{item.name}</span>
              ) : (
                <Link href={item.path}>{item.name}</Link>
              )}
            </li>
          ))}
        </ol>
      </nav>
      {children}
    </main>
  );
}

export function StudioFaq({
  title,
  items,
  schemaId,
}: {
  title: string;
  items: FaqItem[];
  /** Не указан, если вопросы уже есть в общей разметке страницы. */
  schemaId?: string;
}) {
  return (
    <section id="faq">
      {schemaId ? <JsonLd data={createFaqSchema(items)} id={schemaId} /> : null}
      <div className="cs-head cs-center">
        <h2>{title}</h2>
      </div>
      <div className="cs-faq">
        {items.map((item, index) => (
          <details key={item.question} open={index === 0}>
            <summary data-speakable>{item.question}</summary>
            <p data-speakable>{glue(item.answer)}</p>
          </details>
        ))}
      </div>
    </section>
  );
}

export function StudioFinal({
  title,
  text,
  pattern,
  background,
  flip,
  button,
  children,
  ...lead
}: LeadContext & {
  title: string;
  text: ReactNode;
  /** Текст кнопки формы, если это не запись на пробный. */
  button?: string;
  pattern: readonly [name: PatternName, base: string, mark: string];
  background: string;
  /** Узор слева, форма справа. */
  flip?: boolean;
  children?: ReactNode;
}) {
  return (
    <section
      id="form"
      className={`cs-block cs-on cs-fin${flip ? " cs-fin-flip" : ""}`}
      style={{ background }}
      data-floating-cta-suppress="true"
    >
      <div>
        <div>
          <h2>{title}</h2>
          <p className="cs-lead">{glue(text)}</p>
          {children ?? <Contacts />}
        </div>
        <LeadForm
          short
          submitLabel={button}
          source={lead.source}
          defaultCourse={lead.course}
          offerContext={lead.offerContext}
        />
      </div>
      <Pattern of={pattern} />
    </section>
  );
}

/** Телефон и почта: тем, кому проще позвонить, чем заполнять форму. */
function Contacts() {
  return (
    <p className="cs-contacts">
      <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a>
      <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
    </p>
  );
}

const TEAM = {
  "anastasia-ponomareva": ["Анастасия Пономарёва", "t-ponomareva", "#cfe3ff"],
  "zhao-li": ["Чжао Ли", "t-zhao", "#ff6338"],
  "milena-karlova": ["Милена-Мария Карлова", "t-karlova", "#d3f56b"],
  "anastasia-erina": ["Анастасия Ерина", "t-erina", "#cdbeff"],
} as const;

/** Преподаватели ровным рядом: портреты одной высоты, имена на одной линии. */
export function Team({
  people,
  helper,
}: {
  people: readonly { slug: keyof typeof TEAM; text: ReactNode; title?: ReactNode }[];
  /** Последней плиткой AI-ассистент: контур тона, который он слушает. */
  helper?: { title: ReactNode; text: ReactNode };
}) {
  return (
    <ul className="cs-team" data-count={people.length + (helper ? 1 : 0)}>
      {people.map(({ slug, text, title }) => {
        const [name, image, color] = TEAM[slug];
        return (
          <li key={slug}>
            <div className="cs-team-pic" style={{ background: color }}>
              <Image
                src={`/studio/${image}.webp`}
                alt={name}
                width={900}
                height={900}
                sizes="(max-width: 760px) 120px, 460px"
              />
            </div>
            <div>
              <h3>{title ?? <Link href={`/team/${slug}`}>{name}</Link>}</h3>
              <p>{glue(text)}</p>
            </div>
          </li>
        );
      })}
      {helper ? (
        <li>
          <div className="cs-team-pic cs-team-ai">
            <Tone tone={2} />
          </div>
          <div>
            <h3>{helper.title}</h3>
            <p>{glue(helper.text)}</p>
          </div>
        </li>
      ) : null}
    </ul>
  );
}

export function Pattern({
  of: [name, base, mark],
  size = "50%",
  className,
}: {
  of: readonly [name: PatternName, base: string, mark: string];
  size?: string;
  className?: string;
}) {
  return (
    <div
      aria-hidden="true"
      className={className ? `cs-pattern ${className}` : "cs-pattern"}
      style={{ backgroundImage: patternBackground(name, base, mark), backgroundSize: size }}
    />
  );
}

export function Icon({ name, className }: { name: IconName; className?: string }) {
  return (
    <span className={className ? `cs-ic ${className}` : "cs-ic"} aria-hidden="true">
      <svg viewBox="0 0 48 48" dangerouslySetInnerHTML={{ __html: ICONS[name] }} />
    </span>
  );
}

/** Плоский иероглиф из настоящих черт. brush — черты пишутся кистью по порядку. */
export function Hanzi({
  name,
  brush,
  label,
  className,
  style,
}: {
  name: StrokeName;
  brush?: boolean;
  label?: string;
  className?: string;
  style?: CSSProperties;
}) {
  const { s: outlines, m: medians } = STROKES[name];
  return (
    <div
      className={className ? `cs-hanzi ${className}` : "cs-hanzi"}
      style={style}
      {...(label ? { role: "img", "aria-label": label } : { "aria-hidden": true })}
    >
      <svg viewBox="0 0 1024 1024" aria-hidden="true">
        <g transform="translate(0 900) scale(1 -1)">
          {brush ? (
            <>
              {outlines.map((d) => (
                <path key={d} d={d} fill="currentColor" opacity=".12" />
              ))}
              <defs>
                {outlines.map((d, index) => (
                  <clipPath key={d} id={`cs-${name}-${index}`}>
                    <path d={d} />
                  </clipPath>
                ))}
              </defs>
              {medians.map((line, index) => (
                <path
                  key={outlines[index]}
                  className="cs-stroke"
                  data-n={index + 1}
                  clipPath={`url(#cs-${name}-${index})`}
                  d={`M${line.map((point) => point.join(" ")).join("L")}`}
                  pathLength={1}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={150}
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ))}
            </>
          ) : (
            outlines.map((d, index) => (
              <path key={d} className="cs-stroke" data-n={index + 1} d={d} fill="currentColor" />
            ))
          )}
        </g>
      </svg>
    </div>
  );
}
