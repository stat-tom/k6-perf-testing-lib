#!/usr/bin/env bash
# Usage: scripts/_run.sh <test-file> <result-name> [extra k6 args...]
# Runs a k6 test and writes a JSON summary into results/.
set -euo pipefail

cd "$(dirname "$0")/.."

if ! command -v k6 >/dev/null 2>&1; then
  echo "k6 is not installed. See https://grafana.com/docs/k6/latest/set-up/install-k6/" >&2
  exit 1
fi

if [ -f .env ]; then
  set -a
  # shellcheck disable=SC1091
  . ./.env
  set +a
fi

test_file="$1"
name="$2"
shift 2

mkdir -p results

# Self-contained HTML report via k6's built-in web dashboard export.
# Port -1 disables the live dashboard server; a short period lets brief runs produce a report.
export K6_WEB_DASHBOARD=true
export K6_WEB_DASHBOARD_PORT="${K6_WEB_DASHBOARD_PORT:--1}"
export K6_WEB_DASHBOARD_PERIOD="${K6_WEB_DASHBOARD_PERIOD:-2s}"
export K6_WEB_DASHBOARD_EXPORT="${K6_WEB_DASHBOARD_EXPORT:-results/${name}-report.html}"

exec k6 run \
  --summary-export "results/${name}-summary.json" \
  --out "json=results/${name}.json" \
  "$@" "$test_file"
