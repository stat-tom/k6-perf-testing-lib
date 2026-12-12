import * as client from './http-client.js';
import { ENDPOINTS, REQUEST_NAMES } from '../constants/endpoints.js';

function authHeaders(token) {
  return { Cookie: `token=${token}` };
}

export function ping(baseUrl) {
  return client.get(`${baseUrl}${ENDPOINTS.PING}`, {
    tags: { name: REQUEST_NAMES.PING },
  });
}

export function listBookings(baseUrl) {
  return client.get(`${baseUrl}${ENDPOINTS.BOOKINGS}`, {
    tags: { name: REQUEST_NAMES.LIST_BOOKINGS },
  });
}

export function getBooking(baseUrl, id) {
  return client.get(`${baseUrl}${ENDPOINTS.bookingById(id)}`, {
    tags: { name: REQUEST_NAMES.GET_BOOKING },
  });
}

export function createBooking(baseUrl, payload) {
  return client.post(`${baseUrl}${ENDPOINTS.BOOKINGS}`, payload, {
    tags: { name: REQUEST_NAMES.CREATE_BOOKING },
  });
}

export function updateBooking(baseUrl, id, payload, token) {
  return client.put(`${baseUrl}${ENDPOINTS.bookingById(id)}`, payload, {
    headers: authHeaders(token),
    tags: { name: REQUEST_NAMES.UPDATE_BOOKING },
  });
}

export function patchBooking(baseUrl, id, payload, token) {
  return client.patch(`${baseUrl}${ENDPOINTS.bookingById(id)}`, payload, {
    headers: authHeaders(token),
    tags: { name: REQUEST_NAMES.PATCH_BOOKING },
  });
}

export function deleteBooking(baseUrl, id, token) {
  return client.del(`${baseUrl}${ENDPOINTS.bookingById(id)}`, {
    headers: authHeaders(token),
    tags: { name: REQUEST_NAMES.DELETE_BOOKING },
  });
}
