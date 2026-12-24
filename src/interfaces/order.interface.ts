export interface CreateOrderRequest {
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  currency: string;
  items: Array<{ item: string | number; type: string; quantity: number; amount?: number }>;
  shipping: Record<string, any>;
  is_gift?: boolean;
  pay_for_me?: boolean;
}

export interface ListOrdersRequest {
  perPage?: number;
  page?: number;
  from?: string;
  to?: string;
}
