import { BaseService, route } from '../base.service';
import {
  InitiateBulkChargeRequest,
  ListBulkChargesRequest,
  PaystackModuleOptions,
} from '../interfaces';
import { PaystackPaginatedResponse, PaystackResponse } from '../types';

export class BulkChargeService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async initiate(data: InitiateBulkChargeRequest): Promise<PaystackResponse> {
    return this.post('/bulkcharge', data);
  }

  async list(params?: ListBulkChargesRequest): Promise<PaystackPaginatedResponse> {
    return this.get('/bulkcharge', params);
  }

  async fetch(code: string): Promise<PaystackResponse> {
    return this.get(route`/bulkcharge/${code}`);
  }

  async charges(code: string, params?: ListBulkChargesRequest): Promise<PaystackPaginatedResponse> {
    return this.get(route`/bulkcharge/${code}/charges`, params);
  }

  async pause(code: string): Promise<PaystackResponse> {
    return this.get(route`/bulkcharge/pause/${code}`);
  }

  async resume(code: string): Promise<PaystackResponse> {
    return this.get(route`/bulkcharge/resume/${code}`);
  }
}
