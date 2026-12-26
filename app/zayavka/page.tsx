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
          <div>
            <h1>{glue("Оставьте заявку — обычно отвечаем в течение 1–2 часов")}</h1>
            <p className="cs-lead">
              Расскажите, что вас интересует&nbsp;— мы подберём формат обучения, расскажем о ценах,
              расписании и программе. Бесплатная консультация без обязательств.
            </p>
            <p className={s.contacts}>
              <a href={`tel:${CONTACT_PHONE_TEL}`}>{CONTACT_PHONE}</a>
              <a href={`mailto:${CONTACT_EMAIL}`}>{CONTACT_EMAIL}</a>
            </p>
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
