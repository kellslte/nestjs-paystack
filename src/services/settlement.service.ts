import { BaseService, route } from '../base.service';
import {
  ListSettlementsRequest,
  ListSettlementsResponse,
  PaystackModuleOptions,
} from '../interfaces';

export class SettlementService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async list(params?: ListSettlementsRequest): Promise<ListSettlementsResponse | any> {
    return this.get<ListSettlementsResponse>('/settlement', params);
  }

  async transactions(id: number): Promise<any> {
    return this.get(route`/settlement/${id}/transactions`);
  }
}
