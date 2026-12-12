import exec from 'k6/execution';
import { environment } from '../../config/environments.js';

// The public Restful Booker instance is shared with other users, so
// high-volume tests must be enabled explicitly.
export function requireHeavyTestAllowed() {
  if (environment.isPublicInstance && __ENV.ALLOW_HEAVY !== 'true') {
    exec.test.abort(
      `Refusing to run a heavy test against the shared public instance (${environment.baseUrl}). ` +
        'Use your own deployment (ENVIRONMENT/BASE_URL) or set ALLOW_HEAVY=true to override.'
    );
  }
}
