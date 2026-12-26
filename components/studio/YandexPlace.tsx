import { YANDEX_BUSINESS_PROFILE_URL, YANDEX_BUSINESS_REVIEWS_URL } from "@/lib/site-config";
import s from "./blocks.module.css";

export const YANDEX_RATING = "4,8";
export const YANDEX_REVIEW_COUNT = 9;

const YANDEX_SHORT_URL = "https://yandex.ru/maps/-/CPDQBLKT";

// Центр — Москва: сначала долгота, потом широта, как ждёт виджет Яндекса.
const MAP_IFRAME_SRC =
  "https://yandex.ru/map-widget/v1/org/kursy_kitayskogo_yazyka_onlayn/129397906214/?ll=37.6173%2C55.7558&z=11&utm_source=share";

/** Школа на Яндекс Картах: оценка, ссылки на карточку и сама карта. */
export default function YandexPlace() {
  return (
    <section id="yandex" className={s.place}>
      <div>
        <h2>ChinaChild на Яндекс.Картах</h2>
        <p className="cs-lead" style={{ marginTop: 22 }}>
          Школа зарегистрирована в Яндекс.Бизнесе как «Курсы китайского языка онлайн»&nbsp;— Москва.
        </p>
        <p className={s.rating}>
          <b>{YANDEX_RATING}</b>
          <span>
            {YANDEX_REVIEW_COUNT} отзывов
            <br />
            на Яндексе
          </span>
        </p>
        <div className="cs-actions">
          <a href={YANDEX_SHORT_URL} target="_blank" rel="noopener noreferrer nofollow" className="cs-btn">
            Открыть в Яндекс.Картах
          </a>
          <a
            href={YANDEX_BUSINESS_REVIEWS_URL}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="cs-link"
          >
            Оставить отзыв
          </a>
          <a
            href={YANDEX_BUSINESS_PROFILE_URL}
            target="_blank"
            rel="noopener noreferrer nofollow"
            className="cs-link"
          >
            Карточка школы
          </a>
        </div>
      </div>
      <iframe
        src={MAP_IFRAME_SRC}
        title="Карта: ChinaChild — курсы китайского языка онлайн, Москва"
        loading="lazy"
        allowFullScreen
      />
    </section>
  );
}
