export interface Product {
  id: number;
  name: string;
  priceCents: number; // price excluding VAT, in cents
  vatPercent: number; // VAT percentage e.g., 20 means 20%
}

// Simple in-memory product catalog for demo/testing.
const products: Product[] = [
  { id: 1, name: 'Widget', priceCents: 1000, vatPercent: 20 },
  { id: 2, name: 'Gadget', priceCents: 250, vatPercent: 10 },
  { id: 3, name: 'Service Fee', priceCents: 5000, vatPercent: 0 }
];

export function findProduct(id: number): Product | undefined {
  return products.find((p) => p.id === id);
}

export default products;
