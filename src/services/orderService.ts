import { findProduct } from '../data/products';
import { OrderRequest, OrderPricing } from '../models/order';

// Simple incremental order id generator (in-memory)
let nextOrderId = 1000;

function centsToDecimalString(cents: number) {
  return (cents / 100).toFixed(2);
}

function roundCents(n: number) {
  return Math.round(n);
}

export function priceOrder(req: OrderRequest): OrderPricing {
  const items: OrderPricing['items'] = [];
  let totalExcl = 0;
  let totalVat = 0;

  for (const it of req.order.items) {
    const product = findProduct(it.product_id);
    if (!product) throw new Error(`product not found: ${it.product_id}`);
    const priceExclCents = product.priceCents * it.quantity;
    const vatCents = roundCents((priceExclCents * product.vatPercent) / 100);

    items.push({
      product_id: product.id,
      quantity: it.quantity,
      price: centsToDecimalString(priceExclCents),
      vat: centsToDecimalString(vatCents)
    });

    totalExcl += priceExclCents;
    totalVat += vatCents;
  }

  const order_id = nextOrderId++;

  return {
    order_id,
    order_price: centsToDecimalString(totalExcl),
    order_vat: centsToDecimalString(totalVat),
    items
  };
}

export default { priceOrder };
