import { YANDEX_BUSINESS_REVIEWS_URL } from "@/lib/site-config";
import { getReviewYandexUrl, type Review } from "@/lib/site-data";

/** Отзывы крупной цитатой со ссылкой на источник. */
export default function Quotes({ title, items }: { title: string; items: readonly Review[] }) {
  if (items.length === 0) return null;
  return (
    <section>
      <h2 className="cs-vh">{title}</h2>
      <div className="cs-quotes">
        {items.map((review) => {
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
  );
}
