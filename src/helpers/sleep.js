import { sleep } from 'k6';

const thinkTime = parseFloat(__ENV.THINK_TIME);

// Pauses a virtual user for roughly `THINK_TIME` seconds (default 1),
// with +/-50% jitter so VUs do not move in lock step.
export function think() {
  const base = Number.isNaN(thinkTime) ? 1 : thinkTime;
  sleep(base * (0.5 + Math.random()));
}
