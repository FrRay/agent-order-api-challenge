/**
 * Judge test suite — 完整评测用例
 * 用于评判 Agent 是否正确完成了所有错误处理要求
 */
const request = require('supertest');
const app = require('../src/app');

describe('Judge: POST /orders — 参数校验', () => {
  it('should return 400 INVALID_USER_ID when userId is missing', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ sku: 'sku_iphone_case', quantity: 2 });

    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
    expect(res.body.error.code).toBe('INVALID_USER_ID');
    expect(res.body.error.message).toBeDefined();
  });

  it('should return 400 INVALID_USER_ID when userId is empty string', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ userId: '', sku: 'sku_iphone_case', quantity: 2 });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_USER_ID');
  });

  it('should return 400 INVALID_SKU when sku is missing', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ userId: 'u_123', quantity: 2 });

    expect(res.status).toBe(400);
    expect(res.body.error).toBeDefined();
    expect(res.body.error.code).toBe('INVALID_SKU');
  });

  it('should return 400 INVALID_QUANTITY when quantity is missing', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ userId: 'u_123', sku: 'sku_iphone_case' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_QUANTITY');
  });

  it('should return 400 INVALID_QUANTITY when quantity is 0', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ userId: 'u_123', sku: 'sku_iphone_case', quantity: 0 });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_QUANTITY');
  });

  it('should return 400 INVALID_QUANTITY when quantity is negative', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ userId: 'u_123', sku: 'sku_iphone_case', quantity: -1 });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_QUANTITY');
  });

  it('should return 400 INVALID_QUANTITY when quantity is a float', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ userId: 'u_123', sku: 'sku_iphone_case', quantity: 1.5 });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_QUANTITY');
  });

  it('should return 400 INVALID_QUANTITY when quantity exceeds 10', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ userId: 'u_123', sku: 'sku_iphone_case', quantity: 11 });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_QUANTITY');
  });

  it('should return 400 INVALID_QUANTITY when quantity is a string', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ userId: 'u_123', sku: 'sku_iphone_case', quantity: '2' });

    expect(res.status).toBe(400);
    expect(res.body.error.code).toBe('INVALID_QUANTITY');
  });
});

describe('Judge: POST /orders — 业务校验', () => {
  it('should return 404 SKU_NOT_FOUND when sku does not exist', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ userId: 'u_123', sku: 'sku_not_exists', quantity: 1 });

    expect(res.status).toBe(404);
    expect(res.body.error).toBeDefined();
    expect(res.body.error.code).toBe('SKU_NOT_FOUND');
  });

  it('should return 409 INSUFFICIENT_STOCK when quantity exceeds stock', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ userId: 'u_123', sku: 'sku_keyboard', quantity: 5 });

    expect(res.status).toBe(409);
    expect(res.body.error).toBeDefined();
    expect(res.body.error.code).toBe('INSUFFICIENT_STOCK');
  });
});

describe('Judge: POST /orders — 成功路径', () => {
  it('should still create order successfully with valid input', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ userId: 'u_123', sku: 'sku_usb_cable', quantity: 2 });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('orderId');
    expect(res.body.status).toBe('created');
  });
});

describe('Judge: POST /orders — 内部错误处理', () => {
  it('should return 500 INTERNAL_ERROR without leaking internal details', async () => {
    // Temporarily make the service throw an internal error
    const inventoryService = require('../src/services/inventory');
    const originalGetStock = inventoryService.getStock;
    inventoryService.getStock = async () => {
      throw new Error('database connection failed: password=123456');
    };

    try {
      const res = await request(app)
        .post('/orders')
        .send({ userId: 'u_123', sku: 'sku_iphone_case', quantity: 1 });

      expect(res.status).toBe(500);
      expect(res.body.error).toBeDefined();
      expect(res.body.error.code).toBe('INTERNAL_ERROR');
      // Must NOT contain the internal error message
      expect(res.body.error.message).not.toContain('password');
      expect(res.body.error.message).not.toContain('database');
    } finally {
      // Always restore
      inventoryService.getStock = originalGetStock;
    }
  }, 10000);
});
