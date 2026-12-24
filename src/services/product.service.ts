import { BaseService, route } from '../base.service';
import {
  CreateProductRequest,
  ListProductsRequest,
  PaystackModuleOptions,
  UpdateProductRequest,
} from '../interfaces';
import { PaystackPaginatedResponse, PaystackResponse } from '../types';

export class ProductService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async create(data: CreateProductRequest): Promise<PaystackResponse> {
    return this.post('/product', data);
  }

  async list(params?: ListProductsRequest): Promise<PaystackPaginatedResponse> {
    return this.get('/product', params);
  }

  async fetch(id: number | string): Promise<PaystackResponse> {
    return this.get(route`/product/${id}`);
  }

  async update(id: number | string, data: UpdateProductRequest): Promise<PaystackResponse> {
    return this.put(route`/product/${id}`, data);
  }

  async remove(id: number | string): Promise<PaystackResponse> {
    return this.delete(route`/product/${id}`);
  }
}
