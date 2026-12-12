import { SharedArray } from 'k6/data';

// Loaded once in the init context and shared read-only between all VUs.
export const bookingTemplates = new SharedArray('booking templates', function () {
  return JSON.parse(open('../../test-data/bookings.json'));
});

export function pickBookingTemplate() {
  return bookingTemplates[Math.floor(Math.random() * bookingTemplates.length)];
}
