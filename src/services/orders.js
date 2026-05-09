let orderCounter = 0;

/**
 * Create an order record.
 * NOTE: This is a simplified in-memory implementation.
 * It does NOT validate inputs — the route handler should do that.
 */
async function createOrder(userId, sku, quantity) {
  orderCounter++;
  return {
    id: `ord_${orderCounter}`,
    userId,
    sku,
    quantity,
    createdAt: new Date().toISOString(),
  };
}

module.exports = { createOrder };
