"use client";

import { useEffect, useRef } from "react";
import {
  Goals,
  trackEducationOfferEvent,
  type EducationOfferAnalyticsContext,
} from "@/lib/analytics";
import { useConsent } from "@/lib/consent/context";

export default function EducationOfferTracker({
  context,
}: {
  context: EducationOfferAnalyticsContext;
}) {
  const tracked = useRef(false);
  const { consent } = useConsent();
  const allowed = consent?.analytics === true;

  useEffect(() => {
    // Before consent nothing is sent, so the view does not count as sent either.
    if (!allowed || tracked.current) return;
    tracked.current = true;
    trackEducationOfferEvent(Goals.EDUCATION_OFFER_VIEW, context);
  }, [allowed, context]);

  return null;
}
