import { check } from 'k6';
import * as bookingClient from '../clients/booking-client.js';
import { checkStatus, parseJson } from '../helpers/checks.js';
import {
  bookingCreated,
  bookingRetrieved,
  bookingUpdated,
  bookingDeleted,
  bookingCreationDuration,
  bookingUpdateDuration,
} from '../helpers/metrics.js';
import { HTTP_STATUS } from '../constants/http-status.js';

export function checkHealth(baseUrl) {
  const response = bookingClient.ping(baseUrl);
  checkStatus(response, HTTP_STATUS.CREATED, 'ping');
  return response;
}

// Returns the list of booking ids, or an empty array when the call failed.
export function getBookingIds(baseUrl) {
  const response = bookingClient.listBookings(baseUrl);
  const body = parseJson(response);
  check(response, {
    'list bookings: status is 200': (r) => r.status === HTTP_STATUS.OK,
    'list bookings: body is an array': () => Array.isArray(body),
  });
  return Array.isArray(body) ? body.map((entry) => entry.bookingid) : [];
}

export function getBooking(baseUrl, id) {
  const response = bookingClient.getBooking(baseUrl, id);
  const body = parseJson(response);
  const ok = check(response, {
    'get booking: status is 200': (r) => r.status === HTTP_STATUS.OK,
    'get booking: has firstname': () => !!body && typeof body.firstname === 'string',
  });
  if (ok) {
    bookingRetrieved.add(1);
  }
  return response;
}

// Returns the created booking id, or null when creation failed.
export function createBooking(baseUrl, payload) {
  const response = bookingClient.createBooking(baseUrl, payload);
  const body = parseJson(response);
  const id = body && body.bookingid ? body.bookingid : null;

  bookingCreationDuration.add(response.timings.duration);
  const ok = check(response, {
    'create booking: status is 200': (r) => r.status === HTTP_STATUS.OK,
    'create booking: returns an id': () => id !== null,
  });
  if (ok) {
    bookingCreated.add(1);
  }
  return id;
}

export function updateBooking(baseUrl, id, payload, token) {
  const response = bookingClient.updateBooking(baseUrl, id, payload, token);
  bookingUpdateDuration.add(response.timings.duration);
  if (checkStatus(response, HTTP_STATUS.OK, 'update booking')) {
    bookingUpdated.add(1);
  }
  return response;
}

export function patchBooking(baseUrl, id, payload, token) {
  const response = bookingClient.patchBooking(baseUrl, id, payload, token);
  if (checkStatus(response, HTTP_STATUS.OK, 'patch booking')) {
    bookingUpdated.add(1);
  }
  return response;
}

export function deleteBooking(baseUrl, id, token) {
  const response = bookingClient.deleteBooking(baseUrl, id, token);
  // Restful Booker answers a successful delete with 201 Created.
  if (checkStatus(response, HTTP_STATUS.CREATED, 'delete booking')) {
    bookingDeleted.add(1);
  }
  return response;
}
