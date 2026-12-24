export interface CreateProductRequest {
  name: string;
  description: string;
  price: number;
  currency: string;
  unlimited?: boolean;
  quantity?: number;
  split_code?: string;
  metadata?: Record<string, any>;
}

export type UpdateProductRequest = Partial<CreateProductRequest>;

export interface ListProductsRequest {
  perPage?: number;
  page?: number;
  active?: boolean;
  from?: string;
  to?: string;
}
