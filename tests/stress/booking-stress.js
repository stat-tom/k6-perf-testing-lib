import exec from 'k6/execution';
import { environment } from '../../config/environments.js';
import { stressScenario } from '../../config/scenarios.js';
import { relaxedThresholds } from '../../config/thresholds.js';
import { requireHeavyTestAllowed } from '../../src/helpers/guards.js';
import { login } from '../../src/services/auth-service.js';
import { lifecycleWorkflow, readWorkflow } from '../../src/workflows/booking-workflows.js';
import { think } from '../../src/helpers/sleep.js';

export const options = {
  stages: stressScenario.stages,
  thresholds: relaxedThresholds,
};

export function setup() {
  requireHeavyTestAllowed();
  const token = login(environment.baseUrl);
  if (!token) {
    exec.test.abort('Could not authenticate; check ADMIN_USERNAME/ADMIN_PASSWORD');
  }
  return { token };
}

// 80% reads / 20% full lifecycles.
export default function (data) {
  if (Math.random() < 0.8) {
    readWorkflow(environment.baseUrl);
  } else {
    lifecycleWorkflow(environment.baseUrl, data.token);
  }
  think();
}
