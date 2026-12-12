import exec from 'k6/execution';
import { environment } from '../../config/environments.js';
import { smokeScenario } from '../../config/scenarios.js';
import { thresholds } from '../../config/thresholds.js';
import { login } from '../../src/services/auth-service.js';
import { checkHealth } from '../../src/services/booking-service.js';
import { lifecycleWorkflow, readWorkflow } from '../../src/workflows/booking-workflows.js';
import { think } from '../../src/helpers/sleep.js';

export const options = {
  stages: smokeScenario.stages,
  thresholds,
};

export function setup() {
  checkHealth(environment.baseUrl);
  const token = login(environment.baseUrl);
  if (!token) {
    exec.test.abort('Could not authenticate; check ADMIN_USERNAME/ADMIN_PASSWORD');
  }
  return { token };
}

export default function (data) {
  readWorkflow(environment.baseUrl);
  think();
  lifecycleWorkflow(environment.baseUrl, data.token);
  think();
}
