# k6-perf-testing-lib

A modular, configuration-driven [k6](https://grafana.com/docs/k6/latest/) performance testing library, demonstrated against the [Restful Booker](https://restful-booker.herokuapp.com/apidoc/) API. It runs on native k6 (ES modules); Node.js is not required.

## Layout

| Path | Responsibility |
| --- | --- |
| `config/` | Environments, workload profiles (stages) and thresholds |
| `src/clients/` | Low-level HTTP communication |
| `src/services/` | Business operations with checks and custom metrics |
| `src/workflows/` | Reusable multi-step user flows (read, booking lifecycle) |
| `src/data/`, `test-data/` | Payload factory and static datasets |
| `src/helpers/` | Checks, think time, metrics, safety guard |
| `src/constants/` | Endpoint paths and HTTP status codes |
| `tests/` | Smoke, load, stress, spike, soak and single-endpoint scenarios |
| `scripts/` | Convenience runners that also export JSON results |
| `docs/` | Architecture, test strategy, baselines, API endpoints |

Clients know HTTP, services know business operations, scenarios know workload behaviour. See [docs/architecture.md](docs/architecture.md).

## Prerequisites

Install [k6](https://grafana.com/docs/k6/latest/set-up/install-k6/).

## Running

```bash
k6 run tests/smoke/smoke-test.js
k6 run tests/load/booking-read-load.js
k6 run tests/load/booking-lifecycle-load.js

# Runners that also write results/<name>.json, results/<name>-summary.json
# and a self-contained HTML report results/<name>-report.html
scripts/run-smoke.sh
scripts/run-load.sh lifecycle

# Another environment
ENVIRONMENT=staging BASE_URL=https://your-api.example.com k6 run tests/load/booking-read-load.js
```

`npm run smoke|load|load:lifecycle|stress|spike|soak` are optional aliases for the scripts. Copy `.env.example` to `.env` to configure the scripts (k6 itself reads only real environment variables or `-e`).

## Configuration

| Variable | Default | Purpose |
| --- | --- | --- |
| `ENVIRONMENT` | `dev` | `dev` (public instance), `local`, `staging` |
| `BASE_URL` | per environment | Required for `staging` |
| `ADMIN_USERNAME` / `ADMIN_PASSWORD` | `admin` / `password123` | Credentials for `/auth` |
| `VU_SCALE` | `0.25` public, `1` otherwise | Multiplies stage targets |
| `THINK_TIME` | `1` | Seconds between steps (±50% jitter) |
| `SOAK_DURATION` | `1h` | Soak steady-state period |
| `P95_MS` / `P99_MS` | `500` / `1000` | Latency threshold overrides |
| `ALLOW_HEAVY` | unset | Required for stress/spike/soak on the public instance |

## Public instance warning

The public Restful Booker instance is shared, resets periodically and is not a performance environment. Smoke, endpoint and read-only load tests are fine at reduced scale. Stress, spike and soak tests abort on the public instance unless `ALLOW_HEAVY=true`; deploy your own instance for serious runs. Write workflows only modify bookings they created.

## Metrics

Besides k6's built-in metrics: `booking_created`, `booking_retrieved`, `booking_updated`, `booking_deleted`, `auth_failures`, `booking_creation_duration`, `booking_update_duration`.

## HTML report

The `scripts/run-*.sh` runners write `results/<name>-report.html` using k6's built-in [web dashboard export](https://grafana.com/docs/k6/latest/results-output/web-dashboard/): a single offline file with charts for request duration, throughput, VUs and checks. Open it in any browser. To produce it with a plain `k6 run`:

```bash
K6_WEB_DASHBOARD=true K6_WEB_DASHBOARD_PORT=-1 K6_WEB_DASHBOARD_PERIOD=2s \
K6_WEB_DASHBOARD_EXPORT=results/report.html k6 run tests/smoke/smoke-test.js
```

Use `K6_WEB_DASHBOARD_PORT=5665` instead of `-1` to also watch the live dashboard at <http://localhost:5665> during the run. Very short runs may not contain enough data for a report.

## CI

[.github/workflows/performance-tests.yml](.github/workflows/performance-tests.yml) runs the smoke test on pull requests and pushes, and any smoke/load script on demand, uploading the JSON results and the HTML report (`results/report.html`) as an artifact.