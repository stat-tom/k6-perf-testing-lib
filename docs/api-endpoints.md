# API endpoints

Source: <https://restful-booker.herokuapp.com/apidoc/>

| Resource | Method | Endpoint | Purpose | Auth | Success |
| --- | --- | --- | --- | --- | --- |
| Authentication | POST | `/auth` | Generate token | – | 200 |
| Health | GET | `/ping` | Health check | – | 201 |
| Bookings | GET | `/booking` | List booking ids | – | 200 |
| Bookings | GET | `/booking/{id}` | Get booking | – | 200 |
| Bookings | POST | `/booking` | Create booking | – | 200 |
| Bookings | PUT | `/booking/{id}` | Update booking | `Cookie: token=<token>` | 200 |
| Bookings | PATCH | `/booking/{id}` | Partial update | `Cookie: token=<token>` | 200 |
| Bookings | DELETE | `/booking/{id}` | Delete booking | `Cookie: token=<token>` | 201 |

Requests send `Content-Type: application/json` and `Accept: application/json`. A failed login still returns 200 with `{"reason":"Bad credentials"}`, so the auth service also verifies that a token is present.
