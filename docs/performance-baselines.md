# Performance baselines

The thresholds in `config/thresholds.js` are illustrative. Derive real SLAs from requirements and measured baselines:

1. Run the smoke and load tests several times against a dedicated, stable environment.
2. Record p50/p90/p95/p99 of `http_req_duration`, failure rate and throughput from `results/*-summary.json`.
3. Set thresholds slightly above the observed baseline, then tighten them as the system matures.
4. Re-run after significant changes and compare against the recorded values.

| Date | Environment | Test | p95 (ms) | p99 (ms) | Failure rate | Req/s |
| --- | --- | --- | --- | --- | --- | --- |
| _tbd_ | | | | | | |

Latency to the public Heroku-hosted instance depends on your network and its shared load, so it is not a valid baseline.
