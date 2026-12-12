---
name: k6-perf-testing
description: Build, extend, run or debug layered k6 performance tests for any HTTP/REST API using this repository's structure. Use when onboarding a new API, adding endpoints, scenarios, workload profiles, thresholds, test data, custom metrics, run scripts or CI for k6.
---

# k6 performance testing library

Native k6 (ES modules) project; Node.js is not needed to run tests. The structure is API-agnostic: it works for any HTTP/REST API. The Restful Booker implementation in this repository (`booking-*` files) is the reference example; replace or add to it for your own API. In the rest of this document `<resource>` stands for a resource of your target API.

## Layering (keep it strict)

```
tests/ (scenarios) -> src/workflows -> src/services -> src/clients -> API
config/, src/data, src/helpers, src/constants are shared
```

| Layer | Path | Knows about | Must not |
| --- | --- | --- | --- |
| Scenario | `tests/<type>/` | Workload (stages, thresholds, mix of workflows), `setup()` auth | Call `k6/http` or build URLs |
| Workflow | `src/workflows/` | Multi-step user flows | Send HTTP directly |
| Service | `src/services/` | Business operations: `check()`, custom metrics, return ids/tokens | Build URLs or headers |
| Client | `src/clients/` | URLs, headers, bodies, `name` tag | Run checks or record metrics |
| Config | `config/` | Environments, stages, thresholds | Contain request logic |

Import paths use relative `.js` extensions (`'../../src/services/<resource>-service.js'`).

## Layout

Generic (reuse for any API, adjust values only):

- `config/environments.js` – `environment` (`name`, `baseUrl`, `isPublicInstance`) and `credentials`; reads `ENVIRONMENT`, `BASE_URL` and credential variables. Add an entry per target environment.
- `config/scenarios.js` – workload profiles (smoke, load, stress, spike, soak, endpoint); stages are scaled by `scaleStages()` / `VU_SCALE`.
- `config/thresholds.js` – `thresholds` and `relaxedThresholds` (for stress/spike).
- `src/clients/http-client.js` – thin wrappers over `k6/http` (JSON headers, `get/post/put/patch/del`).
- `src/helpers/` – `checks.js` (`checkStatus`, `parseJson`), `sleep.js` (`think()`), `metrics.js` (custom metrics), `guards.js` (`requireHeavyTestAllowed`).
- `scripts/` – `run-*.sh` wrappers around `_run.sh` (loads `.env`, writes `results/<name>.json` and `<name>-summary.json`).
- `.github/workflows/performance-tests.yml` – CI. `docs/` – architecture, strategy, baselines, endpoints.

API-specific (replace or extend for each API):

- `src/constants/endpoints.js` – `ENDPOINTS` paths and `REQUEST_NAMES`; `http-status.js` – status codes the API uses.
- `src/clients/<resource>-client.js`, `src/services/<resource>-service.js`, `src/workflows/<resource>-workflows.js`.
- `src/data/<resource>-factory.js` and `test-data/*.json` (loaded once through a `SharedArray`).
- `tests/smoke|load|stress|spike|soak|endpoints/` – runnable scripts.

## Conventions

- Tag every request with `tags: { name: REQUEST_NAMES.X }` so parameterised URLs (e.g. `/<resource>/{id}`) aggregate into one metric series instead of one per id.
- Use `think()` between steps, never raw `sleep()`.
- Authenticate once in `setup()` and share the token with VUs; abort with `exec.test.abort(...)` when authentication fails. Authenticate per iteration only to measure auth performance. Adapt the auth client/service to the API's scheme (token cookie, bearer header, API key, OAuth).
- Never log tokens or credentials; read secrets from environment variables, never hard-code or commit them.
- Check status codes and response shape from the API's documentation or an observed response, not assumptions; many APIs deviate from REST conventions (for example 200 on failed login, 201 on delete).
- Write flows may only modify or delete records created by the same VU/iteration, never pre-existing shared data.
- Thresholds are illustrative; do not present them as SLAs. Derive real values from requirements and measured baselines (`docs/performance-baselines.md`).
- Heavy tests (stress, spike, soak) must call `requireHeavyTestAllowed()` in `setup()`. Set `isPublicInstance: true` for any shared or third-party environment so they abort there unless `ALLOW_HEAVY=true`.
- Prefer the platform's own tools (k6 `check`, metrics, thresholds, scenarios) and keep scenarios free of HTTP details.

