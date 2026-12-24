# @scwar/nestjs-paystack

A comprehensive NestJS module for integrating with the Paystack API. This package provides a complete wrapper around all Paystack API endpoints with robust error handling, retries, and TypeScript support.

## Features

- 🚀 **Complete API Coverage**: All Paystack API endpoints implemented
- 🔄 **Automatic Retries**: Built-in retry mechanism with exponential backoff
- 🛡️ **Robust Error Handling**: Comprehensive error handling with detailed error messages
- 📝 **TypeScript Support**: Full type definitions for all API requests and responses
- 🧪 **Comprehensive Testing**: Extensive test coverage for all endpoints
- ⚡ **Performance**: Uses native fetch API for optimal performance
- 🔧 **Configurable**: Easy configuration through NestJS module options

## Installation

```bash
npm install @scwar/nestjs-paystack
```

## Quick Start

### 1. Import the module

```typescript
import { PaystackModule } from '@scwar/nestjs-paystack';

@Module({
  imports: [
    PaystackModule.forRoot({
      secretKey: 'your-paystack-secret-key',
      baseUrl: 'https://api.paystack.co',
      timeout: 30000,
      retries: 3,
    }),
  ],
})
export class AppModule {}
```

### 2. Inject and use the service

```typescript
import { PaystackService } from '@scwar/nestjs-paystack';

@Injectable()
export class PaymentService {
  constructor(private readonly paystackService: PaystackService) {}

  async createTransaction(amount: number, email: string) {
    return this.paystackService.transaction.initialize({
      amount: amount * 100, // Convert to kobo
      email,
      callback_url: 'https://your-domain.com/verify',
    });
  }
}
```

### Webhook usage example

```typescript
import { PaystackService } from '@scwar/nestjs-paystack';

@Injectable()
export class WebhookHandlerService {
  constructor(private readonly paystackService: PaystackService) {}

  handleWebhook(payload: string, signature: string) {
    return this.paystackService.webhook.verifyAndParse({
      payload,
      signature,
    });
  }
}
```

## Configuration Options

```typescript
interface PaystackModuleOptions {
  secretKey: string;
  baseUrl?: string;
  timeout?: number;
  retries?: number;
  retryDelay?: number;
  maxRetryDelay?: number;
}
```

## Requirements

- Node.js 20.19+ (or 22.12+ on the 22.x line)
- NestJS 10, 11 or 12

