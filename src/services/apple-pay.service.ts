import { BaseService } from '../base.service';
import {
  ListApplePayDomainsRequest,
  PaystackModuleOptions,
  RegisterApplePayDomainRequest,
} from '../interfaces';
import { PaystackResponse } from '../types';

export class ApplePayService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async registerDomain(data: RegisterApplePayDomainRequest): Promise<PaystackResponse> {
    return this.post('/apple-pay/domain', data);
  }

  async listDomains(params?: ListApplePayDomainsRequest): Promise<PaystackResponse> {
    return this.get('/apple-pay/domain', params);
  }

  async unregisterDomain(data: RegisterApplePayDomainRequest): Promise<PaystackResponse> {
    return this.delete('/apple-pay/domain', data);
  }
}
