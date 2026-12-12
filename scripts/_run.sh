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
exec k6 run \
  --summary-export "results/${name}-summary.json" \
  --out "json=results/${name}.json" \
  "$@" "$test_file"
