import { credentials } from '../../config/environments.js';
import * as authClient from '../clients/auth-client.js';
import { checkStatus, parseJson } from '../helpers/checks.js';
import { authFailures } from '../helpers/metrics.js';
import { HTTP_STATUS } from '../constants/http-status.js';

// Returns a token, or null when authentication failed. Tokens are never logged.
export function login(baseUrl) {
  const response = authClient.createToken(baseUrl, credentials);
  const body = parseJson(response);
  const token = body && body.token ? body.token : null;

  const ok = checkStatus(response, HTTP_STATUS.OK, 'auth');
  if (!ok || !token) {
    // Restful Booker answers 200 with {"reason":"Bad credentials"} on failure.
    authFailures.add(1);
    return null;
  }
  return token;
}
