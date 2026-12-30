import assert from "node:assert/strict";
import { execFileSync } from "node:child_process";
import { mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import os from "node:os";
import path from "node:path";
import test from "node:test";
import { completeDays, nightlyCountIsLate, type ServerVisits, type SiteVisitsDay, type SiteVisitsHistory } from "../site-visits.mts";

const CHROME = "Mozilla/5.0 (Windows NT 10.0) Chrome/140.0 Safari/537.36";
const YANDEX_BROWSER = "Mozilla/5.0 (Windows NT 10.0) Chrome/140.0 YaBrowser/26.1 Yowser/2.5 Safari/537.36";

const REMOTE_SCRIPT = path.join(import.meta.dirname, "../site-visits-remote.py");

type Requests = Array<[address: string, time: string, uri: string, referrer?: string, browser?: string, status?: number]>;

function withLog<T>(requests: Requests, inspect: (file: string, directory: string) => T): T {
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
    return inspect(file, directory);
  } finally {
    rmSync(directory, { recursive: true, force: true });
  }
}

const run = (...args: string[]) => execFileSync("python3", [REMOTE_SCRIPT, "--skip=10.0.0.9", ...args], { encoding: "utf8" });
const count = (requests: Requests) => withLog(requests, (file) => JSON.parse(run(file)) as ServerVisits);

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

const day = (visits: number): SiteVisitsDay => ({ visits, unconfirmed: 0, sources: { yandex: visits }, landings: {} });
const at = (iso: string) => Date.parse(iso) / 1000;

test("only days covered by both servers are kept, and their numbers are added up", () => {
  const result = completeDays([
    { first: at("2026-12-20T15:00:00+03:00"), last: at("2026-12-23T12:00:00+03:00"), days: { "2026-12-20": day(1), "2026-12-21": day(2), "2026-12-22": day(3), "2026-12-23": day(4) }, saved: {} },
    { first: at("2026-12-21T15:00:00+03:00"), last: at("2026-12-23T12:00:00+03:00"), days: { "2026-12-21": day(5), "2026-12-22": day(6), "2026-12-23": day(7) }, saved: {} },
  ]);
  assert.deepEqual(result, { "2026-12-22": { visits: 9, unconfirmed: 0, sources: { yandex: 9 }, landings: {} } });
  assert.throws(() => completeDays([{ first: null, last: null, days: {}, saved: {} }]), /empty access log/);
});

test("a day the log no longer holds comes from the totals saved at night, but only when both servers have it", () => {
  const first = at("2026-12-24T15:00:00+03:00");
  const last = at("2026-12-26T12:00:00+03:00");
  const result = completeDays([
    // The log starts in the middle of the 24th: the half day it still holds must not replace the saved whole day.
    { first, last, days: { "2026-12-24": day(1), "2026-12-25": day(20) }, saved: { "2026-12-22": day(5), "2026-12-24": day(10) } },
    { first: at("2026-12-23T15:00:00+03:00"), last, days: { "2026-12-24": day(3) }, saved: { "2026-12-23": day(7) } },
  ]);
  assert.deepEqual(Object.fromEntries(Object.entries(result).map(([date, { visits }]) => [date, visits])), { "2026-12-24": 13, "2026-12-25": 20 });
});

test("the nightly run saves whole days only, without addresses or browsers, and keeps the earlier ones", () => {
  const visit = (address: string, time: string): Requests => [[address, time, "/price", "https://yandex.ru/"], [address, time, "/_next/static/a.js"]];
  withLog(
    [
      ...visit("1.1.1.1", "24/Dec/2026:10:00:00"),
      ...visit("2.2.2.2", "25/Dec/2026:10:00:00"),
      // Nobody came on the 26th, but the log covers it: a saved zero, not a hole.
      ...visit("3.3.3.3", "27/Dec/2026:10:00:00"),
      ...visit("4.4.4.4", "27/Dec/2026:22:30:00"),
    ],
    (file, directory) => {
      const saved = path.join(directory, "days.json");
      writeFileSync(saved, JSON.stringify({ "2026-12-20": day(4) }));
      assert.match(run("--save", `--saved=${saved}`, file), /3 whole days in the log \(2026-12-25 to 2026-12-27\), 4 saved/);
      const text = readFileSync(saved, "utf8");
      const days = JSON.parse(text) as SiteVisitsHistory;
      assert.deepEqual(Object.entries(days).map(([date, { visits }]) => [date, visits]), [["2026-12-20", 4], ["2026-12-25", 1], ["2026-12-26", 0], ["2026-12-27", 1]]);
      assert.doesNotMatch(text, /2\.2\.2\.2|Mozilla|Chrome/);
      // The same log again changes nothing, and the collector receives the saved days with the counted ones.
      run("--save", `--saved=${saved}`, file);
      assert.equal(readFileSync(saved, "utf8"), text);
      assert.deepEqual((JSON.parse(run(`--saved=${saved}`, file)) as ServerVisits).saved, days);
    },
  );
});

test("a stopped nightly count is noticed while the log still holds the missing days", () => {
  const server = (saved: SiteVisitsHistory): ServerVisits => ({ first: at("2026-12-24T00:00:00+03:00"), last: at("2026-12-29T12:00:00+03:00"), days: {}, saved });
  assert.equal(nightlyCountIsLate(server({ "2026-12-28": day(1) })), false);
  assert.equal(nightlyCountIsLate(server({ "2026-12-27": day(1) })), false);
  assert.equal(nightlyCountIsLate(server({ "2026-12-26": day(1) })), true);
  assert.equal(nightlyCountIsLate(server({})), true);
});

test("a complete live day supersedes its saved copy and counts each server once", () => {
  const first = at("2026-12-23T22:00:00Z");
  const last = at("2026-12-25T22:00:00Z");
  const date = "2026-12-25";
  const result = completeDays([
    { first, last, days: { [date]: { visits: 3, unconfirmed: 1, sources: { yandex: 3 }, landings: { "/blog": 3 } } }, saved: { [date]: day(99) } },
    { first, last, days: { [date]: { visits: 2, unconfirmed: 2, sources: { direct: 2 }, landings: { "/blog": 1, "/price": 1 } } }, saved: {} },
  ]);
  assert.deepEqual(result, {
    [date]: { visits: 5, unconfirmed: 3, sources: { yandex: 3, direct: 2 }, landings: { "/blog": 4, "/price": 1 } },
  });
});
