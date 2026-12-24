import { BaseService, route } from '../base.service';
import { CreateOrderRequest, ListOrdersRequest, PaystackModuleOptions } from '../interfaces';
import { PaystackPaginatedResponse, PaystackResponse } from '../types';

export class OrderService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async create(data: CreateOrderRequest): Promise<PaystackResponse> {
    return this.post('/order', data);
  }

  async list(params?: ListOrdersRequest): Promise<PaystackPaginatedResponse> {
    return this.get('/order', params);
  }

  async fetch(id: number): Promise<PaystackResponse> {
    return this.get(route`/order/${id}`);
  }

  async listByProduct(id: number): Promise<PaystackPaginatedResponse> {
    return this.get(route`/order/product/${id}`);
  }

  async validate(code: string): Promise<PaystackResponse> {
    return this.get(route`/order/${code}/validate`);
  }
}
