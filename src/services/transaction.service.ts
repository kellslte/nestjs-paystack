import { BaseService, route } from '../base.service';
import { PaystackModuleOptions } from '../interfaces';
import {
  InitializeTransactionResponse,
  ListTransactionsResponse,
  FetchTransactionResponse,
  VerifyTransactionResponse,
  ChargeAuthorizationResponse,
  ExportTransactionsResponse,
} from '../interfaces/transaction.interface';

export class TransactionService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  /**
   * Initialize a transaction
   */
  async initialize(data: {
    amount: number;
    email: string;
    currency?: string;
    reference?: string;
    callback_url?: string;
    plan?: string;
    invoice_limit?: number;
    channels?: string[];
    split_code?: string;
    split?: Record<string, any>;
    subaccount?: string;
    transaction_charge?: number;
    bearer?: 'account' | 'subaccount';
    label?: string;
    metadata?: Record<string, any>;
  }): Promise<InitializeTransactionResponse> {
    return this.post('/transaction/initialize', data);
  }

  /**
   * Verify a transaction
   */
  async verify(reference: string): Promise<VerifyTransactionResponse | any> {
    return this.get<VerifyTransactionResponse>(route`/transaction/verify/${reference}`);
  }

  /**
   * List transactions
   */
  async list(params?: {
    page?: number;
    perPage?: number;
    customer?: number;
    status?: string;
    from?: string;
    to?: string;
    amount?: number;
    settlement?: number;
    channel?: string;
    split_code?: string;
    subaccount_code?: string;
    terminal_id?: string;
    customer_code?: string;
    next?: string;
    previous?: string;
    use_cursor?: boolean;
  }): Promise<ListTransactionsResponse | any> {
    return this.get<ListTransactionsResponse>('/transaction', params);
  }

  /**
   * Fetch a transaction
   */
  async fetch(id: number): Promise<FetchTransactionResponse | any> {
    return this.get<FetchTransactionResponse>(route`/transaction/${id}`);
  }

  /**
   * Get the timeline of a transaction
   */
  async timeline(id: number): Promise<any> {
    return this.get(route`/transaction/timeline/${id}`);
  }

  /**
   * Get the total amount received across transactions
   */
  async totals(params?: { from?: string; to?: string }): Promise<any> {
    return this.get('/transaction/totals', params);
  }

  /**
   * Charge an authorization
   */
  async chargeAuthorization(data: {
    amount: number;
    email: string;
    authorization_code: string;
    reference?: string;
    currency?: string;
    split_code?: string;
    split?: Record<string, any>;
    subaccount?: string;
    transaction_charge?: number;
    bearer?: 'account' | 'subaccount';
    queue?: boolean;
    metadata?: Record<string, any>;
  }): Promise<ChargeAuthorizationResponse | any> {
    return this.post<ChargeAuthorizationResponse>('/transaction/charge_authorization', data);
  }

  /**
   * Debit part of an authorization's balance
   */
  async partialDebit(data: {
    email: string;
    amount: number;
    authorization_code: string;
    currency: string;
    at_least?: number;
    reference?: string;
  }): Promise<any> {
    return this.post('/transaction/partial_debit', data);
  }

  /**
   * Export transactions
   */
  async export(params?: {
    from?: string;
    to?: string;
    status?: string;
    customer?: number;
    subaccount_code?: string;
    settlement?: number;
    settled?: boolean;
    payment_page?: number;
  }): Promise<ExportTransactionsResponse | any> {
    return this.get<ExportTransactionsResponse>('/transaction/export', params);
  }
}
