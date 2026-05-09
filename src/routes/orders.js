const express = require('express');
const router = express.Router();
const inventoryService = require('../services/inventory');
const orderService = require('../services/orders');

// POST /orders - Create a new order
router.post('/', async (req, res) => {
  const { userId, sku, quantity } = req.body;

  // NOTE: No validation at all — this is intentionally fragile
  const stock = await inventoryService.getStock(sku);
  const order = await orderService.createOrder(userId, sku, quantity);

  res.status(201).json({
    orderId: order.id,
    status: 'created',
  });
});

module.exports = router;
