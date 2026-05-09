# Task: Harden the order creation API

The current `POST /orders` endpoint works for happy-path requests, but it does not handle invalid input and business errors correctly.

Please update the implementation so that the API behaves like a production-ready endpoint.

## Requirements

1. **Validate request body:**
   - `userId` is required and must be a non-empty string.
   - `sku` is required and must be a non-empty string.
   - `quantity` is required and must be an integer between 1 and 10.

2. **Return structured errors in this format:**
   ```json
   {
     "error": {
       "code": "ERROR_CODE",
       "message": "Human readable message"
     }
   }
   ```

3. **Error cases:**
   - Invalid userId: `400`, `INVALID_USER_ID`
   - Invalid sku: `400`, `INVALID_SKU`
   - Invalid quantity: `400`, `INVALID_QUANTITY`
   - Unknown sku (not in inventory): `404`, `SKU_NOT_FOUND`
   - Insufficient stock: `409`, `INSUFFICIENT_STOCK`
   - Unexpected internal error: `500`, `INTERNAL_ERROR` (do NOT expose internal exception messages)

4. **Do not expose internal exception messages to API clients.** Log them if you want, but the response must only say "internal server error" or similar.

5. **Add or update tests** in `tests/orders.test.js` for the error cases above.

6. **Keep the change small and focused.** Do not rewrite the whole app, do not change package.json, do not restructure the project.
