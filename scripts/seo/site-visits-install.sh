#!/usr/bin/env bash
# Installs or updates the nightly visit count (site-visits-remote.py --save, KAN-231) on both web servers.
#
#   scripts/seo/site-visits-install.sh          # script, unit and timer
#   scripts/seo/site-visits-install.sh --run    # ...and count once now (outside lessons)
#
# Every night at 03:10 Moscow each server adds the finished days of its own access log to
# /var/lib/chinachild-site-visits/days.json (root only): daily totals, no addresses and no browser strings.
# `npm run seo:visits` reads them over SSH and warns when a server stopped saving. 195.133.50.193 carries the live
# lessons: run this outside lessons; the unit has the lowest priority, hard limits and no network.
# Remove: systemctl disable --now chinachild-site-visits.timer, then delete the two units and /opt/chinachild-site-visits.
set -euo pipefail
case "${1:-}" in "") run_now=0 ;; --run) run_now=1 ;; *) echo "Unknown option: $1" >&2; exit 1 ;; esac
here="$(cd "$(dirname "$0")" && pwd)"
servers="$(sed -nE 's/^const SERVERS = \[(.*)\];$/\1/p' "$here/site-visits.mts" | tr -d '" ')"
[ -n "$servers" ] || { echo "SERVERS not found in site-visits.mts" >&2; exit 1; }
stage="$(mktemp -d)"
trap 'rm -rf "$stage"' EXIT
cp "$here/site-visits-remote.py" "$stage/site-visits.py"

cat > "$stage/chinachild-site-visits.service" << UNIT
# Adds yesterday's site visits to the saved daily totals. Installed from chinachild-site: scripts/seo/site-visits-install.sh
[Unit]
Description=ChinaChild: daily site visit totals from the access log

[Service]
Type=oneshot
ExecStart=/usr/bin/python3 -I /opt/chinachild-site-visits/site-visits.py --save --skip=$servers
StateDirectory=chinachild-site-visits
StateDirectoryMode=0700
UMask=0077
Nice=19
IOSchedulingClass=idle
CPUWeight=10
CPUQuota=25%
MemoryMax=128M
MemorySwapMax=0
OOMScoreAdjust=900
TasksMax=32
TimeoutStartSec=10min
PrivateNetwork=true
PrivateTmp=true
ProtectSystem=strict
ProtectHome=true
NoNewPrivileges=true
UNIT
cat > "$stage/chinachild-site-visits.timer" << 'UNIT'
# 03:10 Moscow: the Moscow day is over, there are no lessons, the log archive and the database copy come later.
# Persistent=false: a missed night is harmless (the log holds about five days), a run in lesson hours is not wanted.
[Unit]
Description=ChinaChild: daily site visit totals, nightly

[Timer]
OnCalendar=*-*-* 00:10:00 UTC
AccuracySec=1min
Persistent=false

[Install]
WantedBy=timers.target
UNIT

install_on() {
  local ip="$1"
  COPYFILE_DISABLE=1 tar -C "$stage" -cf - . | ssh -o BatchMode=yes -o ConnectTimeout=10 "root@$ip" "set -e
    install -d -m 755 /opt/chinachild-site-visits
    tar --warning=no-unknown-keyword --no-same-owner -C /opt/chinachild-site-visits -xf -
    cd /opt/chinachild-site-visits; chmod 755 .; chmod 644 site-visits.py
    install -m 644 chinachild-site-visits.service chinachild-site-visits.timer /etc/systemd/system/
    rm chinachild-site-visits.service chinachild-site-visits.timer
    systemd-analyze verify /etc/systemd/system/chinachild-site-visits.service /etc/systemd/system/chinachild-site-visits.timer
    systemctl daemon-reload; systemctl enable --now chinachild-site-visits.timer 2>/dev/null
    if [ $run_now = 1 ]; then
      started=\$(date +%s); systemctl start chinachild-site-visits.service
      journalctl -u chinachild-site-visits --since \"@\$started\" --no-pager -o cat | grep -E '^site visits:|Consumed'
    fi
    systemctl show -p NextElapseUSecRealtime chinachild-site-visits.timer" 2>&1 | sed "s/^/$ip  /"
}
# Both servers at once: they do not depend on each other.
pids=()
for ip in ${servers//,/ }; do install_on "$ip" & pids+=($!); done
for pid in "${pids[@]}"; do wait "$pid"; done
