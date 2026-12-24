import { BaseService, route } from '../base.service';
import {
  CreateCustomerRequest,
  CreateCustomerResponse,
  CustomerDirectDebitActivationChargeRequest,
  DeactivateAuthorizationResponse,
  FetchCustomerResponse,
  InitializeCustomerDirectDebitRequest,
  ListCustomersRequest,
  ListCustomersResponse,
  PaystackModuleOptions,
  SetRiskActionRequest,
  SetRiskActionResponse,
  UpdateCustomerRequest,
  UpdateCustomerResponse,
  ValidateCustomerRequest,
  ValidateCustomerResponse,
} from '../interfaces';

export class CustomerService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  /**
   * Create a customer
   */
  async create(data: CreateCustomerRequest): Promise<CreateCustomerResponse | any> {
    return this.post<CreateCustomerResponse>('/customer', data);
  }

  /**
   * List customers
   */
  async list(params?: ListCustomersRequest): Promise<ListCustomersResponse | any> {
    return this.get<ListCustomersResponse>('/customer', params);
  }

  /**
   * Fetch a customer
   */
  async fetch(idOrCode: string | number): Promise<FetchCustomerResponse | any> {
    return this.get<FetchCustomerResponse>(route`/customer/${idOrCode}`);
  }

  /**
   * Update a customer
   */
  async update(
    idOrCode: string | number,
    data: UpdateCustomerRequest,
  ): Promise<UpdateCustomerResponse | any> {
    return this.put<UpdateCustomerResponse>(route`/customer/${idOrCode}`, data);
  }

  /**
   * Validate a customer
   */
  async validate(
    idOrCode: string | number,
    data: ValidateCustomerRequest,
  ): Promise<ValidateCustomerResponse | any> {
    return this.post<ValidateCustomerResponse>(route`/customer/${idOrCode}/identification`, data);
  }

  /**
   * Allow or deny a customer
   */
  async setRiskAction(data: SetRiskActionRequest): Promise<SetRiskActionResponse | any> {
    return this.post<SetRiskActionResponse>('/customer/set_risk_action', data);
  }

  /**
   * Blacklist a customer (deny future transactions)
   */
  async blacklist(customer: string): Promise<SetRiskActionResponse | any> {
    return this.setRiskAction({ customer, risk_action: 'deny' });
  }

  /**
   * Whitelist a customer (allow future transactions)
   */
  async whitelist(customer: string): Promise<SetRiskActionResponse | any> {
    return this.setRiskAction({ customer, risk_action: 'allow' });
  }

  /**
   * Deactivate an authorization
   */
  async deactivateAuthorization(
    authorizationCode: string,
  ): Promise<DeactivateAuthorizationResponse | any> {
    return this.post<DeactivateAuthorizationResponse>('/customer/authorization/deactivate', {
      authorization_code: authorizationCode,
    });
  }

  /**
   * Initialize a card or bank authorization for a customer
   */
  async initializeAuthorization(data: {
    email: string;
    channel: string;
    callback_url?: string;
    account?: Record<string, any>;
    address?: Record<string, any>;
  }): Promise<any> {
    return this.post('/customer/authorization/initialize', data);
  }

  /**
   * Verify a customer authorization initialized with a reference
   */
  async verifyAuthorization(reference: string): Promise<any> {
    return this.get(route`/customer/authorization/verify/${reference}`);
  }

  /**
   * Initialize direct debit for a customer
   */
  async initializeDirectDebit(
    idOrCode: string | number,
    data: InitializeCustomerDirectDebitRequest,
  ): Promise<any> {
    return this.post(route`/customer/${idOrCode}/initialize-direct-debit`, data);
  }

  /**
   * Trigger the direct debit activation charge for a customer
   */
  async directDebitActivationCharge(
    idOrCode: string | number,
    data: CustomerDirectDebitActivationChargeRequest,
  ): Promise<any> {
    return this.put(route`/customer/${idOrCode}/directdebit-activation-charge`, data);
  }

  /**
   * List direct debit mandate authorizations for a customer
   */
  async mandateAuthorizations(idOrCode: string | number): Promise<any> {
    return this.get(route`/customer/${idOrCode}/directdebit-mandate-authorizations`);
  }
}
