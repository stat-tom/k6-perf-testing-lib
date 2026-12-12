#!/usr/bin/env bash
# Heavy test: against the public instance it requires ALLOW_HEAVY=true.
exec "$(dirname "$0")/_run.sh" tests/spike/booking-spike.js spike "$@"
