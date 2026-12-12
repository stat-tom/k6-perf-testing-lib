#!/usr/bin/env bash
# Pass extra k6 arguments after the optional test name, e.g.
#   scripts/run-load.sh lifecycle   # booking-lifecycle-load.js
set -euo pipefail

case "${1:-read}" in
  read) test_file=tests/load/booking-read-load.js ;;
  lifecycle) test_file=tests/load/booking-lifecycle-load.js ;;
  *) echo "Usage: $0 [read|lifecycle] [k6 args...]" >&2; exit 1 ;;
esac
shift || true

exec "$(dirname "$0")/_run.sh" "$test_file" "load-$(basename "$test_file" .js)" "$@"
