import { environment } from '../../config/environments.js';
import { endpointScenario } from '../../config/scenarios.js';
import { thresholds } from '../../config/thresholds.js';
import { readWorkflow } from '../../src/workflows/booking-workflows.js';
import { think } from '../../src/helpers/sleep.js';

export const options = {
  ...endpointScenario,
  thresholds,
};

export default function () {
  readWorkflow(environment.baseUrl);
  think();
}
