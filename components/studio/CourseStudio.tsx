import type { ReactNode } from "react";
import Link from "next/link";
import EducationOfferTracker from "@/components/analytics/EducationOfferTracker";
import JsonLd from "@/components/seo/JsonLd";
import type { EducationOfferAnalyticsContext } from "@/lib/analytics";
import {
  INDIVIDUAL_MODULE_CONTINUATION_COPY,
  INDIVIDUAL_MODULE_TERMS,
  type IndividualCourseModule,
} from "@/lib/course-modules";
import { createCourseSchema, createIndividualModuleSchema, createReviewNode } from "@/lib/schema";
import { LICENSE_DETAILS, YANDEX_BUSINESS_REVIEWS_URL } from "@/lib/site-config";
import { getReviewsForCourse, getReviewYandexUrl, type Course, type FaqItem } from "@/lib/site-data";
import { StudioFaq, StudioFinal, StudioPage } from "./Studio";
import type { PatternName } from "./patterns";

export function courseOfferContext(module: IndividualCourseModule): EducationOfferAnalyticsContext {
  return {
    offer_id: module.id,
    offer_path: module.path,
    offer_audience: module.audience,
    module_price_rub: INDIVIDUAL_MODULE_TERMS.priceRub,
    module_lesson_count: INDIVIDUAL_MODULE_TERMS.lessonCount,
    module_lesson_minutes: INDIVIDUAL_MODULE_TERMS.lessonMinutes,
  };
}

type CourseStudioProps = {
  breadcrumb: { name: string; path: string };
  className?: string;
  /** Шапка и собственные блоки страницы. */
  children: ReactNode;
  /** «Коротко о курсе»: то, что у страниц отличается. Остальные факты общие для школы. */
  facts: { formats: string; price: string };
  faqTitle: string;
  faqs: FaqItem[];
  schemaCourse: Course;
  individualModule?: IndividualCourseModule;
  final: {
    title: string;
    text: string;
    pattern: readonly [name: PatternName, base: string, mark: string];
    background: string;
    flip?: boolean;
  };
  related: { title: string; href: string }[];
};

/** Общий каркас страниц курсов: разметка для поиска, модуль, отзывы, факты, вопросы и заявка. */
export default function CourseStudio({
  breadcrumb,
  className,
  children,
  facts,
  faqTitle,
  faqs,
  schemaCourse,
  individualModule,
  final,
  related,
}: CourseStudioProps) {
  const { slug } = schemaCourse;
  const reviews = getReviewsForCourse(slug);
  const offerContext = individualModule ? courseOfferContext(individualModule) : undefined;
  const courseFacts = [
    { term: "Для кого", value: schemaCourse.audience },
    { term: "Форматы", value: facts.formats },
    // Неразрывные пробелы: «17 990 ₽» не должно рваться между строками на телефоне.
    { term: "Цена", value: facts.price.replace(/(\d) (?=\d|₽)/g, "$1\u00a0") },
    { term: "Программа", value: "HSK 1–2 по лицензированной программе, дальше подготовка к HSK 3–6 с преподавателем" },
    { term: "Преподаватели", value: "Русскоязычные преподаватели и носитель путунхуа" },
    { term: "Платформа", value: "Собственная: уроки в браузере без Zoom, записи занятий, словарный тренажёр и AI-тренажёр тонов" },
    { term: "Приложение", value: "Для iPhone и Android, бесплатно для учеников от 13 лет с оплаченным курсом" },
    { term: "Лицензия", value: `№ ${LICENSE_DETAILS.registrationNumber}, документы для налогового вычета выдаём` },
    { term: "Пробный урок", value: "Бесплатно, онлайн с преподавателем" },
  ];

  return (
    <StudioPage
      className={className}
      crumbs={[{ name: "Главная", path: "/" }, { name: "Курсы", path: "/courses" }, breadcrumb]}
    >
      <JsonLd data={createCourseSchema(schemaCourse)} id={`course-${slug}-schema`} />
      {individualModule && offerContext ? (
        <>
          <JsonLd
            data={createIndividualModuleSchema(individualModule)}
            id={`course-${slug}-individual-module-schema`}
          />
          <EducationOfferTracker context={offerContext} />
        </>
      ) : null}
      {reviews.length > 0 ? (
        <JsonLd
          data={{
            "@context": "https://schema.org",
            "@graph": reviews.map((review) => createReviewNode(review)),
          }}
          id={`course-${slug}-reviews-schema`}
        />
      ) : null}

      {children}

      {individualModule ? (
        <section id="individual-module" aria-labelledby="individual-module-title" className="cs-module">
          <div>
            <h2 id="individual-module-title">
              {individualModule.name} <span>{INDIVIDUAL_MODULE_TERMS.priceLabel} за месяц</span>
            </h2>
            <p className="cs-lead">{individualModule.description}</p>
            <p>
              Это не подписка и не рассрочка. {INDIVIDUAL_MODULE_CONTINUATION_COPY}
            </p>
          </div>
          <ol>
            {individualModule.stages.map((stage) => (
              <li key={stage.order}>
                <h3>{stage.title}</h3>
                <small>{stage.hours}&nbsp;часа</small>
                <p>{stage.description}</p>
              </li>
            ))}
          </ol>
        </section>
      ) : null}

      {reviews.length > 0 ? (
        <section>
          <h2 className="cs-vh">Что говорят выпускники курса</h2>
          <div className="cs-quotes">
            {reviews.map((review) => {
              const href = getReviewYandexUrl(review);
              return (
                <figure key={review.author}>
                  <blockquote>«{review.body}»</blockquote>
                  <figcaption>
                    {review.author}
                    {review.result ? `, ${review.result}` : null}
                    <br />
                    <a
                      href={href ?? YANDEX_BUSINESS_REVIEWS_URL}
                      target="_blank"
                      rel="noopener noreferrer nofollow"
                      className="cs-link"
                    >
                      {href ? "Отзыв на Яндексе" : "Все отзывы на Яндексе"}
                    </a>
                  </figcaption>
                </figure>
              );
            })}
          </div>
        </section>
      ) : null}

      <section aria-labelledby="course-facts-title" className="cs-facts">
        <h2 id="course-facts-title">Коротко о курсе</h2>
        <dl>
          {courseFacts.map((fact) => (
            <div key={fact.term}>
              <dt>{fact.term}</dt>
              <dd>{fact.value}</dd>
            </div>
          ))}
        </dl>
      </section>

      <StudioFaq title={faqTitle} items={faqs} schemaId={`course-${slug}-faq`} />

      <StudioFinal
        {...final}
        source={`course-landing-${slug}`}
        course={slug}
        offerContext={offerContext}
      />

      <RelatedLinks links={[...related, { title: "Цены и пакеты", href: "/price" }]} />
    </StudioPage>
  );
}

export function RelatedLinks({ links }: { links: { title: string; href: string }[] }) {
  return (
    <section className="cs-related">
      <h2>Также может пригодиться</h2>
      <ul>
        {links.map((link) => (
          <li key={link.href}>
            <Link href={link.href}>{link.title}</Link>
          </li>
        ))}
      </ul>
    </section>
  );
}
