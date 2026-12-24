import { BaseService } from '../base.service';
import { PaystackModuleOptions, UpdatePaymentSessionTimeoutRequest } from '../interfaces';
import { PaystackResponse } from '../types';

export class IntegrationService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async fetchTimeout(): Promise<PaystackResponse> {
    return this.get('/integration/payment_session_timeout');
  }

  async updateTimeout(data: UpdatePaymentSessionTimeoutRequest): Promise<PaystackResponse> {
    return this.put('/integration/payment_session_timeout', data);
  }
}
