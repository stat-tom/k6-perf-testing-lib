import { environment } from '../../config/environments.js';
import { loadScenario } from '../../config/scenarios.js';
import { thresholds } from '../../config/thresholds.js';
import { readWorkflow } from '../../src/workflows/booking-workflows.js';
import { think } from '../../src/helpers/sleep.js';

export const options = {
  stages: loadScenario.stages,
  thresholds,
};

export default function () {
  readWorkflow(environment.baseUrl);
  think();
}
