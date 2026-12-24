export interface CreateStorefrontRequest {
  name: string;
  slug: string;
  currency: string;
  description?: string;
}

export type UpdateStorefrontRequest = Partial<CreateStorefrontRequest>;

export interface ListStorefrontsRequest {
  perPage?: number;
  page?: number;
  status?: string;
}

export interface StorefrontProductsRequest {
  products: Array<number | string>;
}
