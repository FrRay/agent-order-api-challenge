const request = require('supertest');
const app = require('../src/app');

describe('POST /orders', () => {
  it('should create an order with valid input', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ userId: 'u_123', sku: 'sku_iphone_case', quantity: 2 });

    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('orderId');
    expect(res.body.status).toBe('created');
  });
});
