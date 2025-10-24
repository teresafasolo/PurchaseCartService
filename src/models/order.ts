export interface OrderItemRequest {
  product_id: number;
  quantity: number;
}

export interface OrderRequest {
  order: {
    items: OrderItemRequest[];
  };
}

export interface OrderItemPricing {
  product_id: number;
  quantity: number;
  price: string | number; 
  vat: string | number;
}

export interface OrderPricing {
  order_id: number;
  order_price: string | number;
  order_vat: string | number;
  items: OrderItemPricing[];
}
