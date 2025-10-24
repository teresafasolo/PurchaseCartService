import { Router } from 'express';
import orderService from '../services/orderService';
import { OrderRequest } from '../models/order';

const router = Router();

router.post('/', (req, res) => {
  try {
    const body = req.body as OrderRequest;
    if (!body || !Array.isArray(body.order?.items)) {
      return res.status(400).json({ error: 'invalid request body' });
    }

    // Validate each item: product_id present and quantity > 0 integer
    for (const it of body.order.items) {
      if (typeof it.product_id !== 'number' || !Number.isInteger(it.product_id)) {
        return res.status(400).json({ error: `invalid product_id: ${it.product_id}` });
      }
      if (typeof it.quantity !== 'number' || !Number.isInteger(it.quantity) || it.quantity <= 0) {
        return res.status(400).json({ error: `invalid quantity for product ${it.product_id}: ${it.quantity}` });
      }
    }

    const pricing = orderService.priceOrder(body);
    return res.status(201).json(pricing);
  } catch (err: any) {
    return res.status(400).json({ error: err.message });
  }
});

export default router;
