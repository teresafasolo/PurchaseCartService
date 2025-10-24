import cartService from '../src/services/cartService';

describe('CartService', () => {
  beforeEach(() => {
    // reset internal cart (hacky but ok for this simple scaffold)
    (cartService as any).cart = { items: [] };
  });

  test('adds and removes items', () => {
    const added = cartService.addItem({ name: 'apple', quantity: 2, priceCents: 150 });
    expect(added.id).toBeDefined();

    const cart = cartService.getCart();
    expect(cart.items.length).toBe(1);

    const removed = cartService.removeItem(added.id);
    expect(removed).toBe(true);
    expect(cartService.getCart().items.length).toBe(0);
  });
});
