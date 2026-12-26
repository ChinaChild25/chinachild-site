"use client";

import { prepareLeadMeasurement, flushMeasurementWithdrawals } from "@/lib/analytics/measurement-withdrawal-browser";

import { getLeadPageContext } from "@/lib/attribution/browser";

import { useId, useRef, useState } from "react";
import { InvisibleSmartCaptcha } from "@yandex/smart-captcha";
import { trackLeadSubmitted } from "@/lib/analytics";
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
  normalizePhone,
} from "@/lib/leads/contact-validation";
import {
  beginLeadSubmission,
  leadSubmissionIdentity,
  releaseLeadSubmission,
} from "@/lib/leads/submission-gate";
import { CONTACT_PHONE, CONTACT_PHONE_TEL } from "@/lib/site-config";
import type { HskTestLevel } from "@/lib/hsk-test/types";
import Field from "@/components/forms/Field";

type Props = {
  level: HskTestLevel;
  recommendedLevel: HskTestLevel;
  score: number;
};

type Status = "idle" | "submitting" | "success" | "error";

/**
 * Inline lead capture shown on the result page — a gentle, non-modal ask
 * that "куратор" calls back and helps pick a course. Posts to the same
 * /api/contact endpoint as the rest of the site; source is tagged with
 * the recommended level so leads from this funnel are identifiable.
 */
