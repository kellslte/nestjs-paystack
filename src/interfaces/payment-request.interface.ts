export interface CreatePaymentRequestRequest {
  customer: string | number;
  amount: number;
  currency?: string;
  redirect_url?: string;
  due_date?: string;
  description?: string;
  line_items?: Array<{ name: string; amount: number; quantity?: number }>;
  tax?: Array<{ name: string; amount: number }>;
  send_notification?: boolean;
  draft?: boolean;
  has_invoice?: boolean;
  invoice_number?: number;
  split_code?: string;
}

export type UpdatePaymentRequestRequest = Partial<CreatePaymentRequestRequest>;

export interface ListPaymentRequestsRequest {
  perPage?: number;
  page?: number;
  customer?: number;
  status?: string;
  currency?: string;
  from?: string;
  to?: string;
}
