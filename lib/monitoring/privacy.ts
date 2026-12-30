import type { ErrorEvent } from "@sentry/nextjs";

export const ERROR_DATA_COLLECTION = {
  userInfo: false, cookies: false, httpHeaders: false, httpBodies: [],
  urlQueryParams: false, graphQL: { document: false, variables: false },
  genAI: { inputs: false, outputs: false }, databaseQueryData: false,
  stackFrameVariables: false, frameContextLines: 0,
};

/** Only source-code locations are useful here; never retain request paths or queries. */
function frameFilename(value: unknown): string | undefined {
  if (typeof value !== "string") return undefined;
  const clean = value.split(/[?#]/, 1)[0];
  const next = clean.indexOf("/_next/");
  if (next >= 0 && /^\/_next\/static\/[a-zA-Z0-9_./%~-]+\.[cm]?js$/.test(clean.slice(next))) return clean.slice(next, next + 400);
  const bundled = clean.match(/(?:^|\/)(\.next\/(?:server|static)\/[^\s<>"'\\]+\.[cm]?js)$/);
  return bundled?.[1]?.slice(0, 400);
}

/** Class names are code identifiers (ChunkLoadError), never visitor data. */
const errorType = /^(?:(?:[A-Z][A-Za-z0-9]{0,60})?(?:Error|Exception)|UnhandledRejection)$/;

/** Fixed browser, bundler and React wording. Anything else is replaced: a message can carry visitor data. */
const safeMessages: ReadonlyArray<readonly [RegExp, string]> = [
  [/^(?:Failed to fetch|Load failed|NetworkError when attempting to fetch resource\.)(?: \([\w.:-]{1,253}\))?$/, "Request failed without an answer"],
  [/^Loading (?:CSS )?chunk [\w./()[\]@-]{1,120} failed/, "Loading chunk failed"],
  [/^Failed to load chunk /, "Loading chunk failed"],
  [/^An error occurred in the Server Components render\./, "Server Components render failed"],
  [/^Connection closed\.$/, "Connection closed"],
  [/^Object captured as promise rejection with keys: /, "Rejection with an object"],
  [/^Event `[A-Z][A-Za-z]{0,40}` \(type=[a-z]{1,30}\) captured as promise rejection$/, "Rejection with a DOM event"],
  [/^Non-Error promise rejection captured with value: /, "Rejection with a plain value"],
];

function safeMessage(value: unknown): string {
  const text = typeof value === "string" ? value.trim().slice(0, 600) : "";
  const react = text.match(/^Minified React error #(\d{1,4})\b/);
  if (react) return `Minified React error #${react[1]}`;
  return safeMessages.find(([pattern]) => pattern.test(text))?.[1] ?? "Application error (details removed)";
}

/** Rebuild an error from a strict allowlist, including for unexpected SDK context. */
export function privateErrorEvent(event: ErrorEvent): ErrorEvent | null {
  if (event.type || !event.exception?.values?.length) return null;
  return {
    type: undefined,
    event_id: typeof event.event_id === "string" && /^[a-f0-9]{32}$/i.test(event.event_id) ? event.event_id : undefined,
    timestamp: Number.isFinite(event.timestamp) ? event.timestamp : undefined,
    level: "error",
    platform: "javascript",
    environment: event.environment === "production" ? "production" : "development",
    release: typeof event.release === "string" && /^[a-f0-9]{7,40}$/i.test(event.release) ? event.release : undefined,
    exception: { values: event.exception.values.slice(-3).map(exception => ({
      type: errorType.test(exception.type ?? "") ? exception.type : "Error",
      value: safeMessage(exception.value),
      // How it was caught: the error screen, an unhandled rejection, a failed server request.
      ...(exception.mechanism && /^[a-z][\w.]{0,79}$/.test(exception.mechanism.type)
        ? { mechanism: { type: exception.mechanism.type, handled: exception.mechanism.handled === true } } : {}),
      stacktrace: { frames: (exception.stacktrace?.frames ?? []).slice(-30).flatMap(frame => {
        const filename = frameFilename(frame.filename);
        return filename ? [{ filename,
          ...(Number.isSafeInteger(frame.lineno) && frame.lineno! > 0 ? { lineno: frame.lineno } : {}),
          ...(Number.isSafeInteger(frame.colno) && frame.colno! >= 0 ? { colno: frame.colno } : {}),
          in_app: frame.in_app === true,
        }] : [];
      }) },
    })) },
  };
}

export function monitoringDsn(enabled: string | undefined, dsn: string | undefined): string | undefined {
  if (enabled !== "true" || !dsn) return undefined;
  try {
    const url = new URL(dsn);
    return url.protocol === "https:" && /^o\d+\.ingest(?:\.[a-z]+)?\.sentry\.io$/.test(url.hostname)
      && /^[a-f0-9]{32}$/.test(url.username) && !url.password && /^\/\d+$/.test(url.pathname)
      && !url.search && !url.hash ? url.href : undefined;
  } catch { return undefined; }
}
