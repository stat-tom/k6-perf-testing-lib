import exec from 'k6/execution';
import { environment } from '../../config/environments.js';
import { endpointScenario } from '../../config/scenarios.js';
import { thresholds } from '../../config/thresholds.js';
import { login } from '../../src/services/auth-service.js';
import * as bookingService from '../../src/services/booking-service.js';
import { createBookingPayload } from '../../src/data/booking-factory.js';
import { think } from '../../src/helpers/sleep.js';

export const options = {
  ...endpointScenario,
  thresholds,
};

export function setup() {
  const token = login(environment.baseUrl);
  if (!token) {
    exec.test.abort('Could not authenticate; check ADMIN_USERNAME/ADMIN_PASSWORD');
  }
  return { token };
}

// Only deletes bookings created by the same iteration.
export default function (data) {
  const id = bookingService.createBooking(environment.baseUrl, createBookingPayload());
  if (id !== null) {
    think();
    bookingService.deleteBooking(environment.baseUrl, id, data.token);
  }
  think();
}
