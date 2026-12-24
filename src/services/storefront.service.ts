import { BaseService, route } from '../base.service';
import {
  CreateStorefrontRequest,
  ListStorefrontsRequest,
  PaystackModuleOptions,
  StorefrontProductsRequest,
  UpdateStorefrontRequest,
} from '../interfaces';
import { PaystackPaginatedResponse, PaystackResponse } from '../types';

export class StorefrontService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async create(data: CreateStorefrontRequest): Promise<PaystackResponse> {
    return this.post('/storefront', data);
  }

  async list(params?: ListStorefrontsRequest): Promise<PaystackPaginatedResponse> {
    return this.get('/storefront', params);
  }

  async fetch(id: number): Promise<PaystackResponse> {
    return this.get(route`/storefront/${id}`);
  }

  async update(id: number, data: UpdateStorefrontRequest): Promise<PaystackResponse> {
    return this.put(route`/storefront/${id}`, data);
  }

  async remove(id: number): Promise<PaystackResponse> {
    return this.delete(route`/storefront/${id}`);
  }

  async verifySlug(slug: string): Promise<PaystackResponse> {
    return this.get(route`/storefront/verify/${slug}`);
  }

  async orders(id: number): Promise<PaystackPaginatedResponse> {
    return this.get(route`/storefront/${id}/order`);
  }

  async addProducts(id: number, data: StorefrontProductsRequest): Promise<PaystackResponse> {
    return this.post(route`/storefront/${id}/product`, data);
  }

  async listProducts(id: number): Promise<PaystackResponse> {
    return this.get(route`/storefront/${id}/product`);
  }

  async publish(id: number): Promise<PaystackResponse> {
    return this.post(route`/storefront/${id}/publish`);
  }

  async duplicate(id: number): Promise<PaystackResponse> {
    return this.post(route`/storefront/${id}/duplicate`);
  }
}
