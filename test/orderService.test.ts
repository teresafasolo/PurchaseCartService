import request from 'supertest';
import app from '../src/app';

describe('Orders API', () => {
  test('prices an order and returns expected structure', async () => {
    const res = await request(app)
      .post('/orders')
      .send({
        order: {
          items: [
            { product_id: 1, quantity: 1 },
            { product_id: 2, quantity: 5 },
            { product_id: 3, quantity: 1 }
          ]
        }
      })
      .expect(201);

    // New response shape: order_id, order_price (string), order_vat (string), items with price/vat as strings
    expect(res.body.order_id).toBeDefined();
    expect(res.body.order_price).toBeDefined();
    expect(res.body.order_vat).toBeDefined();
    expect(Array.isArray(res.body.items)).toBe(true);
    expect(res.body.items.length).toBe(3);

    // basic math check: sum of item.price equals order_price (compare in cents to avoid float issues)
    const sumCents = res.body.items.reduce((s: number, it: any) => {
      const p = typeof it.price === 'string' ? parseFloat(it.price) : it.price;
      return s + Math.round(p * 100);
    }, 0);
    const orderPriceCents = Math.round(parseFloat(res.body.order_price) * 100);
    expect(sumCents).toBe(orderPriceCents);
    const sumVatCents = res.body.items.reduce((s: number, it: any) => {
      const v = typeof it.vat === 'string' ? parseFloat(it.vat) : it.vat;
      return s + Math.round(v * 100);
    }, 0);
    const orderVatCents = Math.round(parseFloat(res.body.order_vat) * 100);
    expect(sumVatCents).toBe(orderVatCents);
  });

  test('returns 400 for unknown product', async () => {
    const res = await request(app)
      .post('/orders')
      .send({ order: { items: [{ product_id: 999, quantity: 1 }] } })
      .expect(400);

    expect(res.body.error).toContain('product not found');
  });
});
