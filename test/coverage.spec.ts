import { BaseService } from '../src/base.service';
import { PaystackService } from '../src/paystack.service';

/**
 * Every operation in Paystack's official OpenAPI spec
 * (PaystackOSS/openapi, dist/paystack.yaml). Path parameters are written as X.
 */
const SPEC_OPERATIONS = [
  'POST /transaction/initialize',
  'POST /transaction/charge_authorization',
  'POST /transaction/partial_debit',
  'GET /transaction/verify/X',
  'GET /transaction',
  'GET /transaction/X',
  'GET /transaction/timeline/X',
  'GET /transaction/totals',
  'GET /transaction/export',
  'POST /charge',
  'POST /charge/submit_pin',
  'POST /charge/submit_otp',
  'POST /charge/submit_phone',
  'POST /charge/submit_birthday',
  'POST /charge/submit_address',
  'GET /charge/X',
  'POST /bulkcharge',
  'GET /bulkcharge',
  'GET /bulkcharge/X',
  'GET /bulkcharge/X/charges',
  'GET /bulkcharge/pause/X',
  'GET /bulkcharge/resume/X',
  'POST /subaccount',
  'GET /subaccount',
  'GET /subaccount/X',
  'PUT /subaccount/X',
  'POST /split',
  'GET /split',
  'GET /split/X',
  'PUT /split/X',
  'POST /split/X/subaccount/add',
  'POST /split/X/subaccount/remove',
  'POST /terminal/X/event',
  'GET /terminal/X/event/X',
  'GET /terminal/X/presence',
  'GET /terminal',
  'GET /terminal/X',
  'PUT /terminal/X',
  'POST /terminal/commission_device',
  'POST /terminal/decommission_device',
  'POST /virtual_terminal',
  'GET /virtual_terminal',
  'GET /virtual_terminal/X',
  'PUT /virtual_terminal/X',
  'PUT /virtual_terminal/X/deactivate',
  'POST /virtual_terminal/X/destination/assign',
  'POST /virtual_terminal/X/destination/unassign',
  'PUT /virtual_terminal/X/split_code',
  'DELETE /virtual_terminal/X/split_code',
  'POST /customer',
  'GET /customer',
  'GET /customer/X',
  'PUT /customer/X',
  'POST /customer/set_risk_action',
  'POST /customer/X/identification',
  'POST /customer/authorization/initialize',
  'GET /customer/authorization/verify/X',
  'POST /customer/authorization/deactivate',
  'POST /customer/X/initialize-direct-debit',
  'PUT /customer/X/directdebit-activation-charge',
  'GET /customer/X/directdebit-mandate-authorizations',
  'PUT /directdebit/activation-charge',
  'GET /directdebit/mandate-authorizations',
  'POST /dedicated_account',
  'GET /dedicated_account',
  'POST /dedicated_account/assign',
  'GET /dedicated_account/X',
  'DELETE /dedicated_account/X',
  'GET /dedicated_account/requery',
  'POST /dedicated_account/split',
  'DELETE /dedicated_account/split',
  'GET /dedicated_account/available_providers',
  'POST /apple-pay/domain',
  'GET /apple-pay/domain',
  'DELETE /apple-pay/domain',
  'POST /plan',
  'GET /plan',
  'GET /plan/X',
  'PUT /plan/X',
  'POST /subscription',
  'GET /subscription',
  'GET /subscription/X',
  'POST /subscription/disable',
  'POST /subscription/enable',
  'GET /subscription/X/manage/link',
  'POST /subscription/X/manage/email',
  'POST /transferrecipient',
  'GET /transferrecipient',
  'POST /transferrecipient/bulk',
  'GET /transferrecipient/X',
  'PUT /transferrecipient/X',
  'DELETE /transferrecipient/X',
  'POST /transfer',
  'GET /transfer',
  'POST /transfer/finalize_transfer',
  'POST /transfer/bulk',
  'GET /transfer/X',
  'GET /transfer/verify/X',
  'GET /transfer/export',
  'POST /transfer/resend_otp',
  'POST /transfer/disable_otp',
  'POST /transfer/disable_otp_finalize',
  'POST /transfer/enable_otp',
  'GET /balance',
  'GET /balance/ledger',
  'POST /paymentrequest',
  'GET /paymentrequest',
  'GET /paymentrequest/X',
  'PUT /paymentrequest/X',
  'GET /paymentrequest/verify/X',
  'POST /paymentrequest/notify/X',
  'GET /paymentrequest/totals',
  'POST /paymentrequest/finalize/X',
  'POST /paymentrequest/archive/X',
  'POST /product',
  'GET /product',
  'GET /product/X',
  'PUT /product/X',
  'DELETE /product/X',
  'POST /storefront',
  'GET /storefront',
  'GET /storefront/X',
  'PUT /storefront/X',
  'DELETE /storefront/X',
  'GET /storefront/verify/X',
  'GET /storefront/X/order',
  'POST /storefront/X/product',
  'GET /storefront/X/product',
  'POST /storefront/X/publish',
  'POST /storefront/X/duplicate',
  'POST /order',
  'GET /order',
  'GET /order/X',
  'GET /order/product/X',
  'GET /order/X/validate',
  'POST /page',
  'GET /page',
  'GET /page/X',
  'PUT /page/X',
  'GET /page/check_slug_availability/X',
  'POST /page/X/product',
  'GET /settlement',
  'GET /settlement/X/transactions',
  'GET /integration/payment_session_timeout',
  'PUT /integration/payment_session_timeout',
  'POST /refund',
  'GET /refund',
  'POST /refund/retry_with_customer_details/X',
  'GET /refund/X',
  'GET /dispute',
  'GET /dispute/X',
  'PUT /dispute/X',
  'GET /dispute/X/upload_url',
  'GET /dispute/export',
  'GET /dispute/transaction/X',
  'PUT /dispute/X/resolve',
  'POST /dispute/X/evidence',
  'GET /bank',
  'GET /bank/resolve',
  'POST /bank/validate',
  'GET /decision/bin/X',
  'GET /country',
  'GET /address_verification/states',
];

describe('Paystack API coverage', () => {
  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it('calls every spec operation, and only spec operations, at the documented method and path', async () => {
    const requests: string[] = [];
    vi.stubGlobal(
      'fetch',
      vi.fn(async (url: string, init: RequestInit) => {
        requests.push(`${init.method} ${new URL(url).pathname}`);
        return new Response(JSON.stringify({ status: true, message: 'ok', data: {} }), {
          headers: { 'content-type': 'application/json' },
        });
      }),
    );

    const paystack = new PaystackService({ secretKey: 'sk_test_x' });
    const calls: Promise<unknown>[] = [];

    for (const service of Object.values(paystack)) {
      if (!(service instanceof BaseService)) continue;
      const proto = Object.getPrototypeOf(service);
      for (const name of Object.getOwnPropertyNames(proto)) {
        if (name === 'constructor') continue;
        calls.push((service as any)[name]('X', 'X'));
      }
    }

    await Promise.all(calls);

    expect(new Set(requests)).toEqual(new Set(SPEC_OPERATIONS));
  });
});
