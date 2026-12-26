import { execFile } from "node:child_process";
import { resolve4 } from "node:dns/promises";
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
};
export type SiteVisitsHistory = Record<string, SiteVisitsDay>;

const REMOTE_SCRIPT = path.join(import.meta.dirname, "site-visits-remote.py");
const moscowDate = (seconds: number) =>
  new Date((seconds + 3 * 3600) * 1000).toISOString().slice(0, 10);

function addCounts(target: Record<string, number>, extra: Record<string, number>) {
  for (const [key, value] of Object.entries(extra)) target[key] = (target[key] ?? 0) + value;
}

/** Sums the servers, keeping only days that every server's log covers from midnight to midnight, Moscow time. */
export function completeDays(servers: readonly ServerVisits[]): SiteVisitsHistory {
  const covered = servers.map(({ first, last }) => {
    if (first === null || last === null) throw new Error("A web server returned an empty access log");
    return { from: moscowDate(first), to: moscowDate(last) };
  });
  const result: SiteVisitsHistory = {};
  for (const server of servers) {
    for (const [date, day] of Object.entries(server.days)) {
      if (!covered.every(({ from, to }) => date > from && date < to)) continue;
      const total = (result[date] ??= { visits: 0, unconfirmed: 0, sources: {}, landings: {} });
      total.visits += day.visits;
      total.unconfirmed += day.unconfirmed;
      addCounts(total.sources, day.sources);
      addCounts(total.landings, day.landings);
    }
  }
  return result;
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
  const addresses = (await resolve4(config.domain)).sort();
  const script = await readFile(REMOTE_SCRIPT, "utf8");
  const fresh = completeDays(
    await Promise.all(addresses.map((address) => readServer(address, addresses, script))),
  );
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
  return { filename, history, dates, metrika: await readMetrikaVisits(config, dates) };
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
