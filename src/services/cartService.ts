import { Cart, CartItem } from '../models/cart';
import { v4 as uuidv4 } from 'uuid';

class CartService {
  private cart: Cart = { items: [] };

  getCart(): Cart {
    return this.cart;
  }

  addItem(item: Omit<CartItem, 'id'>): CartItem {
    const newItem: CartItem = { ...item, id: uuidv4() };
    this.cart.items.push(newItem);
    return newItem;
  }

  removeItem(id: string): boolean {
    const before = this.cart.items.length;
    this.cart.items = this.cart.items.filter((i) => i.id !== id);
    return this.cart.items.length < before;
  }
}

export default new CartService();
