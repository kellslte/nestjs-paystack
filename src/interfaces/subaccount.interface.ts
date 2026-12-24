export interface CreateSubaccountRequest {
  business_name: string;
  settlement_bank: string;
  account_number: string;
  percentage_charge: number;
  description?: string;
  primary_contact_email?: string;
  primary_contact_name?: string;
  primary_contact_phone?: string;
  metadata?: Record<string, any>;
}

export type UpdateSubaccountRequest = Partial<CreateSubaccountRequest> & { active?: boolean };

export interface ListSubaccountsRequest {
  perPage?: number;
  page?: number;
  active?: boolean;
}
