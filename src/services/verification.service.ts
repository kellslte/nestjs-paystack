import { BaseService, route } from '../base.service';
import {
  PaystackModuleOptions,
  VerifyAccountNumberRequest,
  VerifyAccountNumberResponse,
  VerifyCardBinResponse,
} from '../interfaces';

export class VerificationService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async verifyAccountNumber(
    data: VerifyAccountNumberRequest,
  ): Promise<VerifyAccountNumberResponse | any> {
    return this.get<VerifyAccountNumberResponse>('/bank/resolve', data);
  }

  async verifyCardBin(bin: string): Promise<VerifyCardBinResponse | any> {
    return this.get<VerifyCardBinResponse>(route`/decision/bin/${bin}`);
  }
}
