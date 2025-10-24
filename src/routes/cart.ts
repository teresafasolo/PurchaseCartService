import { Router } from 'express';
import cartService from '../services/cartService';

const router = Router();

router.get('/', (_req, res) => {
  res.json(cartService.getCart());
});

router.post('/items', (req, res) => {
  const { name, quantity, priceCents } = req.body;
  if (!name || !quantity || !priceCents) {
    return res.status(400).json({ error: 'name, quantity and priceCents are required' });
  }
  const item = cartService.addItem({ name, quantity, priceCents });
  res.status(201).json(item);
});

router.delete('/items/:id', (req, res) => {
  const removed = cartService.removeItem(req.params.id);
  if (!removed) return res.status(404).json({ error: 'item not found' });
  res.status(204).send();
});

export default router;
