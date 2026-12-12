import { environment } from '../../config/environments.js';
import { endpointScenario } from '../../config/scenarios.js';
import { thresholds } from '../../config/thresholds.js';
import * as bookingService from '../../src/services/booking-service.js';
import { createBookingPayload } from '../../src/data/booking-factory.js';
import { think } from '../../src/helpers/sleep.js';

export const options = {
  ...endpointScenario,
  thresholds,
};

// Created bookings are left behind; Restful Booker resets its data periodically.
export default function () {
  bookingService.createBooking(environment.baseUrl, createBookingPayload());
  think();
}
