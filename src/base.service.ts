import {
  DEFAULT_MAX_RETRY_DELAY,
  DEFAULT_RETRIES,
  DEFAULT_RETRY_DELAY,
  DEFAULT_TIMEOUT,
  PAYSTACK_API_BASE_URL,
} from './constants';
import { PaystackModuleOptions } from './interfaces';
import { HttpClient } from './http-client';
import { HttpRequestOptions, RetryOptions } from './interfaces';

/**
 * Builds an endpoint path, URL-encoding every interpolated value.
 *
 * route`/transaction/verify/${reference}`
 */
export function route(strings: TemplateStringsArray, ...values: unknown[]): string {
  return strings.reduce(
    (path, part, i) => path + part + (i < values.length ? segment(values[i]) : ''),
    '',
  );
}

// `.` and `..` are not encoded by encodeURIComponent and would be resolved as dot segments
// by the URL parser, so they must be rejected rather than sent to a different endpoint.
function segment(value: unknown): string {
  const text = String(value);
  if (text === '' || text === '.' || text === '..') {
    throw new Error('Invalid path parameter');
  }
  return encodeURIComponent(text);
}

export abstract class BaseService {
  protected readonly httpClient: HttpClient;
  protected readonly options: PaystackModuleOptions;

  constructor(options: PaystackModuleOptions) {
    this.options = options;
    this.httpClient = new HttpClient();
  }

  protected getBaseUrl(): string {
    return this.options.baseUrl || PAYSTACK_API_BASE_URL;
  }

  protected getHeaders(): Record<string, string> {
    return {
      Authorization: `Bearer ${this.options.secretKey}`,
      'Content-Type': 'application/json',
    };
  }

  protected getRetryOptions(method: HttpRequestOptions['method'] = 'GET'): RetryOptions {
    const retryOptions: RetryOptions = {
      retries: this.options.retries ?? DEFAULT_RETRIES,
      retryDelay: this.options.retryDelay ?? DEFAULT_RETRY_DELAY,
      maxRetryDelay: this.options.maxRetryDelay ?? DEFAULT_MAX_RETRY_DELAY,
    };

    // A write may have taken effect even when its response was lost, so retrying
    // it on a timeout or 5xx could charge or transfer twice. Only rate limits
    // (429), which Paystack rejects before processing, are safe to retry.
    if (method !== 'GET') {
      retryOptions.shouldRetry = (error) => error.status === 429;
    }

    return retryOptions;
  }

  protected async get<T>(endpoint: string, params?: Record<string, any>): Promise<T> {
    return this.send<T>('GET', this.buildUrl(endpoint, params));
  }

  protected async post<T>(endpoint: string, data?: any): Promise<T> {
    return this.send<T>('POST', `${this.getBaseUrl()}${endpoint}`, data);
  }

  protected async put<T>(endpoint: string, data?: any): Promise<T> {
    return this.send<T>('PUT', `${this.getBaseUrl()}${endpoint}`, data);
  }

  protected async delete<T>(endpoint: string, data?: any): Promise<T> {
    return this.send<T>('DELETE', `${this.getBaseUrl()}${endpoint}`, data);
  }

  private async send<T>(method: HttpRequestOptions['method'], url: string, body?: any): Promise<T> {
    const response = await this.httpClient.request<T>(
      {
        method,
        url,
        headers: this.getHeaders(),
        body,
        timeout: this.options.timeout ?? DEFAULT_TIMEOUT,
      },
      this.getRetryOptions(method),
    );
    return response.data;
  }

  private buildUrl(endpoint: string, params?: Record<string, any>): string {
    const url = new URL(`${this.getBaseUrl()}${endpoint}`);

    if (params) {
      Object.entries(params).forEach(([key, value]) => {
        if (value !== undefined && value !== null) {
          url.searchParams.append(key, String(value));
        }
      });
    }

    return url.toString();
  }
}
