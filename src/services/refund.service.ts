import { BaseService, route } from '../base.service';
import {
  CreateRefundRequest,
  CreateRefundResponse,
  FetchRefundResponse,
  ListRefundsRequest,
  ListRefundsResponse,
  PaystackModuleOptions,
} from '../interfaces';

export class RefundService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async create(data: CreateRefundRequest): Promise<CreateRefundResponse | any> {
    return this.post<CreateRefundResponse>('/refund', data);
  }

  async list(params?: ListRefundsRequest): Promise<ListRefundsResponse | any> {
    return this.get<ListRefundsResponse>('/refund', params);
  }

  async fetch(id: number): Promise<FetchRefundResponse | any> {
    return this.get<FetchRefundResponse>(route`/refund/${id}`);
  }

  async retryWithCustomerDetails(
    id: number,
    data: { refund_account_details: Record<string, any> },
  ): Promise<any> {
    return this.post(route`/refund/retry_with_customer_details/${id}`, data);
  }
}
