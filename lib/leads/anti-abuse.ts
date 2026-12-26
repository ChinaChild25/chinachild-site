export type LeadAntiAbusePayload = {
  company?: unknown;
  website?: unknown;
  url?: unknown;
  fax?: unknown;
  form_started_at?: unknown;
};

export function isSpamPayload(
  body: LeadAntiAbusePayload,
  now = Date.now(),
): boolean {
  const honeypotValues = [body.company, body.website, body.url, body.fax];
  if (
    honeypotValues.some(
      (value) => typeof value === "string" && value.trim() !== "",
    )
  ) {
    return true;
  }

  if (typeof body.form_started_at === "string") {
    // The start comes from the visitor's clock. If that clock runs ahead, the age is negative and
    // says nothing about speed: such an application must not be lost.
    const age = now - Number(body.form_started_at);
    if (age >= 0 && age < 800) return true;
  }

  return false;
}
