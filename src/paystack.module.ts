import { DynamicModule, Module } from '@nestjs/common';
import {
  DEFAULT_MAX_RETRY_DELAY,
  DEFAULT_RETRIES,
  DEFAULT_RETRY_DELAY,
  DEFAULT_TIMEOUT,
  PAYSTACK_API_BASE_URL,
  PAYSTACK_MODULE_OPTIONS,
} from './constants';
import { PaystackModuleAsyncOptions, PaystackModuleOptions } from './interfaces';
import { PaystackService } from './paystack.service';

const DEFAULT_OPTIONS: Partial<PaystackModuleOptions> = {
  baseUrl: PAYSTACK_API_BASE_URL,
  timeout: DEFAULT_TIMEOUT,
  retries: DEFAULT_RETRIES,
  retryDelay: DEFAULT_RETRY_DELAY,
  maxRetryDelay: DEFAULT_MAX_RETRY_DELAY,
};

@Module({})
export class PaystackModule {
  static forRoot(options: PaystackModuleOptions): DynamicModule {
    return {
      module: PaystackModule,
      providers: [
        {
          provide: PAYSTACK_MODULE_OPTIONS,
          useValue: { ...DEFAULT_OPTIONS, ...options },
        },
        PaystackService,
      ],
      exports: [PaystackService],
      global: true,
    };
  }

  static forRootAsync(options: PaystackModuleAsyncOptions): DynamicModule {
    return {
      module: PaystackModule,
      imports: options.imports || [],
      providers: [
        {
          provide: PAYSTACK_MODULE_OPTIONS,
          useFactory: async (...args: any[]) => ({
            ...DEFAULT_OPTIONS,
            ...(await options.useFactory(...args)),
          }),
          inject: options.inject || [],
        },
        PaystackService,
      ],
      exports: [PaystackService],
      global: true,
    };
  }
}
