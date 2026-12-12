export const ENDPOINTS = {
  AUTH: '/auth',
  PING: '/ping',
  BOOKINGS: '/booking',
  bookingById: (id) => `/booking/${id}`,
};

// Request names used as the `name` tag so that per-id URLs are grouped into a
// single series instead of creating one metric series per booking.
export const REQUEST_NAMES = {
  AUTH: 'POST /auth',
  PING: 'GET /ping',
  LIST_BOOKINGS: 'GET /booking',
  GET_BOOKING: 'GET /booking/{id}',
  CREATE_BOOKING: 'POST /booking',
  UPDATE_BOOKING: 'PUT /booking/{id}',
  PATCH_BOOKING: 'PATCH /booking/{id}',
  DELETE_BOOKING: 'DELETE /booking/{id}',
};
