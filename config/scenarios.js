import { environment } from './environments.js';

// Scales every stage target. The shared public instance defaults to a quarter
// of the nominal load; override with VU_SCALE.
const defaultScale = environment.isPublicInstance ? 0.25 : 1;
const parsedScale = parseFloat(__ENV.VU_SCALE);
const scale = Number.isNaN(parsedScale) ? defaultScale : parsedScale;

export function scaleStages(stages) {
  return stages.map(({ duration, target }) => ({
    duration,
    target: target === 0 ? 0 : Math.max(1, Math.round(target * scale)),
  }));
}

export const smokeScenario = {
  stages: [
    { duration: '30s', target: 1 },
    { duration: '30s', target: 2 },
    { duration: '10s', target: 0 },
  ],
};

export const loadScenario = {
  stages: scaleStages([
    { duration: '1m', target: 20 },
    { duration: '3m', target: 50 },
    { duration: '5m', target: 50 },
    { duration: '1m', target: 0 },
  ]),
};

export const stressScenario = {
  stages: scaleStages([
    { duration: '2m', target: 20 },
    { duration: '2m', target: 50 },
    { duration: '2m', target: 100 },
    { duration: '2m', target: 150 },
    { duration: '2m', target: 200 },
    { duration: '2m', target: 0 },
  ]),
};

export const spikeScenario = {
  stages: scaleStages([
    { duration: '1m', target: 10 },
    { duration: '30s', target: 150 },
    { duration: '2m', target: 150 },
    { duration: '30s', target: 10 },
    { duration: '1m', target: 10 },
    { duration: '30s', target: 0 },
  ]),
};

export const soakScenario = {
  stages: scaleStages([
    { duration: '5m', target: 30 },
    { duration: __ENV.SOAK_DURATION || '1h', target: 30 },
    { duration: '5m', target: 0 },
  ]),
};

// Constant low load used by the single-endpoint tests.
export const endpointScenario = {
  vus: 2,
  duration: '30s',
};
