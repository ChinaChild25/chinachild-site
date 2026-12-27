import type { ReactNode } from "react";
import Link from "next/link";
import { LICENSE_DETAILS } from "@/lib/site-config";
import { Phone } from "./Devices";
import LicenseFolder, { type FolderAngle } from "./LicenseFolder";
import { glue } from "./glue";
import { Icon } from "./Studio";
import type { IconName } from "./icons";
import { toneStyle, type ToneName } from "./tones";
import s from "./brief.module.css";

/**
 * «Коротко о курсе»: цена, лицензия и приложение плитками с настоящими
 * документом и экраном, остальное одной строкой под ними.
 */
export default function Brief({
  id,
  title,
  prices,
  priceText,
  action,
  items,
  tone,
  folder,
}: {
  id: string;
  title: string;
  /** Формат и его цена. Пусто, если цену считают под заявку. */
  prices: readonly (readonly [format: string, price: string])[];
  priceText: string;
  action: ReactNode;
  items: readonly { icon: IconName; term: string; value: string }[];
  tone: ToneName;
  /** Ракурс папки с лицензией: на соседних курсах разный. */
  folder: FolderAngle;
}) {
  return (
    <section aria-labelledby={id} className={s.brief} style={toneStyle(tone)}>
      <h2 id={id}>{title}</h2>
      <div className={s.tiles}>
        <div className={s.price}>
          <h3>Цена</h3>
          {prices.length > 0 ? (
            <ul>
              {prices.map(([format, price]) => (
                <li key={format}>
                  <b>{price}</b>
                  {format}
                </li>
              ))}
            </ul>
          ) : null}
          <div className={s.action}>
            <p>{glue(priceText)}</p>
            {action}
          </div>
        </div>
        <div className={`cs-tile ${s.license}`}>
          <h3>
            <Link href="/license" className="cs-go">
              Лицензия
            </Link>
          </h3>
          <p>
            № {LICENSE_DETAILS.registrationNumber}. Документы для&nbsp;налогового вычета выдаём
          </p>
          <LicenseFolder angle={folder} sizes="(max-width: 760px) 560px, 760px" />
        </div>
        <div className={`cs-tile ${s.phone}`}>
          <h3>
            <Link href="/app" className="cs-go">
              Платформа и приложение
            </Link>
          </h3>
          <p>
            Уроки в браузере без Zoom, отчёты и тренажёры. Для&nbsp;iPhone и Android бесплатно ученикам
            от&nbsp;13&nbsp;лет с оплаченным курсом
          </p>
          <Phone screen="cards" sizes="230px" />
        </div>
      </div>
      <dl>
        {items.map((item) => (
          <div key={item.term}>
            <span aria-hidden="true">
              <Icon name={item.icon} />
            </span>
            <dt>{item.term}</dt>
            <dd>{glue(item.value)}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
