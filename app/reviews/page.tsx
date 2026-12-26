import type { Metadata } from "next";
import Link from "next/link";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import JsonLd from "@/components/seo/JsonLd";
import PageHero from "@/components/layout/PageHero";
import { Quotes } from "@/components/studio/Blocks";
import { StudioFinal } from "@/components/studio/Studio";
import YandexPlace from "@/components/studio/YandexPlace";
import { buildMetadata } from "@/lib/metadata";
import { createReviewSchemas } from "@/lib/schema";
import { absoluteUrl } from "@/lib/site-config";
import { reviews, siteFacts } from "@/lib/site-data";

export async function generateMetadata(): Promise<Metadata> {
  return buildMetadata({
    title: "Отзывы учеников школы китайского ChinaChild",
    description:
      "Отзывы учеников ChinaChild: 4.8/5 на Яндекс.Картах и 4.9/5 на сайте. Реальные истории — от первых слов до сертификата HSK 2 и разговорного уровня.",
    path: "/reviews",
    keywords: [
      "отзывы chinachild",
      "отзывы школа китайского",
      "отзывы курсы китайского",
      "обучение китайскому отзывы",
    ],
  });
}

export default function ReviewsPage() {
  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Отзывы", path: "/reviews" },
        ]}
      />
      <JsonLd data={createReviewSchemas()} id="reviews-page-schema" />
      <PageHero
        eyebrow={`Средняя оценка ${siteFacts.aggregateRating} из 5`}
        title="Отзывы учеников ChinaChild"
        description="Что пишут наши ученики после прохождения курса. Все отзывы — из формы обратной связи на сайте."
        primaryCta={{ label: "Оставить отзыв", href: absoluteUrl("/reviews"), external: true }}
        secondaryCta={{ label: "Записаться на пробное", modal: true }}
        heroToneClass="card-hero-reviews"
        illustration="/heroes/otzivi.webp"
        illustrationAlt="Отзывы учеников ChinaChild о курсах китайского языка и результатах обучения"
        illustrationWidth={494}
        illustrationHeight={420}
        illustrationFill
      />

      <div className="cs cs-under">
        <Quotes title="Что говорят ученики" items={reviews} tone="violet" full />

        <YandexPlace />

        <StudioFinal
          title="Хотите свой результат?"
          text="Запишитесь на бесплатное пробное занятие. Преподаватель оценит уровень, поставит цель и подберёт подходящий курс ChinaChild."
          pattern={["shan", "#2b3d28", "#d3f56b"]}
          background="#eef4d9"
          source="reviews-cta"
        >
          <p className="cs-contacts">
            <Link href="/courses">Все курсы</Link>
          </p>
        </StudioFinal>
      </div>
    </main>
  );
}
