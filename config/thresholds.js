// Illustrative thresholds. Replace them with SLAs derived from real
// requirements and measured baselines (see docs/performance-baselines.md).
const p95 = __ENV.P95_MS || '500';
const p99 = __ENV.P99_MS || '1000';

export const thresholds = {
  http_req_failed: ['rate<0.01'],
  http_req_duration: [`p(95)<${p95}`, `p(99)<${p99}`],
  checks: ['rate>0.99'],
};

// Stress and spike tests deliberately push past capacity, so they tolerate
// more degradation while still catching a total collapse.
export const relaxedThresholds = {
  http_req_failed: ['rate<0.05'],
  http_req_duration: ['p(95)<2000'],
  checks: ['rate>0.95'],
};
