import { Test } from '@nestjs/testing';
import { PaystackModule } from '../src/paystack.module';
import { PaystackService } from '../src/paystack.service';
import { PaystackError } from '../src/errors/paystack.error';

const json = (status: number, body: unknown = { status: status < 400, message: 'm', data: {} }) =>
  new Response(JSON.stringify(body), {
    status,
    headers: { 'content-type': 'application/json' },
  });

describe('2.0 behaviour', () => {
  let fetchMock: ReturnType<typeof vi.fn>;

  beforeEach(() => {
    fetchMock = vi.fn();
    vi.stubGlobal('fetch', fetchMock);
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  const service = (options: Record<string, unknown> = {}) =>
    new PaystackService({ secretKey: 'sk_test_x', retryDelay: 0, ...options } as any);

  describe('retry policy', () => {
    it('does not retry a write that fails with a 5xx', async () => {
      fetchMock.mockResolvedValue(json(500));

      await expect(service().transaction.initialize({ amount: 1, email: 'a@b.c' })).rejects.toThrow(
        PaystackError,
      );
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });

    it('retries a write that is rate limited', async () => {
      fetchMock.mockResolvedValueOnce(json(429)).mockResolvedValueOnce(json(200));

      await service().transaction.initialize({ amount: 1, email: 'a@b.c' });
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });

    it('retries a read that fails with a 5xx', async () => {
      fetchMock.mockResolvedValueOnce(json(503)).mockResolvedValueOnce(json(200));

      await service().balance.check();
      expect(fetchMock).toHaveBeenCalledTimes(2);
    });

    it('makes a single attempt when retries is 0', async () => {
      fetchMock.mockResolvedValue(json(503));

      await expect(service({ retries: 0 }).balance.check()).rejects.toThrow(PaystackError);
      expect(fetchMock).toHaveBeenCalledTimes(1);
    });
  });

  it('rejects dot-segment and empty path parameters', async () => {
    for (const value of ['..', '.', '']) {
      await expect(service().customer.fetch(value)).rejects.toThrow('Invalid path parameter');
    }
    expect(fetchMock).not.toHaveBeenCalled();
  });

  it('URL-encodes path parameters', async () => {
    fetchMock.mockResolvedValue(json(200));

    await service().transaction.verify('a/b c');

    expect(new URL(fetchMock.mock.calls[0][0]).pathname).toBe('/transaction/verify/a%2Fb%20c');
  });

  it('sends a body with DELETE', async () => {
    fetchMock.mockResolvedValue(json(200));

    await service().virtualTerminal.removeSplitCode('VT_1', { split_code: 'SPL_1' });

    expect(fetchMock.mock.calls[0][1].method).toBe('DELETE');
    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({ split_code: 'SPL_1' });
  });

  it('enables and disables subscriptions with a code and token', async () => {
    fetchMock.mockResolvedValue(json(200));
    const paystack = service();

    await paystack.subscription.activate({ code: 'SUB_1', token: 'tok' });
    await paystack.subscription.cancel({ code: 'SUB_1', token: 'tok' });

    expect(new URL(fetchMock.mock.calls[0][0]).pathname).toBe('/subscription/enable');
    expect(new URL(fetchMock.mock.calls[1][0]).pathname).toBe('/subscription/disable');
    expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toEqual({ code: 'SUB_1', token: 'tok' });
  });

  it('blacklists and whitelists by customer code', async () => {
    fetchMock.mockResolvedValue(json(200));
    const paystack = service();

    await paystack.customer.blacklist('CUS_1');
    await paystack.customer.whitelist('CUS_1');

    expect(JSON.parse(fetchMock.mock.calls[0][1].body)).toEqual({
      customer: 'CUS_1',
      risk_action: 'deny',
    });
    expect(JSON.parse(fetchMock.mock.calls[1][1].body)).toEqual({
      customer: 'CUS_1',
      risk_action: 'allow',
    });
  });

  describe('PaystackModule.forRootAsync', () => {
    it('applies the same defaults as forRoot', async () => {
      const moduleRef = await Test.createTestingModule({
        imports: [PaystackModule.forRootAsync({ useFactory: () => ({ secretKey: 'sk_test_x' }) })],
      }).compile();

      const config = moduleRef.get(PaystackService).getConfig();

      expect(config).toMatchObject({
        secretKey: 'sk_test_x',
        baseUrl: 'https://api.paystack.co',
        timeout: 30000,
        retries: 3,
        retryDelay: 1000,
        maxRetryDelay: 10000,
      });
    });
  });
});
