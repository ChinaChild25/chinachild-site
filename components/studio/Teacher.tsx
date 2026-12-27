import CertificateGallery from "@/components/content/CertificateGallery";
import type { Teacher, TeacherCertificate } from "@/lib/site-data";
import { glue } from "./glue";
import { toneStyle, type ToneName } from "./tones";
import s from "./teacher.module.css";

/** «2012–2016 — Институт, бакалавр»: годы отдельно от места учёбы. */
function splitYears(item: string): [years: string | null, place: string] {
  const [years, ...rest] = item.split(" — ");
  return rest.length > 0 ? [years, rest.join(" — ")] : [null, item];
}

/** Личная страница преподавателя: всё, что ниже шапки, кроме статей и формы. */
export function TeacherStory({
  teacher,
  story,
  certificates,
  tone,
}: {
  teacher: Teacher;
  story: readonly string[];
  certificates: TeacherCertificate[];
  tone: ToneName;
}) {
  const education = teacher.educationTimeline ?? [];
  const worksWith = teacher.worksWith ?? [];
  const knowsAbout = teacher.knowsAbout ?? [];

  return (
    <>
      <section className={`cs-block ${s.story}`} style={toneStyle(tone)}>
        <div>
          <h2>О преподавателе</h2>
          {story.map((paragraph) => (
            <p key={paragraph} itemProp="description">
              {glue(paragraph)}
            </p>
          ))}
        </div>
        <div>
          <h2>Образование</h2>
          {education.length > 0 ? (
            <ol>
              {education.map((item) => {
                const [years, place] = splitYears(item);
                return (
                  <li key={item} itemProp="alumniOf">
                    {years ? (
                      <>
                        <b>{years}</b>
                        <span className="cs-vh"> — </span>
                      </>
                    ) : null}
                    {place}
                  </li>
                );
              })}
            </ol>
          ) : (
            <p>{teacher.alumniOf}</p>
          )}
          <i lang="zh" aria-hidden="true">
            师
          </i>
        </div>
      </section>

      {worksWith.length > 0 || knowsAbout.length > 0 ? (
        <section className={s.focus} style={toneStyle(tone)}>
          {worksWith.length > 0 ? (
            <div className={s.with}>
              <h2>С кем работает</h2>
              <ul>
                {worksWith.map((item) => (
                  <li key={item}>{glue(item)}</li>
                ))}
              </ul>
            </div>
          ) : null}
          {knowsAbout.length > 0 ? (
            <div>
              <h2>Специализация</h2>
              <ul className={s.topics}>
                {knowsAbout.map((topic) => (
                  <li key={topic} itemProp="knowsAbout">
                    {topic}
                  </li>
                ))}
              </ul>
            </div>
          ) : null}
        </section>
      ) : null}

      {certificates.length > 0 ? (
        <section className={s.docs}>
          <div>
            <h2>Документы и сертификаты</h2>
            <p>
              Сканы дипломов и международных сертификатов HSK — для прозрачности квалификации
              преподавателя.
            </p>
          </div>
          <CertificateGallery items={certificates} />
        </section>
      ) : null}
    </>
  );
}
