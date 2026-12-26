"""Counts visits from the site's Nginx access log. Runs on a web server over SSH (see site-visits.mts).

Prints totals only: addresses and browser strings are compared in memory and never leave the server.
Arguments: --skip=IP,IP (the servers' own addresses), then optional log files (tests); without files the
log of the running site proxy container is read.
"""
import collections
import datetime as dt
import glob
import json
import re
import subprocess
import sys
from urllib.parse import unquote, urlsplit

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


def main():
    skip = set()
    files = []
    for argument in sys.argv[1:]:
        if argument.startswith('--skip='):
            skip.update(argument[7:].split(','))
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
        day = days[dt.datetime.fromtimestamp(visit['start'], MOSCOW).date().isoformat()]
        if not visit['script']:  # the page's scripts were never requested: almost always a robot posing as a browser
            day['unconfirmed'] += 1
            continue
        day['visits'] += 1
        day['sources'][visit['source']] += 1
        day['landings'][visit['page'] + ' ' + visit['source']] += 1
    print(json.dumps({'first': first, 'last': last, 'days': days}, ensure_ascii=False))


main()
