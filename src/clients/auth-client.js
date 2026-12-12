import * as client from './http-client.js';
import { ENDPOINTS, REQUEST_NAMES } from '../constants/endpoints.js';

export function createToken(baseUrl, credentials) {
  return client.post(`${baseUrl}${ENDPOINTS.AUTH}`, credentials, {
    tags: { name: REQUEST_NAMES.AUTH },
  });
}
