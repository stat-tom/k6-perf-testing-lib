import { check } from 'k6';

export function parseJson(response) {
  try {
    return response.json();
  } catch (e) {
    return null;
  }
}

export function checkStatus(response, expectedStatus, label) {
  return check(response, {
    [`${label}: status is ${expectedStatus}`]: (r) => r.status === expectedStatus,
  });
}
