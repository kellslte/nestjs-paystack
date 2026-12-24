import { BaseService, route } from '../base.service';
import {
  AssignDedicatedAccountRequest,
  CreateDedicatedAccountRequest,
  ListDedicatedAccountsRequest,
  PaystackModuleOptions,
  RemoveDedicatedAccountSplitRequest,
  RequeryDedicatedAccountRequest,
  SplitDedicatedAccountRequest,
} from '../interfaces';
import { PaystackPaginatedResponse, PaystackResponse } from '../types';

export class DedicatedAccountService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async create(data: CreateDedicatedAccountRequest): Promise<PaystackResponse> {
    return this.post('/dedicated_account', data);
  }

  async assign(data: AssignDedicatedAccountRequest): Promise<PaystackResponse> {
    return this.post('/dedicated_account/assign', data);
  }

  async list(params?: ListDedicatedAccountsRequest): Promise<PaystackPaginatedResponse> {
    return this.get('/dedicated_account', params);
  }

  async fetch(id: number): Promise<PaystackResponse> {
    return this.get(route`/dedicated_account/${id}`);
  }

  async deactivate(id: number): Promise<PaystackResponse> {
    return this.delete(route`/dedicated_account/${id}`);
  }

  async requery(params?: RequeryDedicatedAccountRequest): Promise<PaystackResponse> {
    return this.get('/dedicated_account/requery', params);
  }

  async split(data: SplitDedicatedAccountRequest): Promise<PaystackResponse> {
    return this.post('/dedicated_account/split', data);
  }

  async removeSplit(data: RemoveDedicatedAccountSplitRequest): Promise<PaystackResponse> {
    return this.delete('/dedicated_account/split', data);
  }

  async providers(): Promise<PaystackResponse> {
    return this.get('/dedicated_account/available_providers');
  }
}
