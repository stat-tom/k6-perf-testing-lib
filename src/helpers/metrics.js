import { Counter, Trend } from 'k6/metrics';

export const bookingCreated = new Counter('booking_created');
export const bookingRetrieved = new Counter('booking_retrieved');
export const bookingUpdated = new Counter('booking_updated');
export const bookingDeleted = new Counter('booking_deleted');
export const authFailures = new Counter('auth_failures');

export const bookingCreationDuration = new Trend('booking_creation_duration', true);
export const bookingUpdateDuration = new Trend('booking_update_duration', true);
