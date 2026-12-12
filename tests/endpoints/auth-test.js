import { environment } from '../../config/environments.js';
import { endpointScenario } from '../../config/scenarios.js';
import { thresholds } from '../../config/thresholds.js';
import { login } from '../../src/services/auth-service.js';
import { think } from '../../src/helpers/sleep.js';

export const options = {
  ...endpointScenario,
  thresholds,
};

// Measures login performance under concurrent logins.
export default function () {
  login(environment.baseUrl);
  think();
}
