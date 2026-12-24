import { BaseService, route } from '../base.service';
import { PaystackModuleOptions } from '../interfaces';

export class TransferService extends BaseService {
  constructor(options: PaystackModuleOptions) {
    super(options);
  }

  async initiate(data: {
    source: 'balance';
    amount: number;
    recipient: string;
    reason?: string;
    currency?: string;
    reference?: string;
  }): Promise<any> {
    return this.post('/transfer', data);
  }

  async bulk(data: {
    source: 'balance';
    currency?: string;
    transfers: Array<{ amount: number; recipient: string; reference?: string; reason?: string }>;
  }): Promise<any> {
    return this.post('/transfer/bulk', data);
  }

  async list(params?: {
    page?: number;
    perPage?: number;
    customer?: number;
    recipient?: number;
    status?: string;
    from?: string;
    to?: string;
    next?: string;
    previous?: string;
    use_cursor?: boolean;
  }): Promise<any> {
    return this.get('/transfer', params);
  }

  async export(params?: {
    recipient?: number;
    status?: string;
    from?: string;
    to?: string;
  }): Promise<any> {
    return this.get('/transfer/export', params);
  }

  async fetch(idOrCode: string | number): Promise<any> {
    return this.get(route`/transfer/${idOrCode}`);
  }

  async finalize(data: { transfer_code: string; otp: string }): Promise<any> {
    return this.post('/transfer/finalize_transfer', data);
  }

  async verify(reference: string): Promise<any> {
    return this.get(route`/transfer/verify/${reference}`);
  }

  async resendOtp(data: { transfer_code: string; reason: string }): Promise<any> {
    return this.post('/transfer/resend_otp', data);
  }

  async enableOtp(): Promise<any> {
    return this.post('/transfer/enable_otp');
  }

  async disableOtp(): Promise<any> {
    return this.post('/transfer/disable_otp');
  }

  async finalizeDisableOtp(otp: string): Promise<any> {
    return this.post('/transfer/disable_otp_finalize', { otp });
  }
}
