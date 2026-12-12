# Architecture

```
Scenarios (tests/)  ->  Workflows  ->  Services  ->  Clients  ->  Restful Booker API
        \________ config, data, helpers, constants (shared) ________/
```

- **Clients** (`src/clients`) build and send HTTP requests: headers, JSON bodies, the auth cookie and a `name` tag per request so per-id URLs aggregate into one metric series.
- **Services** (`src/services`) perform business operations: run checks, record custom metrics and return domain values (ids, tokens).
- **Workflows** (`src/workflows`) compose services into user flows (`readWorkflow`, `lifecycleWorkflow`).
- **Scenarios** (`tests/`) choose a workload (stages and thresholds from `config/`) and call workflows.
- **Config** separates environments, workload profiles and thresholds from scenario code.

## Authentication

`setup()` authenticates once per test and shares the token with all VUs. To measure login performance, `tests/endpoints/auth-test.js` logs in inside the VU iteration. Tokens and credentials are never logged.

## Test data

`src/data/booking-factory.js` builds unique payloads from `test-data/bookings.json` (loaded once via `SharedArray`) using `__VU` and `__ITER`.

## Extending to another API

Add endpoints in `src/constants`, a client in `src/clients`, a service in `src/services`, and a scenario in `tests/`. Extract shared pieces only when a second API actually needs them.
