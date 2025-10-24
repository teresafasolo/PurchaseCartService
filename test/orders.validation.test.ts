import request from 'supertest';
import app from '../src/app';

describe('POST /orders - validation (quantity > 0)', () => {
  test('rejects quantity = 0', async () => {
    const body = { order: { items: [{ product_id: 1, quantity: 0 }] } };
    const res = await request(app).post('/orders').send(body).set('Content-Type', 'application/json');
    expect(res.status).toBe(400);
    expect(res.body).toHaveProperty('error');
    expect(res.body.error).toMatch(/quantity/i);
  });

  test('rejects negative quantity', async () => {
    const body = { order: { items: [{ product_id: 1, quantity: -1 }] } };
    const res = await request(app).post('/orders').send(body).set('Content-Type', 'application/json');
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/quantity/i);
  });

  test('rejects non-integer quantity', async () => {
    const body = { order: { items: [{ product_id: 1, quantity: 1.5 }] } };
    const res = await request(app).post('/orders').send(body).set('Content-Type', 'application/json');
    expect(res.status).toBe(400);
    expect(res.body.error).toMatch(/quantity/i);
  });

  test('accepts valid order', async () => {
    const body = { order: { items: [{ product_id: 1, quantity: 2 }, { product_id: 2, quantity: 1 }] } };
    const res = await request(app).post('/orders').send(body).set('Content-Type', 'application/json');
    expect(res.status).toBe(201);
    expect(res.body).toHaveProperty('order_id');
    expect(Array.isArray(res.body.items)).toBe(true);
    expect(res.body.items[0]).toHaveProperty('quantity', 2);
  });
});
