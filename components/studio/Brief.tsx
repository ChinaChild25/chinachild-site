import type { ReactNode } from "react";
import Image from "next/image";
import Link from "next/link";
import { LICENSE_DETAILS } from "@/lib/site-config";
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
}: {
  id: string;
  title: string;
  /** Формат и его цена. Пусто, если цену считают под заявку. */
  prices: readonly (readonly [format: string, price: string])[];
  priceText: string;
  action: ReactNode;
  items: readonly { icon: IconName; term: string; value: string }[];
  tone: ToneName;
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
        <div className={s.license}>
          <h3>
            <Link href="/license">Лицензия</Link>
          </h3>
          <p>
            № {LICENSE_DETAILS.registrationNumber}. Документы для&nbsp;налогового вычета выдаём
          </p>
          <Image
            src="/license/license-scan.webp"
            alt="Выписка из реестра лицензий"
            width={800}
            height={1132}
            sizes="(max-width: 760px) 70vw, 340px"
          />
        </div>
        <div className={s.phone}>
          <h3>
            <Link href="/app">Платформа и приложение</Link>
          </h3>
          <p>
            Уроки в браузере без Zoom, записи и тренажёры. Для&nbsp;iPhone и Android бесплатно ученикам
            от&nbsp;13&nbsp;лет с оплаченным курсом
          </p>
          <div>
            <Image
              src="/studio/app-cards.webp"
              alt="Карточка слова «кофе» в приложении ChinaChild"
              width={505}
              height={1007}
              sizes="(max-width: 760px) 50vw, 250px"
            />
          </div>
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
