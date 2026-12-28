import { execFile } from "node:child_process";
import { mkdir, readFile, rename, writeFile } from "node:fs/promises";
import path from "node:path";
import { YandexMetrikaClient } from "./clients/yandex.mts";
import type { SeoConfig } from "./config.mts";
import { asArray, asNumber, asRecord, asString } from "./validation.mts";

// Metrika and GA4 see only visitors who agreed to analytics. The web servers log every request anyway, so the
// full number of visits comes from there: no cookies, no identifiers, only daily totals leave the servers.

export type SiteVisitsDay = {
  visits: number;
  unconfirmed: number;
  sources: Record<string, number>;
  landings: Record<string, number>;
};
export type ServerVisits = {
  first: number | null;
  last: number | null;
  days: Record<string, SiteVisitsDay>;
  /** Whole days the server counted at night (site-visits-install.sh): they outlive its log. */
  saved: Record<string, SiteVisitsDay>;
};
export type SiteVisitsHistory = Record<string, SiteVisitsDay>;

// Both web servers, by address and not through DNS: when a failing one is taken out of DNS, its visits still count,
// and a day must never be stored with the numbers of one server only.
const SERVERS = ["45.131.98.34", "195.133.50.193"];
const REMOTE_SCRIPT = path.join(import.meta.dirname, "site-visits-remote.py");
const moscowDate = (seconds: number) =>
  new Date((seconds + 3 * 3600) * 1000).toISOString().slice(0, 10);

const emptyDay = (): SiteVisitsDay => ({ visits: 0, unconfirmed: 0, sources: {}, landings: {} });

function addCounts(target: Record<string, number>, extra: Record<string, number>) {
  for (const [key, value] of Object.entries(extra)) target[key] = (target[key] ?? 0) + value;
}

/**
 * Sums the servers, keeping only days that every server covers from midnight to midnight, Moscow time: by its log
 * as it is now or by the totals it saved while the log still held that day.
 */
export function completeDays(servers: readonly ServerVisits[]): SiteVisitsHistory {
  const byServer = servers.map(({ first, last, days, saved }) => {
    if (first === null || last === null) throw new Error("A web server returned an empty access log");
    const [from, to] = [moscowDate(first), moscowDate(last)];
    return (date: string) => (date > from && date < to ? (days[date] ?? emptyDay()) : saved[date]);
  });
  const result: SiteVisitsHistory = {};
  for (const date of new Set(servers.flatMap(({ days, saved }) => [...Object.keys(days), ...Object.keys(saved)]))) {
    const parts = byServer.map((dayOf) => dayOf(date));
    if (!parts.every((part) => part !== undefined)) continue;
    const total = (result[date] = emptyDay());
    for (const part of parts) {
      total.visits += part.visits;
      total.unconfirmed += part.unconfirmed;
      addCounts(total.sources, part.sources);
      addCounts(total.landings, part.landings);
    }
  }
  return result;
}

/** Days since the server last saved its totals; the log still holds about five, so more than two means a stopped timer. */
export function nightlyCountIsLate({ last, saved }: ServerVisits): boolean {
  const newest = Object.keys(saved).sort().at(-1);
  return last !== null && (newest === undefined || newest < moscowDate(last - 2 * 86_400));
}

function readServer(address: string, addresses: readonly string[], script: string): Promise<ServerVisits> {
  return new Promise((resolve, reject) => {
    // Lowest priority: one of these servers also carries the lessons.
    const child = execFile(
      "ssh",
      ["-o", "BatchMode=yes", "-o", "ConnectTimeout=10", `root@${address}`, `nice -n 19 ionice -c3 python3 - --skip=${addresses.join(",")}`],
      { maxBuffer: 64 * 1024 * 1024, timeout: 120_000 },
      (error, stdout) => {
        if (error) return reject(new Error(`Web server log is unavailable (${address}): ${error.message.split("\n")[0]}`));
        resolve(JSON.parse(stdout) as ServerVisits);
      },
    );
    child.stdin?.end(script);
  });
}

async function readMetrikaVisits(config: SeoConfig, dates: readonly string[]): Promise<Map<string, number>> {
  const { oauthToken, metrikaCounterId } = config.yandex;
  if (!oauthToken || !metrikaCounterId || !dates.length) return new Map();
  const report = await new YandexMetrikaClient(config.yandex).report({
    ids: metrikaCounterId,
    metrics: "ym:s:visits",
    dimensions: "ym:s:date",
    date1: dates[0],
    date2: dates[dates.length - 1],
    accuracy: "full",
    limit: 1000,
  });
  return new Map(
    asArray(report.data, "Metrika data").map((value) => {
      const row = asRecord(value, "Metrika row");
      const date = asRecord(asArray(row.dimensions, "Metrika dimensions")[0], "Metrika date");
      return [asString(date.name, "Metrika date"), asNumber(asArray(row.metrics, "Metrika metrics")[0], "Metrika visits")];
    }),
  );
}

export async function collectSiteVisits(config: SeoConfig) {
  const script = await readFile(REMOTE_SCRIPT, "utf8");
  const servers = await Promise.all(SERVERS.map((address) => readServer(address, SERVERS, script)));
  const fresh = completeDays(servers);
  const lateServers = SERVERS.filter((_, index) => nightlyCountIsLate(servers[index]));
  const filename = path.join(config.outputDirectory, "site-visits.json");
  let history: SiteVisitsHistory = {};
  try {
    history = JSON.parse(await readFile(filename, "utf8")) as SiteVisitsHistory;
  } catch (error) {
    if ((error as NodeJS.ErrnoException).code !== "ENOENT") throw error;
  }
  Object.assign(history, fresh);
  await mkdir(config.outputDirectory, { recursive: true });
  await writeFile(`${filename}.tmp`, `${JSON.stringify(history, null, 1)}\n`, { mode: 0o600 });
  await rename(`${filename}.tmp`, filename);
  const dates = Object.keys(history).sort();
  return { filename, history, dates, lateServers, metrika: await readMetrikaVisits(config, dates) };
}

export function formatSiteVisits(
  history: SiteVisitsHistory,
  dates: readonly string[],
  metrika: ReadonlyMap<string, number>,
): string {
  const columns = ["yandex", "google", "otherSearch", "ads", "direct", "returned", "otherSites"];
  const header = ["Дата", "Все визиты", "Яндекс", "Google", "Др. поиск", "Реклама", "Прямые", "Вернулись", "Др. сайты", "Метрика"];
  const rows = dates.map((date) => {
    const day = history[date];
    return [date, day.visits, ...columns.map((name) => day.sources[name] ?? 0), metrika.get(date) ?? "—"].map(String);
  });
  const widths = header.map((title, index) => Math.max(title.length, ...rows.map((row) => row[index].length)));
  const line = (cells: readonly string[]) => cells.map((cell, index) => cell.padStart(widths[index])).join("  ");
  const landings: Record<string, number> = {};
  for (const date of dates) addCounts(landings, history[date].landings);
  const top = Object.entries(landings).sort((a, b) => b[1] - a[1]).slice(0, 20);
  return [
    line(header),
    ...rows.map(line),
    "",
    "Куда приходят чаще всего (страница, источник):",
    ...top.map(([key, value]) => `${String(value).padStart(5)}  ${key}`),
  ].join("\n");
}
