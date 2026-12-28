"""Counts visits from the site's Nginx access log. Runs on a web server: over SSH (see site-visits.mts) and
every night by a timer (site-visits-install.sh), because the log itself lives only about five days.

Prints totals only: addresses and browser strings are compared in memory, never stored and never leave the server.
Arguments: --skip=IP,IP (the servers' own addresses), then optional log files (tests); without files the
log of the running site proxy container is read. With --save the days this log covers from midnight to midnight,
Moscow time, are added to the saved totals (--saved=FILE) instead of printing them; without it the saved totals
are printed next to the counted ones.
"""
import collections
import datetime as dt
import glob
import json
import os
import re
import subprocess
import sys
from urllib.parse import unquote, urlsplit

SAVED = '/var/lib/chinachild-site-visits/days.json'
SAVED_DAYS = 400
MOSCOW = dt.timezone(dt.timedelta(hours=3))
VISIT_GAP_SECONDS = 1800  # the same pause that starts a new visit in Metrika
LINE = re.compile(r'^(\S+) - \S+ \[([^\]]+)\] "(\S+) (\S+) [^"]*" (\d+) \d+ "([^"]*)" "([^"]*)"')
ROBOT = re.compile(
    r'bot|crawl|spider|slurp|facebookexternal|preview|monitor|watchdog|curl|wget|python|go-http|java/|okhttp|node'
    r'|axios|headless|lighthouse|scrap|fetch|http-?client|libwww|scan|gpt|claude|perplexity'
    r'|yandex(?!browser|search|app)|^-?$', re.I)
NOT_A_PAGE = re.compile(r'^/(_next|api|__)|\.\w+$')


def container_logs():
    names = subprocess.run(['docker', 'ps', '--format', '{{.Names}}'], capture_output=True, text=True, check=True).stdout.split()
    name = next(name for name in names if name.endswith('site-proxy-1'))
    path = subprocess.run(['docker', 'inspect', '-f', '{{.LogPath}}', name], capture_output=True, text=True, check=True).stdout.strip()
    rotated = lambda file: int(file[len(path) + 1:] or 0)
    return sorted(glob.glob(glob.escape(path) + '*'), key=rotated, reverse=True)


def source(uri, referrer):
    host = (urlsplit(referrer).hostname or '') if '://' in referrer else ''
    if re.search(r'[?&](yclid=|gclid=|utm_medium=cp[cm])', uri):
        return 'ads'
    if 'ysclid=' in uri or re.search(r'(^|\.)(yandex\.\w+|ya\.ru)$', host):
        return 'yandex'
    if re.search(r'(^|\.)google\.', host):
        return 'google'
    if re.search(r'(^|\.)(bing\.com|duckduckgo\.com|go\.mail\.ru|rambler\.ru|search\.yahoo\.com)$', host):
        return 'otherSearch'
    if not host:
        return 'direct'
    return 'returned' if host == 'chinachild.ru' or host.endswith('.chinachild.ru') else 'otherSites'


def moscow_day(timestamp):
    return dt.datetime.fromtimestamp(timestamp, MOSCOW).date()


def read_saved(path):
    try:
        with open(path, encoding='utf8') as file:
            return json.load(file)
    except FileNotFoundError:
        return {}


def save(path, first, last, days):
    """Adds the whole days between the log's first and last line; a day without a single visit is saved as zero."""
    saved = read_saved(path)
    day = moscow_day(first) + dt.timedelta(days=1)
    added = []
    while day < moscow_day(last):
        added.append(day.isoformat())
        saved[added[-1]] = days[added[-1]]
        day += dt.timedelta(days=1)
    with open(path + '.new', 'w', encoding='utf8') as file:
        json.dump(dict(sorted(saved.items())[-SAVED_DAYS:]), file, ensure_ascii=False)
    os.replace(path + '.new', path)
    print(f'site visits: {len(added)} whole days in the log ({added[0]} to {added[-1]}), {len(saved)} saved' if added
          else f'site visits: no whole day in the log, {len(saved)} saved')


def main():
    skip = set()
    files = []
    saved, saving = SAVED, False
    for argument in sys.argv[1:]:
        if argument.startswith('--skip='):
            skip.update(argument[7:].split(','))
        elif argument.startswith('--saved='):
            saved = argument[8:]
        elif argument == '--save':
            saving = True
        else:
            files.append(argument)
    first = last = None
    open_visits, visits = {}, []
    for file in files or container_logs():
        with open(file, encoding='utf8', errors='replace') as lines:
            for line in lines:
                try:
                    match = LINE.match(json.loads(line)['log'])
                except (ValueError, KeyError, TypeError):
                    continue
                if not match:
                    continue
                address, time, method, uri, status, referrer, browser = match.groups()
                at = dt.datetime.strptime(time, '%d/%b/%Y:%H:%M:%S %z').timestamp()
                first = at if first is None else min(first, at)
                last = at if last is None else max(last, at)
                if address in skip or ROBOT.search(browser):
                    continue
                path = uri.split('?')[0]
                script = path.startswith('/_next/static/') or '_rsc=' in uri
                page = method == 'GET' and status in ('200', '304') and not script and not NOT_A_PAGE.search(path)
                visit = open_visits.get((address, browser))
                if visit and at - visit['last'] > VISIT_GAP_SECONDS:
                    visit = None
                if visit is None:
                    if not page:
                        continue
                    visit = {'start': at, 'script': False, 'source': source(uri, referrer), 'page': unquote(path)}
                    open_visits[(address, browser)] = visit
                    visits.append(visit)
                visit['last'] = at
                visit['script'] = visit['script'] or script
    days = collections.defaultdict(lambda: {'visits': 0, 'unconfirmed': 0, 'sources': collections.Counter(), 'landings': collections.Counter()})
    for visit in visits:
        day = days[moscow_day(visit['start']).isoformat()]
        if not visit['script']:  # the page's scripts were never requested: almost always a robot posing as a browser
            day['unconfirmed'] += 1
            continue
        day['visits'] += 1
        day['sources'][visit['source']] += 1
        day['landings'][visit['page'] + ' ' + visit['source']] += 1
    if saving:
        if first is None:
            sys.exit('site visits: the access log is empty')
        save(saved, first, last, days)
    else:
        print(json.dumps({'first': first, 'last': last, 'days': days, 'saved': read_saved(saved)}, ensure_ascii=False))


main()
