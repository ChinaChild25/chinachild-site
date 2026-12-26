import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { completeDays, type ServerVisits, type SiteVisitsDay } from "../site-visits.mts";

const CHROME = "Mozilla/5.0 (Windows NT 10.0) Chrome/140.0 Safari/537.36";
const YANDEX_BROWSER = "Mozilla/5.0 (Windows NT 10.0) Chrome/140.0 YaBrowser/26.1 Yowser/2.5 Safari/537.36";

function count(requests: Array<[address: string, time: string, uri: string, referrer?: string, browser?: string, status?: number]>): ServerVisits {
  const directory = mkdtempSync(path.join(os.tmpdir(), "site-visits-"));
  try {
    const file = path.join(directory, "access.log");
    writeFileSync(
      file,
      requests
        .map(([address, time, uri, referrer = "-", browser = CHROME, status = 200]) =>
          JSON.stringify({ log: `${address} - - [${time} +0000] "GET ${uri} HTTP/2.0" ${status} 10 "${referrer}" "${browser}" "-" rt=0.1\n` }))
        .join("\n"),
    );
    const script = path.join(import.meta.dirname, "../site-visits-remote.py");
    return JSON.parse(execFileSync("python3", [script, "--skip=10.0.0.9", file], { encoding: "utf8" })) as ServerVisits;
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

test("every browser visit is counted once, with its source and first page", () => {
  const { days } = count([
    ["1.1.1.1", "25/Dec/2026:10:00:00", "/blog/hsk", "https://yandex.ru/"],
    ["1.1.1.1", "25/Dec/2026:10:00:01", "/_next/static/a.js", "https://chinachild.ru/blog/hsk"],
    ["1.1.1.1", "25/Dec/2026:10:20:00", "/courses", "https://chinachild.ru/blog/hsk"],
    // More than 30 minutes later: a new visit.
    ["1.1.1.1", "25/Dec/2026:11:00:00", "/price", "https://chinachild.ru/courses"],
    ["1.1.1.1", "25/Dec/2026:11:00:01", "/courses?_rsc=1", "https://chinachild.ru/price"],
    ["2.2.2.2", "25/Dec/2026:12:00:00", "/?ysclid=abc", "-", YANDEX_BROWSER],
    ["2.2.2.2", "25/Dec/2026:12:00:01", "/_next/static/a.js", "-", YANDEX_BROWSER],
    ["3.3.3.3", "25/Dec/2026:12:00:00", "/glossary/hsk", "https://www.google.com/"],
    ["3.3.3.3", "25/Dec/2026:12:00:01", "/_next/static/a.js"],
    // 22:30 UTC is already the next day in Moscow.
    ["4.4.4.4", "25/Dec/2026:22:30:00", "/"],
    ["4.4.4.4", "25/Dec/2026:22:30:01", "/_next/static/a.js"],
  ]);
  assert.equal(days["2026-12-25"].visits, 4);
  assert.deepEqual(days["2026-12-25"].sources, { yandex: 2, returned: 1, google: 1 });
  assert.equal(days["2026-12-25"].landings["/blog/hsk yandex"], 1);
  assert.deepEqual(days["2026-12-26"].sources, { direct: 1 });
});

test("robots, failed pages, script-less clients and the servers' own requests are not visits", () => {
  const { days } = count([
    ["1.1.1.1", "25/Dec/2026:10:00:00", "/", "-", "Mozilla/5.0 (compatible; YandexBot/3.0; +http://yandex.com/bots)"],
    ["2.2.2.2", "25/Dec/2026:10:00:00", "/missing", "-", CHROME, 404],
    ["3.3.3.3", "25/Dec/2026:10:00:00", "/"],
    // An open tab re-reading a site file is not a new visit.
    ["4.4.4.4", "25/Dec/2026:10:00:00", "/manifest.webmanifest", "https://chinachild.ru/"],
    ["4.4.4.4", "25/Dec/2026:10:00:01", "/_next/static/a.js"],
    ["10.0.0.9", "25/Dec/2026:10:00:00", "/"],
    ["10.0.0.9", "25/Dec/2026:10:00:01", "/_next/static/a.js"],
  ]);
  assert.equal(days["2026-12-25"].visits, 0);
  assert.equal(days["2026-12-25"].unconfirmed, 1);
});

test("only days covered by both servers are kept, and their numbers are added up", () => {
  const day = (visits: number): SiteVisitsDay => ({ visits, unconfirmed: 0, sources: { yandex: visits }, landings: {} });
  const at = (iso: string) => Date.parse(iso) / 1000;
  const result = completeDays([
    { first: at("2026-12-20T15:00:00+03:00"), last: at("2026-12-23T12:00:00+03:00"), days: { "2026-12-20": day(1), "2026-12-21": day(2), "2026-12-22": day(3), "2026-12-23": day(4) } },
    { first: at("2026-12-21T15:00:00+03:00"), last: at("2026-12-23T12:00:00+03:00"), days: { "2026-12-21": day(5), "2026-12-22": day(6), "2026-12-23": day(7) } },
  ]);
  assert.deepEqual(result, { "2026-12-22": { visits: 9, unconfirmed: 0, sources: { yandex: 9 }, landings: {} } });
  assert.throws(() => completeDays([{ first: null, last: null, days: {} }]), /empty access log/);
});
