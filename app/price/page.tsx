import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import PageHero from "@/components/layout/PageHero";
import PricingSection from "@/components/sections/PricingSection";
import FAQSection from "@/components/sections/FAQSection";
import TaxDeductionCalculator from "@/components/calculators/TaxDeductionCalculator";
import { COURSE_PACKAGES, lessonPriceLabel } from "@/lib/course-packages";
import { buildMetadata } from "@/lib/metadata";
import { faqs, type FaqItem } from "@/lib/site-data";

export const metadata: Metadata = buildMetadata({
  title: "Цены на курсы китайского языка ChinaChild — тарифы и оплата",
  description:
    `Цены на курсы китайского языка: самостоятельно ${COURSE_PACKAGES.introduction.priceLabel}, мини-группа ${COURSE_PACKAGES.group.priceLabel}, индивидуально от ${COURSE_PACKAGES.individual.priceLabel} за ${COURSE_PACKAGES.individual.lessonCount} занятий. Без подписки, пробный урок бесплатно.`,
  path: "/price",
  keywords: [
    "цены на курсы китайского",
    "сколько стоят курсы китайского языка",
    "стоимость HSK",
    "сколько стоит выучить китайский",
    "цена занятий с репетитором китайского",
    "тарифы школы китайского",
  ],
});

const { introduction, group, individual } = COURSE_PACKAGES;

const pricingFaqs: FaqItem[] = [
  ...faqs.filter((f) => /стоимост|оплат|вычет|цен/i.test(f.question + f.answer)),
  {
    question: "Сколько стоит один урок китайского языка?",
    answer: `В мини-группе — около ${lessonPriceLabel("group")} за занятие, индивидуально — от ${lessonPriceLabel("individual")} за 60 минут. Самостоятельный урок обходится примерно в ${lessonPriceLabel("introduction")}: ${introduction.priceLabel} за ${introduction.lessonCount} урока.`,
  },
  {
    question: "Что дешевле: курсы в группе или репетитор?",
    answer: `Группа: ${group.lessonCount} занятий стоят ${group.priceLabel}, индивидуальный модуль из ${individual.lessonCount} занятий — от ${individual.priceLabel}. В группе до 5 человек темп общий, зато есть с кем практиковать диалоги. С репетитором программа и расписание строятся под вас.`,
  },
  {
    question: "Почему у индивидуальных занятий цена «от»?",
    answer: `${individual.priceLabel} — это модуль с русскоязычным преподавателем. С преподавателем-носителем, при сжатых сроках или особой цели занятия стоят дороже. Точную сумму называем до начала курса и закрепляем в договоре.`,
  },
  {
    question: "Нужно ли платить за весь курс китайского сразу?",
    answer:
      "Нет. Вы оплачиваете один модуль, а после него решаете, продолжать ли. Подписки и автоматического списания нет. До оплаты можно прийти на бесплатный пробный урок.",
  },
];

export default function PricePage() {
  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Цены", path: "/price" },
        ]}
      />
      <PageHero
        eyebrow="Цены и тарифы"
        title="Сколько стоит обучение китайскому в ChinaChild"
        description="Обучение проходит последовательными модулями. Один индивидуальный модуль стоит 17 990 ₽, рассчитан на месяц и включает 8 занятий по 60 минут. После него можно продолжить обучение, отдельно оплатив следующий модуль. Автоматического списания и обязательной покупки нет."
        primaryCta={{ label: "Записаться на пробное", modal: true }}
        secondaryCta={{ label: "Все курсы", href: "/courses" }}
        illustration="/heroes/price.webp"
        illustrationAlt="Цены на курсы китайского языка: фиолетовый ценник"
        illustrationWidth={1254}
        illustrationHeight={1254}
      />

      <PricingSection />

      <section className="page-shell-wide section-space">
        <div className="section-head-center mx-auto max-w-3xl">
          <h2 className="section-title">Посчитайте свой налоговый вычет</h2>
          <p className="section-description">
            Школа лицензирована Департаментом образования Москвы — обучение
            попадает под социальный вычет по ст. 219 НК&nbsp;РФ. Двигайте ползунок
            и смотрите предварительный расчёт. Фактическая сумма зависит от права
            на вычет, уплаченного НДФЛ и установленных законом лимитов.
          </p>
        </div>
        <div className="mt-10 sm:mt-14">
          <TaxDeductionCalculator />
        </div>
      </section>

      <FAQSection
        id="price-faq"
        title="О ценах и оплате"
        description="Если вашего вопроса нет — позвоните или оставьте заявку. Заявки обрабатываем ежедневно с 09:00 до 21:00 МСК, обычно отвечаем в течение 1–2 часов в этот период."
        items={pricingFaqs}
        schemaId="price-faq-schema"
      />
    </main>
  );
}
