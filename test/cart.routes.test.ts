import request from 'supertest';
import app from '../src/app';
import cartService from '../src/services/cartService';

describe('Cart routes', () => {
  beforeEach(() => {
    (cartService as any).cart = { items: [] };
  });

  test('GET /cart returns empty cart', async () => {
    const res = await request(app).get('/cart').expect(200);
    expect(res.body).toHaveProperty('items');
    expect(Array.isArray(res.body.items)).toBe(true);
    expect(res.body.items.length).toBe(0);
  });

  test('POST /cart/items validates missing fields', async () => {
    const res = await request(app).post('/cart/items').send({ name: 'banana' }).expect(400);
    expect(res.body).toHaveProperty('error');
    expect(res.body.error).toMatch(/name, quantity and priceCents are required/);
  });

  test('POST /cart/items creates item', async () => {
    const res = await request(app)
      .post('/cart/items')
      .send({ name: 'banana', quantity: 3, priceCents: 120 })
      .expect(201);

    expect(res.body).toHaveProperty('id');
    expect(res.body).toMatchObject({ name: 'banana', quantity: 3, priceCents: 120 });

    const getRes = await request(app).get('/cart').expect(200);
    expect(getRes.body.items.length).toBe(1);
  });

  test('DELETE /cart/items/:id returns 204 when removed', async () => {
    const added = cartService.addItem({ name: 'pear', quantity: 1, priceCents: 200 });
    await request(app).delete(`/cart/items/${added.id}`).expect(204);
  });

  test('DELETE /cart/items/:id returns 404 when not found', async () => {
    await request(app).delete('/cart/items/nonexistent').expect(404);
  });
});
