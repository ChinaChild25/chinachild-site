import type { ReactNode } from "react";
import LeadModal from "@/components/forms/LeadModal";
import type { EducationOfferAnalyticsContext } from "@/lib/analytics";

export type LeadContext = {
  /** Откуда заявка: пишется в карточку лида. */
  source: string;
  course?: string;
  offerContext?: EducationOfferAnalyticsContext;
};

export function TrialButton({
  source,
  course,
  offerContext,
  light,
  children = "Записаться на пробный",
}: LeadContext & { light?: boolean; children?: ReactNode }) {
  return (
    <LeadModal
      triggerClassName={light ? "cs-btn cs-btn-w" : "cs-btn"}
      source={source}
      defaultCourse={course}
      offerContext={offerContext}
      suppressFloatingCta
    >
      {children}
    </LeadModal>
  );
}
