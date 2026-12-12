import * as bookingService from '../services/booking-service.js';
import { createBookingPayload, createPartialUpdatePayload } from '../data/booking-factory.js';
import { think } from '../helpers/sleep.js';

// Read-only: list bookings, then fetch one of them.
export function readWorkflow(baseUrl) {
  const ids = bookingService.getBookingIds(baseUrl);
  if (ids.length === 0) {
    return;
  }
  think();
  const id = ids[Math.floor(Math.random() * ids.length)];
  bookingService.getBooking(baseUrl, id);
}

// Full lifecycle on a booking owned by the VU, so that other users' records
// on a shared instance are never modified or deleted.
export function lifecycleWorkflow(baseUrl, token) {
  const id = bookingService.createBooking(baseUrl, createBookingPayload());
  if (id === null) {
    return;
  }

  think();
  bookingService.getBooking(baseUrl, id);

  think();
  bookingService.updateBooking(baseUrl, id, createBookingPayload(), token);

  think();
  bookingService.patchBooking(baseUrl, id, createPartialUpdatePayload(), token);

  think();
  bookingService.deleteBooking(baseUrl, id, token);
}
