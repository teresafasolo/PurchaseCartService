export interface CartItem {
  id: string;
  name: string;
  quantity: number;
  priceCents: number;
}

export interface Cart {
  items: CartItem[];
}
