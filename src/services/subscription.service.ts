import { BaseService, route } from '../base.service';
import {
  ActivateSubscriptionRequest,
  ActivateSubscriptionResponse,
  CancelSubscriptionResponse,
  CreateSubscriptionRequest,
  CreateSubscriptionResponse,
  FetchSubscriptionResponse,
  ListSubscriptionsRequest,
  ListSubscriptionsResponse,
  PaystackModuleOptions,
} from '../interfaces';

export class SubscriptionService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async create(data: CreateSubscriptionRequest): Promise<CreateSubscriptionResponse | any> {
    return this.post<CreateSubscriptionResponse>('/subscription', data);
  }

  async list(params?: ListSubscriptionsRequest): Promise<ListSubscriptionsResponse | any> {
    return this.get<ListSubscriptionsResponse>('/subscription', params);
  }

  async fetch(idOrCode: string | number): Promise<FetchSubscriptionResponse | any> {
    return this.get<FetchSubscriptionResponse>(route`/subscription/${idOrCode}`);
  }

  /**
   * Enable a subscription, using its code and email token
   */
  async activate(data: ActivateSubscriptionRequest): Promise<ActivateSubscriptionResponse | any> {
    return this.post<ActivateSubscriptionResponse>('/subscription/enable', data);
  }

  /**
   * Disable a subscription, using its code and email token
   */
  async cancel(data: ActivateSubscriptionRequest): Promise<CancelSubscriptionResponse | any> {
    return this.post<CancelSubscriptionResponse>('/subscription/disable', data);
  }

  async manageLink(code: string): Promise<any> {
    return this.get(route`/subscription/${code}/manage/link`);
  }

  async sendManageEmail(code: string): Promise<any> {
    return this.post(route`/subscription/${code}/manage/email`);
  }
}
