#!/usr/bin/env bash
# Heavy test: against the public instance it requires ALLOW_HEAVY=true.
# Set SOAK_DURATION (default 1h) to change the steady-state period.
exec "$(dirname "$0")/_run.sh" tests/soak/booking-soak.js soak "$@"
