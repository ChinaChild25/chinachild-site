"use client";

import { prepareLeadMeasurement, flushMeasurementWithdrawals } from "@/lib/analytics/measurement-withdrawal-browser";

import { getLeadPageContext } from "@/lib/attribution/browser";

import { SmartCaptcha } from "@yandex/smart-captcha";
import { useEffect, useId, useRef, useState, type ComponentProps, type RefObject } from "react";
import {
  Goals,
  trackEducationOfferEvent,
  trackLeadSubmitted,
  type EducationOfferAnalyticsContext,
} from "@/lib/analytics";
import {
  getCachedYandexClientId,
} from "@/lib/analytics/yandex-client-id";
import {
  MarketingConsentLabelText,
  PD_CONSENT_REQUIRED_MESSAGE,
  PdConsentLabelText,
} from "@/lib/legal/consent-copy";
import { isPersistedLeadResponse } from "@/lib/leads/contact-response";
import {
  parseApplicationMessengerLinks,
  type ApplicationMessengerLinks,
} from "@/lib/leads/application-messenger-links";
import LeadMessengerStep from "@/components/forms/LeadMessengerStep";
import {
  formatPhoneInput,
  normalizeEmail,
  normalizePhone,
} from "@/lib/leads/contact-validation";
import {
  beginLeadSubmission,
  leadSubmissionIdentity,
  releaseLeadSubmission,
} from "@/lib/leads/submission-gate";
import {
  CONTACT_EMAIL,
  CONTACT_PHONE,
  CONTACT_PHONE_TEL,
  LEAD_RESPONSE_FULL,
  LEAD_RESPONSE_HOURS,
} from "@/lib/site-config";
import Field from "./Field";

// Reads the current theme from `<html data-theme="…">` and subscribes to
// changes so the captcha widget re-renders with the matching colour scheme
// when the user toggles the site theme. Blocks marked `cs-on` stay light in
// both themes, so the widget inside them stays light too.
function useSiteTheme(form: RefObject<HTMLFormElement | null>): "light" | "dark" {
  const [theme, setTheme] = useState<"light" | "dark">("light");

  useEffect(() => {
    const root = document.documentElement;
    const read = () =>
      setTheme(
        root.getAttribute("data-theme") === "dark" && !form.current?.closest(".cs-on")
          ? "dark"
          : "light",
      );
    read();
    const observer = new MutationObserver(read);
    observer.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => observer.disconnect();
  }, [form]);

  return theme;
}

const COURSE_OPTIONS = [
  { value: "", label: "Пока не знаю" },
  { value: "online-chinese", label: "Онлайн-курс с нуля (HSK 1–2)" },
  { value: "hsk-preparation", label: "Подготовка к HSK" },
  { value: "chinese-for-adults", label: "Китайский для взрослых" },
  { value: "chinese-for-kids", label: "Китайский для детей от 7 лет" },
  { value: "business-chinese", label: "Бизнес-китайский" },
  { value: "consultation", label: "Просто проконсультироваться" },
] as const;

type Status = "idle" | "submitting" | "success" | "error";
type FieldError = { field?: string; message: string };

export type LeadFormProps = {
  defaultCourse?: string;
  source?: string;
  compact?: boolean;
  offerContext?: EducationOfferAnalyticsContext;
  /** Имя, телефон и согласие: форма в конце страницы. Остальное спросит менеджер. */
  short?: boolean;
  /** Галочка согласия на рекламу; в короткой форме её по умолчанию нет. */
  marketing?: boolean;
  /** Текст кнопки, если это не запись на пробный. */
  submitLabel?: string;
  /** Что выбрано рядом с короткой формой (цель занятий) — уходит в комментарий. */
  note?: string;
};

