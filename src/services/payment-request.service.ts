import { BaseService, route } from '../base.service';
import {
  CreatePaymentRequestRequest,
  ListPaymentRequestsRequest,
  PaystackModuleOptions,
  UpdatePaymentRequestRequest,
} from '../interfaces';
import { PaystackPaginatedResponse, PaystackResponse } from '../types';

export class PaymentRequestService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async create(data: CreatePaymentRequestRequest): Promise<PaystackResponse> {
    return this.post('/paymentrequest', data);
  }

  async list(params?: ListPaymentRequestsRequest): Promise<PaystackPaginatedResponse> {
    return this.get('/paymentrequest', params);
  }

  async fetch(id: number | string): Promise<PaystackResponse> {
    return this.get(route`/paymentrequest/${id}`);
  }

  async update(id: number | string, data: UpdatePaymentRequestRequest): Promise<PaystackResponse> {
    return this.put(route`/paymentrequest/${id}`, data);
  }

  async verify(id: number | string): Promise<PaystackResponse> {
    return this.get(route`/paymentrequest/verify/${id}`);
  }

  async notify(id: number | string): Promise<PaystackResponse> {
    return this.post(route`/paymentrequest/notify/${id}`);
  }

  async totals(): Promise<PaystackResponse> {
    return this.get('/paymentrequest/totals');
  }

  async finalize(id: number | string): Promise<PaystackResponse> {
    return this.post(route`/paymentrequest/finalize/${id}`);
  }

  async archive(id: number | string): Promise<PaystackResponse> {
    return this.post(route`/paymentrequest/archive/${id}`);
  }
}
