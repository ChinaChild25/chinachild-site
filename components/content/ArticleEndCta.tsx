import Link from "next/link";
import LeadModal from "@/components/forms/LeadModal";
import s from "./article.module.css";

/**
 * Блок заявки рядом со статьёй, на телефоне — после текста.
 *
 * До сентября 2026 у страницы статьи не было ни одного пути к заявке: ни формы,
 * ни ссылки на тест, ни похожих материалов. Блог давал 69% органики и 0,113%
 * конверсии против 0,699% у остального сайта.
 *
 * Экзаменационные статьи ведут на бесплатный тест уровня: он самый вовлекающий
 * элемент сайта (89% дошедших до результата), но из блога в него приходило
 * меньше половины процента читателей.
 */
type ArticleEndCtaProps = {
  slug: string;
  category: string;
};

const EXAM_CATEGORIES = new Set(["Экзамены", "HSK"]);

export default function ArticleEndCta({ slug, category }: ArticleEndCtaProps) {
  const examOriented = EXAM_CATEGORIES.has(category);

  const title = examOriented
    ? "Узнайте свой уровень и получите план подготовки"
    : "Не уверены, с чего начать?";

  const body = examOriented
    ? "Пройдите бесплатный тест — он определит уровень по шкале HSK за 15 минут. Куратор разберёт результат и подберёт программу под вашу цель и срок."
    : "Методист разберёт вашу цель, определит текущий уровень и подберёт программу и преподавателя. Бесплатно и без обязательств.";

  return (
    <aside className={s.offer}>
      <h2>{title}</h2>
      <p>{body}</p>
      <div>
        <LeadModal
          triggerClassName={s.action}
          source={`blog-${slug}`}
          defaultCourse={examOriented ? "hsk-preparation" : ""}
          ariaLabel="Записаться на бесплатный пробный урок"
          suppressFloatingCta
        >
          Пробный урок
        </LeadModal>
        <Link
          href={examOriented ? "/chinese/hsk-test" : "/courses"}
          className={s.action}
          aria-label={examOriented ? "Пройти бесплатный тест" : "Курсы китайского языка"}
        >
          {examOriented ? "Тест HSK" : "Все курсы"}
        </Link>
      </div>
    </aside>
  );
}
