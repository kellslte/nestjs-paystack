export interface TriggerDirectDebitActivationChargeRequest {
  customer_ids: Array<number | string>;
}

export interface ListDirectDebitMandateAuthorizationsRequest {
  cursor?: string;
  status?: string;
  per_page?: number;
}

export interface InitializeCustomerDirectDebitRequest {
  account: Record<string, any>;
  address: Record<string, any>;
}

export interface CustomerDirectDebitActivationChargeRequest {
  authorization_id: number | string;
}
