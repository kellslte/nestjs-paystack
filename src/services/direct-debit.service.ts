import { BaseService } from '../base.service';
import {
  ListDirectDebitMandateAuthorizationsRequest,
  PaystackModuleOptions,
  TriggerDirectDebitActivationChargeRequest,
} from '../interfaces';
import { PaystackPaginatedResponse, PaystackResponse } from '../types';

export class DirectDebitService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async triggerActivationCharge(
    data: TriggerDirectDebitActivationChargeRequest,
  ): Promise<PaystackResponse> {
    return this.put('/directdebit/activation-charge', data);
  }

  async listMandateAuthorizations(
    params?: ListDirectDebitMandateAuthorizationsRequest,
  ): Promise<PaystackPaginatedResponse> {
    return this.get('/directdebit/mandate-authorizations', params);
  }
}
