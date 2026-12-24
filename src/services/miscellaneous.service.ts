import { BaseService } from '../base.service';
import { ListStatesRequest, PaystackModuleOptions } from '../interfaces';
import { PaystackResponse } from '../types';

export class MiscellaneousService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async countries(): Promise<PaystackResponse> {
    return this.get('/country');
  }

  async states(params: ListStatesRequest): Promise<PaystackResponse> {
    return this.get('/address_verification/states', params);
  }
}
