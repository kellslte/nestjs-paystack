import { BaseService, route } from '../base.service';
import {
  CreateSubaccountRequest,
  ListSubaccountsRequest,
  PaystackModuleOptions,
  UpdateSubaccountRequest,
} from '../interfaces';
import { PaystackPaginatedResponse, PaystackResponse } from '../types';

export class SubaccountService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async create(data: CreateSubaccountRequest): Promise<PaystackResponse> {
    return this.post('/subaccount', data);
  }

  async list(params?: ListSubaccountsRequest): Promise<PaystackPaginatedResponse> {
    return this.get('/subaccount', params);
  }

  async fetch(code: string): Promise<PaystackResponse> {
    return this.get(route`/subaccount/${code}`);
  }

  async update(code: string, data: UpdateSubaccountRequest): Promise<PaystackResponse> {
    return this.put(route`/subaccount/${code}`, data);
  }
}