/** Галочка согласия: квадрат заливается, штрих прорисовывается. Движение живёт в стилях. */
function LeadCheck(input: ComponentProps<"input">) {
  return (
    <span className="lead-check">
      <input {...input} type="checkbox" className="lead-checkbox-input" />
      <svg viewBox="0 0 24 24" aria-hidden="true">
        <path d="M5 13l4 4L19 7" pathLength="1" />
      </svg>
    </span>
  );
}

export default function LeadForm({
  defaultCourse,
  source,
  compact,
  offerContext,
  short = false,
  marketing = !short,
  submitLabel,
  note = "",
}: LeadFormProps) {
  const nameId = useId();
  const phoneId = useId();
  const emailId = useId();
  const courseId = useId();
  const timeId = useId();
  const messageId = useId();
  const consentId = useId();
  const marketingId = useId();
  const honeypotId = useId();
  const websiteHoneypotId = useId();
  const submissionGate = useRef(false);
  const submissionId = useRef<{ id: string; signature: string } | null>(null);
  const formStartTracked = useRef(false);

  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<FieldError | null>(null);
  const [pageHref, setPageHref] = useState<string>("");
  const [formStartedAt, setFormStartedAt] = useState<number>(() => Date.now());
  const [captchaToken, setCaptchaToken] = useState<string>("");
  const [captchaResetKey, setCaptchaResetKey] = useState<number>(0);
  const [messengerLinks, setMessengerLinks] = useState<ApplicationMessengerLinks | null>(null);
  // Короткая форма лежит внизу страницы: капчу (~2 МБ) грузим, только когда к ней обратились.
  const [captchaWanted, setCaptchaWanted] = useState(!short);
  const formRef = useRef<HTMLFormElement>(null);
  const captchaTheme = useSiteTheme(formRef);

  useEffect(() => {
    if (typeof window !== "undefined") {
      setPageHref(window.location.pathname + window.location.search);
    }
  }, []);


  function resetCaptcha() {
    setCaptchaToken("");
    setCaptchaResetKey((k) => k + 1);
  }

  function handleFormFocus() {
    setCaptchaWanted(true);
    trackFormStart();
  }

  function trackFormStart() {
    if (!offerContext || formStartTracked.current) return;
    formStartTracked.current = true;
    trackEducationOfferEvent(Goals.EDUCATION_OFFER_FORM_START, {
      source: source ?? pageHref,
      course: defaultCourse,
      ...offerContext,
    });
  }

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!beginLeadSubmission(submissionGate)) return;

    // Capture the form node before awaiting fetch — React releases the
    // synthetic event after the handler returns, so event.currentTarget is
    // null by the time we'd otherwise call .reset() on it, which surfaced as
    // "Cannot read properties of null (reading 'reset')" after successful
    // submits.
    const form = event.currentTarget;
    const formData = new FormData(form);
    const consentPd = formData.get("consent_pd") === "on";
    if (!consentPd) {
      releaseLeadSubmission(submissionGate);
      setStatus("error");
      setError({
        field: "consent_pd",
        message: PD_CONSENT_REQUIRED_MESSAGE,
      });
      return;
    }

    const normalizedPhone = normalizePhone(String(formData.get("phone") ?? ""));
    if (!normalizedPhone) {
      releaseLeadSubmission(submissionGate);
      setStatus("error");
      setError({ field: "phone", message: "Укажите корректный номер телефона." });
      return;
    }

    const rawEmail = String(formData.get("email") ?? "").trim();
    const normalizedEmail = rawEmail ? normalizeEmail(rawEmail) : "";
    if (rawEmail && !normalizedEmail) {
      releaseLeadSubmission(submissionGate);
      setStatus("error");
      setError({ field: "email", message: "Укажите корректный email." });
      return;
    }

    const payload = {
      submission_id: "",
      ...getLeadPageContext(source ?? pageHref, pageHref),
      name: String(formData.get("name") ?? ""),
      phone: normalizedPhone,
      email: normalizedEmail,
      course: String(formData.get("course") ?? ""),
      call_time: String(formData.get("callTime") ?? ""),
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      message: String(formData.get("message") ?? ""),
      smart_token: captchaToken,
      consent_pd: consentPd,
      consent_marketing: formData.get("consent_marketing") === "on",
      company: String(formData.get("company") ?? ""), // honeypot
      website: String(formData.get("website") ?? ""), // honeypot
      form_started_at: String(formStartedAt),
      yandex_client_id: getCachedYandexClientId(),
    };

    payload.submission_id = leadSubmissionIdentity(submissionId, payload);
    setStatus("submitting");
    setError(null);

    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...payload, ...prepareLeadMeasurement(payload.submission_id) }),
      });
      void flushMeasurementWithdrawals();
      const data = (await res.json()) as {
        ok?: boolean;
        accepted?: boolean;
        persisted?: boolean;
        id?: string;
        error?: string;
        field?: string;
        messengers?: unknown;
      };
      if (!res.ok || !isPersistedLeadResponse(data)) {
        // A captcha answer works once; field errors are returned before it is checked.
        if (!data.field || data.field === "smart-token") resetCaptcha();
        releaseLeadSubmission(submissionGate);
        setStatus("error");
        setError({
          field: data.field,
          message: data.error ?? "Что-то пошло не так. Попробуйте ещё раз.",
        });
        return;
      }
      setMessengerLinks(parseApplicationMessengerLinks(data.messengers));
      setStatus("success");
      trackLeadSubmitted({
        leadId: data.id,
        course: payload.course,
        source: payload.source_page,
        offerContext,
      });
      form.reset();
      setFormStartedAt(Date.now());
      resetCaptcha();
    } catch (err) {
      resetCaptcha();
      releaseLeadSubmission(submissionGate);
      setStatus("error");
      setError({
        message:
          err instanceof Error
            ? `Сетевая ошибка: ${err.message}`
            : "Сетевая ошибка. Проверьте соединение.",
      });
    }
  }

  if (status === "success" && messengerLinks) {
    return (
      <div role="status" aria-live="polite" className="lead-success">
        <div className="lead-success-title">Заявка отправлена</div>
        <p className="lead-success-text">
          {LEAD_RESPONSE_FULL}
        </p>
        <LeadMessengerStep links={messengerLinks} />
      </div>
    );
  }

  if (status === "success") {
    return (
      <div role="status" aria-live="polite" className="lead-success">
        <div className="lead-success-title">Спасибо! Заявка принята.</div>
        <p className="lead-success-text">
          {LEAD_RESPONSE_FULL}
        </p>
        <div className="lead-success-actions">
          <a href={`tel:${CONTACT_PHONE_TEL}`} className="btn-pill btn-ink">
            Позвонить {CONTACT_PHONE}
          </a>
          <a href={`mailto:${CONTACT_EMAIL}`} className="btn-pill btn-white">
            {CONTACT_EMAIL}
          </a>
        </div>
      </div>
    );
  }

  const gap = compact ? "lead-form-compact" : "";
  const smartCaptchaSiteKey = process.env.NEXT_PUBLIC_YANDEX_SMARTCAPTCHA_SITE_KEY;

  return (
    <form
      ref={formRef}
      onSubmit={handleSubmit}
      noValidate
      className={`lead-form ${gap}`}
      aria-busy={status === "submitting"}
      onFocusCapture={handleFormFocus}
    >
      <Field id={nameId} label="Ваше имя" required>
        <input
          id={nameId}
          name="name"
          type="text"
          required
          minLength={2}
          maxLength={120}
          autoComplete="name"
          placeholder=" "
          className="lead-input"
          aria-invalid={error?.field === "name" || undefined}
        />
      </Field>

      <Field id={phoneId} label="Телефон" required>
        <input
          id={phoneId}
          name="phone"
          type="tel"
          required
          inputMode="tel"
          autoComplete="tel"
          maxLength={25}
          placeholder="+7 999 000 00 00"
          className="lead-input"
          onChange={() => {
            if (error?.field === "phone") setError(null);
          }}
          onBlur={(event) => {
            event.target.value = formatPhoneInput(event.target.value);
          }}
          aria-invalid={error?.field === "phone" || undefined}
        />
      </Field>

      {short ? (
        <>
          <input type="hidden" name="course" value={defaultCourse ?? ""} />
          <input type="hidden" name="message" value={note} />
        </>
      ) : (
        <>
          <Field id={emailId} label="Email">
            <input
              id={emailId}
              name="email"
              type="email"
              maxLength={200}
              autoComplete="email"
              placeholder=" "
              className="lead-input"
              onChange={() => {
                if (error?.field === "email") setError(null);
              }}
              onBlur={(event) => {
                event.target.value =
                  normalizeEmail(event.target.value) ?? event.target.value.trim();
              }}
              aria-invalid={error?.field === "email" || undefined}
            />
          </Field>

          <Field id={courseId} label="Что вас интересует">
            <select
              id={courseId}
              name="course"
              defaultValue={defaultCourse ?? ""}
              className="lead-input lead-select"
            >
              {COURSE_OPTIONS.map((opt) => (
                <option key={opt.value} value={opt.value}>
                  {opt.label}
                </option>
              ))}
            </select>
          </Field>

          <Field id={timeId} label="Удобное время для звонка">
            <input
              id={timeId}
              name="callTime"
              type="text"
              maxLength={120}
              placeholder={LEAD_RESPONSE_HOURS}
              className="lead-input"
            />
          </Field>

          <Field id={messageId} label="Комментарий">
            <textarea
              id={messageId}
              name="message"
              maxLength={2000}
              rows={3}
              placeholder=" "
              className="lead-input"
            />
          </Field>
        </>
      )}

      {/* Honeypot */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: "-9999px",
          width: "1px",
          height: "1px",
          overflow: "hidden",
        }}
      >
        <label htmlFor={honeypotId}>Компания (не заполнять)</label>
        <input id={honeypotId} name="company" type="text" tabIndex={-1} autoComplete="off" />
        <label htmlFor={websiteHoneypotId}>Сайт (не заполнять)</label>
        <input id={websiteHoneypotId} name="website" type="url" tabIndex={-1} autoComplete="off" />
      </div>

      {marketing ? (
        <label htmlFor={marketingId} className="lead-checkbox">
          <LeadCheck id={marketingId} name="consent_marketing" />
          <span>
            <MarketingConsentLabelText />
          </span>
        </label>
      ) : null}

      <label htmlFor={consentId} className="lead-checkbox">
        <LeadCheck
          id={consentId}
          name="consent_pd"
          required
          aria-invalid={error?.field === "consent_pd" || undefined}
        />
        <span>
          <PdConsentLabelText />
          <span className="lead-required">&nbsp;*</span>
        </span>
      </label>

      {smartCaptchaSiteKey && captchaWanted ? (
        <div className="lead-smart-captcha">
          <SmartCaptcha
            // Re-key on theme change so the iframe reloads with the new colour
            // scheme (Yandex applies `theme` only on initial mount).
            key={`${captchaResetKey}-${captchaTheme}`}
            sitekey={smartCaptchaSiteKey}
            onSuccess={setCaptchaToken}
            onTokenExpired={() => setCaptchaToken("")}
            theme={captchaTheme}
            language="ru"
          />
        </div>
      ) : null}

      {error && status === "error" ? (
        <div role="alert" className="lead-error">
          {error.message}
        </div>
      ) : null}

      <button
        type="submit"
        disabled={status === "submitting"}
        className="lead-submit"
      >
        {status === "submitting"
          ? "Отправляем…"
          : (submitLabel ?? (short ? "Записаться на пробный" : "Отправить"))}
      </button>
    </form>
  );
}
