import { BaseService } from '../base.service';
import { PaystackModuleOptions } from '../interfaces';
import { ListBanksRequest, ListBanksResponse } from '../interfaces/bank.interface';

export class BankService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async listBanks(params?: ListBanksRequest): Promise<ListBanksResponse | any> {
    return this.get<ListBanksResponse>('/bank', params);
  }

  /**
   * Validate a bank account's details (name, number, type, bank code and document)
   */
  async validate(data: {
    account_name: string;
    account_number: string;
    account_type: string;
    bank_code: string;
    country_code: string;
    document_type: string;
    document_number?: string;
  }): Promise<any> {
    return this.post('/bank/validate', data);
  }
}
