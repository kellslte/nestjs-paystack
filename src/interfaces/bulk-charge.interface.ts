export interface BulkChargeItem {
  authorization: string;
  amount: number;
  reference?: string;
  attempt_partial_debit?: boolean;
  metadata?: Record<string, any>;
}

export type InitiateBulkChargeRequest = BulkChargeItem[];

export interface ListBulkChargesRequest {
  perPage?: number;
  page?: number;
  status?: string;
}
