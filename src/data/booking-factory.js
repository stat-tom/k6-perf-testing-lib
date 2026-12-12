import { pickBookingTemplate } from './test-data.js';

// Builds a unique booking per VU/iteration so that records created by one
// virtual user can be told apart from the rest of the shared data set.
export function createBookingPayload() {
  const template = pickBookingTemplate();
  return {
    ...template,
    firstname: `User${__VU}`,
    lastname: `LoadTest${__ITER}`,
  };
}

export function createPartialUpdatePayload() {
  return {
    firstname: `Patched${__VU}`,
    additionalneeds: 'Dinner',
  };
}
