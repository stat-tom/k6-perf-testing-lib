import exec from 'k6/execution';
import { environment } from '../../config/environments.js';
import { loadScenario } from '../../config/scenarios.js';
import { thresholds } from '../../config/thresholds.js';
import { login } from '../../src/services/auth-service.js';
import { lifecycleWorkflow } from '../../src/workflows/booking-workflows.js';
import { think } from '../../src/helpers/sleep.js';

export const options = {
  stages: loadScenario.stages,
  thresholds,
};

// setup() runs once per test; all VUs share this admin token.
export function setup() {
  const token = login(environment.baseUrl);
  if (!token) {
    exec.test.abort('Could not authenticate; check ADMIN_USERNAME/ADMIN_PASSWORD');
  }
  return { token };
}

export default function (data) {
  lifecycleWorkflow(environment.baseUrl, data.token);
  think();
}
