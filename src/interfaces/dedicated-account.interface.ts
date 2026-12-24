export interface CreateDedicatedAccountRequest {
  customer: number | string;
  preferred_bank?: string;
  subaccount?: string;
  split_code?: string;
}

export interface AssignDedicatedAccountRequest {
  email: string;
  first_name: string;
  last_name: string;
  phone: string;
  preferred_bank: string;
  country: string;
  account_number?: string;
  bvn?: string;
  bank_code?: string;
  subaccount?: string;
  split_code?: string;
}

export interface ListDedicatedAccountsRequest {
  active?: boolean;
  customer?: number;
  currency?: string;
  provider_slug?: string;
  bank_id?: number;
  perPage?: number;
  page?: number;
}

export interface RequeryDedicatedAccountRequest {
  account_number?: string;
  provider_slug?: string;
  date?: string;
}

export interface SplitDedicatedAccountRequest {
  account_number: string;
  subaccount?: string;
  split_code?: string;
}

export interface RemoveDedicatedAccountSplitRequest {
  account_number: string;
}