NestJS 12 ships ESM-only packages. This package stays CommonJS and loads them with `require(esm)`, which works unflagged on the Node versions above. On AWS Lambda, set `NODE_OPTIONS=--experimental-require-module` (see the [NestJS migration guide](https://docs.nestjs.com/migration-guide)).

## Available Services

Every operation in Paystack's [OpenAPI spec](https://github.com/PaystackOSS/openapi) is implemented. The test suite checks each operation's method and path against that spec.

| Service | Resource | Methods |
|---|---|---|
| `transaction` | Transactions | `initialize`, `verify`, `list`, `fetch`, `timeline`, `totals`, `chargeAuthorization`, `partialDebit`, `export` |
| `charge` | Direct charges | `create`, `submitPin`, `submitOtp`, `submitPhone`, `submitBirthday`, `submitAddress`, `checkPending` |
| `customer` | Customers | `create`, `list`, `fetch`, `update`, `validate`, `setRiskAction`, `blacklist`, `whitelist`, `initializeAuthorization`, `verifyAuthorization`, `deactivateAuthorization`, `initializeDirectDebit`, `directDebitActivationCharge`, `mandateAuthorizations` |
| `plan` | Plans | `create`, `list`, `fetch`, `update` |
| `subscription` | Subscriptions | `create`, `list`, `fetch`, `activate`, `cancel`, `manageLink`, `sendManageEmail` |
| `page` | Payment pages | `create`, `list`, `fetch`, `update`, `checkSlug`, `addProducts` |
| `split` | Split payments | `create`, `list`, `fetch`, `update`, `addSubaccount`, `removeSubaccount` |
| `subaccount` | Subaccounts | `create`, `list`, `fetch`, `update` |
| `settlement` | Settlements | `list`, `transactions` |
| `transfer` | Transfers | `initiate`, `bulk`, `list`, `export`, `fetch`, `finalize`, `verify`, `resendOtp`, `enableOtp`, `disableOtp`, `finalizeDisableOtp` |
| `transferRecipient` | Transfer recipients | `create`, `bulkCreate`, `list`, `fetch`, `update`, `remove` |
| `bulkCharge` | Bulk charges | `initiate`, `list`, `fetch`, `charges`, `pause`, `resume` |
| `balance` | Balance | `check`, `listLedger` |
| `bank` | Banks | `listBanks`, `validate` |
| `verification` | Verification | `verifyAccountNumber`, `verifyCardBin` |
| `dispute` | Disputes | `list`, `export`, `fetch`, `listByTransaction`, `update`, `getUploadUrl`, `resolve`, `addEvidence` |
| `refund` | Refunds | `create`, `list`, `fetch`, `retryWithCustomerDetails` |
| `terminal` | Terminals | `sendEvent`, `eventStatus`, `presence`, `list`, `fetch`, `update`, `commissionDevice`, `decommissionDevice` |
| `virtualTerminal` | Virtual terminals | `create`, `list`, `fetch`, `update`, `deactivate`, `assignDestinations`, `unassignDestinations`, `addSplitCode`, `removeSplitCode` |
| `directDebit` | Direct debit | `triggerActivationCharge`, `listMandateAuthorizations` |
| `dedicatedAccount` | Dedicated virtual accounts | `create`, `assign`, `list`, `fetch`, `deactivate`, `requery`, `split`, `removeSplit`, `providers` |
| `applePay` | Apple Pay domains | `registerDomain`, `listDomains`, `unregisterDomain` |
| `paymentRequest` | Payment requests | `create`, `list`, `fetch`, `update`, `verify`, `notify`, `totals`, `finalize`, `archive` |
| `product` | Products | `create`, `list`, `fetch`, `update`, `remove` |
| `storefront` | Storefronts | `create`, `list`, `fetch`, `update`, `remove`, `verifySlug`, `orders`, `addProducts`, `listProducts`, `publish`, `duplicate` |
| `order` | Orders | `create`, `list`, `fetch`, `listByProduct`, `validate` |
| `integration` | Integration settings | `fetchTimeout`, `updateTimeout` |
| `miscellaneous` | Countries and states | `countries`, `states` |
| `webhook` | Webhooks (local) | `generateSignature`, `verifySignature`, `verifyAndParse`, `parse` |

Upgrading from 1.x? See the migration table in [CHANGELOG.md](CHANGELOG.md#200---2026-12-24).

## Error Handling

The package provides comprehensive error handling with detailed error messages:

```typescript
try {
  const result = await this.paystackService.transaction.initialize(data);
} catch (error) {
  if (error instanceof PaystackError) {
    console.log('Paystack Error:', error.message);
    console.log('Error Code:', error.code);
    console.log('HTTP Status:', error.status);
  }
}
```

## Retry Mechanism

Requests are retried with exponential backoff:

```typescript
// Configure retries in module options
PaystackModule.forRoot({
  secretKey: 'your-key',
  retries: 3,           // Number of retry attempts (0 disables retries)
  retryDelay: 1000,     // Initial delay in ms
  maxRetryDelay: 10000, // Maximum delay in ms
})
```

Reads (`GET`) are retried on timeouts, network errors and 5xx responses. Writes (`POST`, `PUT`, `DELETE`) are only retried on `429 Too Many Requests`. A write can take effect even when its response is lost, so retrying it on a timeout could charge or transfer twice.

## Testing

```bash
# Run tests (Vitest)
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:cov

# Build and smoke-test the package in a Nest application context
npm run test:smoke
```

## Version Management & Releases

This package includes an automated version bumping system that follows semantic versioning and conventional commits.

### Automatic Version Bumping

The system automatically determines the appropriate version bump based on your commits:

```bash
# Automatically determine and bump version
npm run version:auto

# Manual version bumps
npm run version:patch  # 1.0.0 → 1.0.1
npm run version:minor  # 1.0.0 → 1.1.0
npm run version:major  # 1.0.0 → 2.0.0
```

### Conventional Commits

All commits must follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

```bash
# Feature commits (minor version bump)
git commit -m "feat: add new payment method"

# Bug fix commits (patch version bump)
git commit -m "fix: resolve authentication issue"

# Breaking change commits (major version bump)
git commit -m "feat!: breaking change in API"

# Documentation commits (no version bump)
git commit -m "docs: update README with examples"

# Test commits (no version bump)
git commit -m "test: add unit tests for payment service"
```

### Release Process

#### Automated Release (Recommended)
```bash
# Complete release process with automatic version bump
npm run release:auto

# Manual release with specific version bump
npm run release:patch
npm run release:minor
npm run release:major
```

#### Manual Release Steps
```bash
# 1. Bump version and update changelog
npm run version:auto

# 2. Build and test
npm run build && npm test

# 3. Commit changes
git add .
git commit -m "chore: bump version to $(node -p \"require('./package.json').version\")"

# 4. Create tag
git tag "v$(node -p \"require('./package.json').version\")"

# 5. Push changes and tag
git push && git push --tags

# 6. Publish to npm
npm publish
```

### Changelog Management

The changelog is automatically updated with each version bump:

```bash
# Update changelog with recent changes
npm run changelog:update

# Generate full changelog from git history
npm run changelog:generate -- --full
```

### GitHub Actions

The package includes GitHub Actions workflows for:
- **CI**: Automated testing, linting, and quality checks
- **Release**: Automated version bumping, changelog updates, and npm publishing
- **Security**: Dependency audits and vulnerability checks

### Git Hooks

Pre-commit hooks ensure code quality:
- Linting and formatting checks
- Test execution
- Conventional commit message validation

## Contributing

1. Fork the repository
2. Create your feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes using conventional commit format
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

**Important**: All commits must follow the conventional commit format to ensure proper version bumping.

## License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## Support

For support, please open an issue on GitHub or contact the maintainers.

## Changelog

See [CHANGELOG.md](CHANGELOG.md) for a list of changes and version history.
