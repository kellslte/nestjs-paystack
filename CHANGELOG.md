# Changelog

All notable changes to this project will be documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.0.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [2.0.0] - 2026-12-24

### Breaking Changes
- Writes (`POST`, `PUT`, `DELETE`) are no longer retried on timeouts or 5xx responses, only on `429`. A retried write could charge or transfer twice. Reads are retried as before.
- `retries: 0` now disables retries. Previously it was treated as the default of 3.
- Minimum Node.js is now 20.19.0. NestJS 12 is ESM-only and is loaded through `require(esm)`.

### Migration

| 1.x | 2.0 |
|---|---|
| `subscription.activate(id, data)` | `subscription.activate({ code, token })` (calls `POST /subscription/enable`) |
| `subscription.cancel(id)` | `subscription.cancel({ code, token })` (calls `POST /subscription/disable`) |
| `customer.blacklist(id, data)` / `customer.whitelist(id, data)` | `customer.blacklist(customerCode)` / `customer.whitelist(customerCode)`. Both now send the customer code, which they previously ignored. Use `customer.setRiskAction` for other values. |
| `customer.deactivateAuthorization(code)` | Unchanged signature, new endpoint (`/customer/authorization/deactivate`) |
| `dispute.update(id, { resolution, reason, refund_amount })` | `dispute.update(id, { refund_amount, uploaded_filename? })`. To resolve a dispute, use `dispute.resolve(id, { resolution, message, refund_amount })`. |
| `dispute.uploadEvidence(id, data)` | `dispute.getUploadUrl(id)` |
| `transaction.checkAuthorization` / `requestReauthorization` / `sendReceipt` | Removed. These endpoints are not in Paystack's current API spec. |
| `settlement.fetch(id)` | Removed. Use `settlement.transactions(id)`. |
| `verification.verifyBVN` | Removed. This endpoint is not in Paystack's current API spec. |
| `bank.listBranches` | Removed. This endpoint is not in Paystack's current API spec. |

### Features
- Every operation in Paystack's OpenAPI spec is implemented: 163 operations, checked against the spec by the test suite.
- New resources: `bulkCharge`, `subaccount`, `terminal`, `virtualTerminal`, `directDebit`, `dedicatedAccount`, `applePay`, `paymentRequest`, `product`, `storefront`, `order`, `integration`, `miscellaneous`.
- New endpoints on existing services: transaction `partialDebit`, `timeline`, `totals`; charge `submitAddress`; customer authorization and direct debit methods; subscription `manageLink`, `sendManageEmail`; page `addProducts`; settlement `transactions`; transfer `bulk`, `export`, `resendOtp`, OTP enable/disable; transfer recipient `bulkCreate`; bank `validate`; dispute `export`, `listByTransaction`, `resolve`, `getUploadUrl`; refund `retryWithCustomerDetails`.
- Supports NestJS 10, 11 and 12.
- `PaystackModule.forRootAsync` applies the same defaults as `forRoot`.
- Path parameters are URL-encoded.
- `delete` requests can send a body.

### Fixes
- The `src/...` import paths in the published typings no longer break consumers.
- `subscription.activate` and `subscription.cancel` called endpoints that do not exist.

### Other
- Tests moved from Jest to Vitest.

## [1.0.3] - 2025-08-19

### Bug Fixes
- update main and types paths in package.json to reflect new directory structure


## [1.2.2] - 2026-08-18


## [1.2.1] - 2026-08-18


## [1.2.0] - 2026-08-11

### Features
- enhance webhook service and update configuration for npm publishing


## [1.1.1] - 2026-08-11

### Chores
- update @typescript-eslint packages to version 8.67.0


## [1.1.0] - 2026-08-11

### Features
- add webhook service with signature verification and parsing functionality

### Chores
- update TypeScript configuration and enhance npm publish workflow
- update CI workflows and package.json scripts


## [1.0.6] - 2026-04-04


## [1.0.5] - 2026-04-04


## [1.0.3] - 2025-08-19

### Bug Fixes
- update main and types paths in package.json to reflect new directory structure


## [1.0.2] - 2025-08-18

### Chores
- update package name to @scwar/nestjs-paystack
- update package name to scoped format
- revert package name to non-scoped format
- update package name to scoped format
- rename package and add troubleshooting guide for GitHub Actions permissions


## [1.0.1] - 2025-08-18

### Chores
- update TypeScript configuration and ESLint rules for improved testing and code quality
- update CI workflow to log release status instead of commenting on PR
- enhance pre-commit hook and add release scripts
- add version bumping system and CI/CD workflows


## [1.0.0] - 2024-01-01

### Added
- Initial release of @scwar/nestjs-paystack package
- Complete Paystack API coverage with all endpoints
- Transaction service with full CRUD operations
- Customer service for customer management
- Plan and subscription services
- Payment page service
- Split payment service
- Settlement service
- Transfer and transfer recipient services
- Balance and bank services
- Charge service for direct charges
- Dispute management service
- Refund service
- Verification service for bank accounts, cards, and BVN
- Robust error handling with custom PaystackError class
- Automatic retry mechanism with exponential backoff
- HTTP client using native fetch API
- Comprehensive TypeScript support
- Full test coverage with Jest
- ESLint and Prettier configuration
- Comprehensive documentation and examples

### Features
- Module configuration with both sync and async options
- Automatic retry for failed requests
- Configurable timeout and retry settings
- Comprehensive error handling
- Type-safe API calls
- Built-in pagination support
- Metadata support for all entities
- Currency and country support
- Multiple payment channel support

### Technical Details
- Built with NestJS framework
- Uses native fetch API for HTTP requests
- Implements retry mechanism with exponential backoff
- Full TypeScript support with comprehensive interfaces
- Modular service architecture
- Easy to extend and customize
- Production-ready with proper error handling
