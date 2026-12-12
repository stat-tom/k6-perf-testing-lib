# Test strategy

| Test | Objective | Nominal workload | Script |
| --- | --- | --- | --- |
| Smoke | Verify the API works under minimal load | 1–2 VUs | `tests/smoke/smoke-test.js` |
| Load | Validate expected traffic | up to 50 VUs | `tests/load/*.js` |
| Stress | Find capacity limits | ramp to 200 VUs | `tests/stress/booking-stress.js` |
| Spike | Evaluate sudden surges | 10 → 150 → 10 VUs | `tests/spike/booking-spike.js` |
| Soak | Detect degradation over time | 30 VUs for 1–2 h | `tests/soak/booking-soak.js` |
| Endpoint | Isolate one operation | 2 VUs, 30 s | `tests/endpoints/*.js` |

These are example workloads, not targets for the hosted API. Nominal VUs are scaled by `VU_SCALE` (0.25 by default against the public instance).

## Workload mix

Stress, spike and soak run 80% read-only flows and 20% full booking lifecycles (create, get, put, patch, delete). Write flows only touch bookings created by the same iteration.

## Safety

Stress, spike and soak abort against the shared public instance unless `ALLOW_HEAVY=true`. Prefer a dedicated deployment (`ENVIRONMENT=staging BASE_URL=...`).

## Pass criteria

Thresholds live in `config/thresholds.js`: failed requests < 1%, p95 < 500 ms, p99 < 1000 ms, checks > 99% (relaxed for stress and spike).
