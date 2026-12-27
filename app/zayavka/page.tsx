import type { Metadata } from "next";
import Breadcrumbs from "@/components/layout/Breadcrumbs";
import LeadForm from "@/components/forms/LeadForm";
import { glue } from "@/components/studio/glue";
import "@/components/studio/studio.css";
import s from "@/components/studio/request.module.css";
import { buildMetadata } from "@/lib/metadata";
import { CONTACT_EMAIL, CONTACT_PHONE, CONTACT_PHONE_TEL } from "@/lib/site-config";

export const metadata: Metadata = {
  ...buildMetadata({
    title: "Оставить заявку — ChinaChild",
    description:
      "Оставьте заявку в ChinaChild. Обрабатываем заявки ежедневно с 09:00 до 21:00 МСК и обычно отвечаем в течение 1–2 часов в этот период.",
    path: "/zayavka",
    canonicalPath: "/free-trial",
    keywords: [
      "записаться на китайский",
      "ChinaChild заявка",
      "консультация по курсу китайского",
    ],
  }),
  robots: {
    index: false,
    follow: true,
    googleBot: {
      index: false,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
};

/** Часы, когда отвечаем на заявки, МСК. */
const OPEN = { from: 9, to: 21 };

export default function ZayavkaPage() {
  return (
    <main>
      <Breadcrumbs
        items={[
          { name: "Главная", path: "/" },
          { name: "Оставить заявку", path: "/zayavka" },
        ]}
      />

      <div className="cs">
        <section className={s.request}>
          <div className={`cs-block ${s.call}`}>
            <h1>{glue("Оставьте заявку — обычно отвечаем в течение 1–2 часов")}</h1>
            <p className="cs-lead">
              Расскажите, что вас интересует&nbsp;— мы подберём формат обучения, расскажем о ценах,
              расписании и программе. Бесплатная консультация без обязательств.
            </p>
            <div className={s.phone}>
              <p className={s.contacts}>
                <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a>
                <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
              </p>
              {/* 喂 — так в Китае отвечают на звонок. */}
              <div className={s.hello} aria-hidden="true">
                <b lang="zh">喂</b>
                <span>wéi, алло</span>
              </div>
            </div>
            <div className={s.day} aria-hidden="true">
              {Array.from({ length: 24 }, (_, hour) => (
                <i key={hour} data-open={hour >= OPEN.from && hour < OPEN.to} />
              ))}
              <span style={{ gridColumn: OPEN.from + 1 }}>09:00</span>
              <span style={{ gridColumn: OPEN.to + 1 }}>21:00</span>
            </div>
            <p className={s.hours}>
              Заявки обрабатываем ежедневно с 09:00 до 21:00 МСК. На заявки, поступившие ночью,
              отвечаем с начала следующего рабочего периода.
            </p>
          </div>
          <div className={`cs-block cs-on ${s.form}`}>
            <LeadForm source="zayavka-page" />
          </div>
        </section>
      </div>
    </main>
  );
}
