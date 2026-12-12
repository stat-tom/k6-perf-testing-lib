import http from 'k6/http';

const JSON_HEADERS = {
  'Content-Type': 'application/json',
  Accept: 'application/json',
};

function withDefaults(params = {}) {
  return {
    ...params,
    headers: { ...JSON_HEADERS, ...(params.headers || {}) },
  };
}

export function get(url, params = {}) {
  return http.get(url, withDefaults(params));
}

export function post(url, payload, params = {}) {
  return http.post(url, JSON.stringify(payload), withDefaults(params));
}

export function put(url, payload, params = {}) {
  return http.put(url, JSON.stringify(payload), withDefaults(params));
}

export function patch(url, payload, params = {}) {
  return http.patch(url, JSON.stringify(payload), withDefaults(params));
}

export function del(url, params = {}) {
  return http.del(url, null, withDefaults(params));
}