## Onboard a new API

1. Read the API docs or OpenAPI spec; note base URL, auth scheme, resources, success status codes, rate limits and data-reset behaviour.
2. Add environments and credential variables in `config/environments.js` and `.env.example`; mark shared/public hosts `isPublicInstance: true`.
3. Replace or extend `src/constants/endpoints.js` with the API's paths and request names.
4. Write the auth client/service if the API requires authentication.
5. Add a client, service, data factory and workflows per resource (see below).
6. Create smoke and read-only load scenarios first; add write, stress, spike and soak scenarios once those pass.
7. Update `docs/api-endpoints.md`, `README.md` and the CI workflow defaults.

## Add a new endpoint

1. Add the path and a request name to `src/constants/endpoints.js`.
2. Add a client function in `src/clients/` using `http-client.js` helpers and the `name` tag.
3. Add a service function in `src/services/` with checks and metrics (declare new metrics in `src/helpers/metrics.js`).
4. Optionally compose it in `src/workflows/`.
5. Add a scenario in `tests/` and update `docs/api-endpoints.md` and the metrics list in `README.md` if relevant.

## Add a new test type or scenario

1. Add stages in `config/scenarios.js` (wrap with `scaleStages()`).
2. Create `tests/<type>/<name>.js` exporting `options` (`stages` or `vus`/`duration`, `thresholds`), optional `setup()`, and a `default` function that calls workflows only.
3. Add `scripts/run-<type>.sh` using `_run.sh` and a matching `package.json` script if it is a headline test.

## Run and verify

```bash
k6 run tests/smoke/<smoke-test>.js
k6 run --quiet --vus 1 --duration 10s tests/load/<read-load>.js        # quick check
THINK_TIME=0.2 k6 run --vus 1 --duration 6s tests/endpoints/<test>.js
ENVIRONMENT=staging BASE_URL=https://your-api.example.com k6 run tests/load/<test>.js
scripts/run-load.sh                      # also writes results/*.json and results/*-report.html
ALLOW_HEAVY=true scripts/run-stress.sh   # only against an environment you own
```

After changes, run the smoke test plus the changed script briefly (`--vus 1 --duration 5s`) and confirm `checks_failed` is 0%. Do not run full-scale stress/spike/soak against shared or public instances. `results/` contents are git-ignored.

## HTML report

Reports use k6's built-in web dashboard export (no extra dependencies): `scripts/_run.sh` and the CI workflow set `K6_WEB_DASHBOARD=true`, `K6_WEB_DASHBOARD_PORT=-1` (no live server), `K6_WEB_DASHBOARD_PERIOD=2s` and `K6_WEB_DASHBOARD_EXPORT=results/<name>-report.html`. Runs shorter than a couple of periods skip report generation. Keep reports out of git (`results/` is ignored).

## Environment variables

`ENVIRONMENT`, `BASE_URL`, credential variables (here `ADMIN_USERNAME`, `ADMIN_PASSWORD`; rename for your API), `VU_SCALE`, `THINK_TIME`, `SOAK_DURATION`, `P95_MS`, `P99_MS`, `ALLOW_HEAVY` (see `.env.example`). k6 reads real environment variables or `-e`; only the `scripts/` wrappers load `.env`.

## Reference implementation notes (Restful Booker)

`/ping` returns 201, successful `DELETE` returns 201, create returns 200 with `bookingid`, auth uses `Cookie: token=<token>`, and a failed `/auth` returns 200 with `{"reason":"Bad credentials"}`. The public instance is shared and resets about every 10 minutes. These are examples of API-specific behaviour to discover and encode for your own API.