export default function HskTestLeadInline({
  level,
  recommendedLevel,
  score,
}: Props) {
  const submissionGate = useRef(false);
  const formRef = useRef<HTMLFormElement>(null);
  const captchaToken = useRef("");
  const [captchaVisible, setCaptchaVisible] = useState(false);
  const [captchaResetKey, setCaptchaResetKey] = useState(0);
  const smartCaptchaSiteKey = process.env.NEXT_PUBLIC_YANDEX_SMARTCAPTCHA_SITE_KEY?.trim();
  const nameId = useId();
  const phoneId = useId();
  const submissionId = useRef<{ id: string; signature: string } | null>(null);
  const [status, setStatus] = useState<Status>("idle");
  const [error, setError] = useState<string | null>(null);
  const [messengerLinks, setMessengerLinks] = useState<ApplicationMessengerLinks | null>(null);
  const [formStartedAt] = useState(() => Date.now());


  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!beginLeadSubmission(submissionGate)) return;
    const form = event.currentTarget;
    const fd = new FormData(form);
    const consent = fd.get("consent_pd") === "on";
    if (!consent) {
      releaseLeadSubmission(submissionGate);
      setStatus("error");
      setError(PD_CONSENT_REQUIRED_MESSAGE);
      return;
    }
    const consentMarketing = fd.get("consent_marketing") === "on";
    const normalizedPhone = normalizePhone(String(fd.get("phone") ?? ""));
    if (!normalizedPhone) {
      releaseLeadSubmission(submissionGate);
      setStatus("error");
      setError("Укажите корректный номер телефона.");
      return;
    }

    // The shared contact endpoint requires a single-use CAPTCHA token in production.
    // Re-enter through the form after verification so consent/phone are read again.
    if (smartCaptchaSiteKey && !captchaToken.current) {
      releaseLeadSubmission(submissionGate);
      setError(null);
      setCaptchaVisible(true);
      return;
    }
    const verifiedToken = captchaToken.current;
    captchaToken.current = "";
    setCaptchaVisible(false);

    const payload = {
      submission_id: "",
      smart_token: verifiedToken,
      ...getLeadPageContext(`hsk-test-result-level-${recommendedLevel}`, typeof window === "undefined" ? "" : window.location.pathname),
      name: String(fd.get("name") ?? ""),
      phone: normalizedPhone,
      email: "",
      course: "hsk-preparation",
      call_time: "",
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone,
      message: `HSK-тест: выбран HSK ${level}, балл ${score}%, рекомендован HSK ${recommendedLevel}`,
      consent_pd: consent,
      consent_marketing: consentMarketing,
      company: "",
      website: "",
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
        messengers?: unknown;
      };
      if (!res.ok || !isPersistedLeadResponse(data)) {
        setCaptchaResetKey((key) => key + 1);
        releaseLeadSubmission(submissionGate);
        setStatus("error");
        setError(data.error ?? "Что-то пошло не так. Попробуйте ещё раз.");
        return;
      }
      setMessengerLinks(parseApplicationMessengerLinks(data.messengers));
      setStatus("success");
      trackLeadSubmitted({
        leadId: data.id,
        course: payload.course,
        source: payload.source_page,
      });
    } catch (err) {
      setCaptchaResetKey((key) => key + 1);
      releaseLeadSubmission(submissionGate);
      setStatus("error");
      setError(
        err instanceof Error
          ? `Сетевая ошибка: ${err.message}`
          : "Сетевая ошибка. Проверьте соединение.",
      );
    }
  }

  if (status === "success") {
    return (
      <div className="card-block card-lime-soft hsk-test-lead-inline">
        <div className="hsk-test-lead-inline-success">
          <h2 className="text-[1.5rem] font-medium leading-[1.2] text-[#1b1b1b] sm:text-[1.875rem]">
            Спасибо! Заявка принята.
          </h2>
          <p className="mt-3 max-w-[520px] text-base leading-[1.55] text-[#4b4b4b]">
            Ежедневно с 09:00 до 21:00 МСК обычно отвечаем в течение 1–2 часов
            и подсказываем, с какой группы на HSK&nbsp;{recommendedLevel} начать.
          </p>
          {messengerLinks ? (
            <div className="mt-5">
              <LeadMessengerStep links={messengerLinks} />
            </div>
          ) : (
            <p className="mt-4 text-sm leading-[1.5] text-[#4b4b4b]">
              Хотите быстрее?{" "}
              <a
                href={`tel:${CONTACT_PHONE_TEL}`}
                className="underline underline-offset-4"
              >
                Позвонить {CONTACT_PHONE}
              </a>
            </p>
          )}
        </div>
      </div>
    );
  }

  return (
    <div className="card-block card-cream hsk-test-lead-inline">
      <div className="grid gap-6 lg:grid-cols-[1.2fr_1fr] lg:items-center">
        <div>
          <h2 className="text-[1.5rem] font-medium leading-[1.2] text-[#1b1b1b] sm:text-[1.875rem]">
            Хотите консультацию по курсу HSK&nbsp;{recommendedLevel}?
          </h2>
          <p className="mt-3 max-w-[480px] text-base leading-[1.55] text-[#4b4b4b]">
            Оставьте телефон — куратор перезвонит в удобное время, расскажет про
            группы, расписание и стоимость с налоговым вычетом 13%.
          </p>
        </div>
        <form
          ref={formRef}
          onSubmit={handleSubmit}
          noValidate
          className="hsk-test-lead-form lead-fields"
          aria-busy={status === "submitting"}
        >
          <Field id={nameId} label="Ваше имя" required>
            <input
              id={nameId}
              type="text"
              name="name"
              required
              autoComplete="name"
              placeholder="Например, Анна"
              className="lead-input"
            />
          </Field>
          <Field id={phoneId} label="Телефон" required>
            <input
              id={phoneId}
              type="tel"
              name="phone"
              required
              autoComplete="tel"
              placeholder="+7 999 000 00 00"
              inputMode="tel"
              maxLength={25}
              className="lead-input"
              onChange={() => {
                if (error) setError(null);
              }}
              onBlur={(event) => {
                event.target.value = formatPhoneInput(event.target.value);
              }}
            />
          </Field>
          <label className="hsk-test-lead-consent">
            <input type="checkbox" name="consent_pd" />
            <span>
              <PdConsentLabelText />
            </span>
          </label>
          <label className="hsk-test-lead-consent">
            <input type="checkbox" name="consent_marketing" />
            <span>
              <MarketingConsentLabelText />
            </span>
          </label>
          {smartCaptchaSiteKey ? (
            <InvisibleSmartCaptcha
              key={captchaResetKey}
              sitekey={smartCaptchaSiteKey}
              visible={captchaVisible}
              language="ru"
              onSuccess={(token) => {
                captchaToken.current = token;
                setCaptchaVisible(false);
                formRef.current?.requestSubmit();
              }}
              onChallengeHidden={() => setCaptchaVisible(false)}
              onTokenExpired={() => { captchaToken.current = ""; }}
              onNetworkError={() => {
                setCaptchaVisible(false);
                setCaptchaResetKey((key) => key + 1);
                setStatus("error");
                setError("Не удалось проверить CAPTCHA. Попробуйте ещё раз.");
              }}
              onJavascriptError={() => {
                setCaptchaVisible(false);
                setStatus("error");
                setError("Не удалось загрузить CAPTCHA. Обновите страницу.");
              }}
            />
          ) : null}
          {error ? (
            <p role="alert" className="hsk-test-lead-error">
              {error}
            </p>
          ) : null}
          <button
            type="submit"
            className="hsk-test-next hsk-test-lead-submit"
            disabled={status === "submitting"}
          >
            {status === "submitting" ? "Отправляем…" : "Жду звонок"}
          </button>
        </form>
      </div>
    </div>
  );
}
