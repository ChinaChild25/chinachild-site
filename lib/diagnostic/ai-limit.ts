import "server-only";

import { checkRateLimit, hashIp } from "@/lib/leads/rate-limit";

/** A full test with a talk to the tutor takes far fewer; more is a script spending the paid quota. */
const AI_REQUESTS_PER_HOUR = 60;

/** Every request here is a paid model call, and the pages are open to anyone. */
export async function aiRequestAllowed(request: Request): Promise<boolean> {
  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "unknown";
  return (await checkRateLimit(hashIp(`ai:${ip}`), AI_REQUESTS_PER_HOUR)).allowed;
}
