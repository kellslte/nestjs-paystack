// Boots the built package in a Nest application context, with forRoot and forRootAsync,
// and checks that PaystackService and its resources are wired up.
const { Module } = require('@nestjs/common');
const { NestFactory } = require('@nestjs/core');
const { PaystackModule, PaystackService } = require(process.env.PAYSTACK_PACKAGE || '../dist');

class SyncAppModule {}
Module({ imports: [PaystackModule.forRoot({ secretKey: 'sk_test_smoke' })] })(SyncAppModule);

class AsyncAppModule {}
Module({
  imports: [PaystackModule.forRootAsync({ useFactory: () => ({ secretKey: 'sk_test_smoke' }) })],
})(AsyncAppModule);

(async () => {
  for (const appModule of [SyncAppModule, AsyncAppModule]) {
    const app = await NestFactory.createApplicationContext(appModule, { logger: false });
    const paystack = app.get(PaystackService);

    if (!paystack.transaction || !paystack.miscellaneous || !paystack.bulkCharge) {
      throw new Error('PaystackService resources are not wired up');
    }
    if (paystack.getConfig().baseUrl !== 'https://api.paystack.co') {
      throw new Error('Default options were not applied');
    }

    await app.close();
  }

  console.log(`smoke ok (@nestjs/core ${require('@nestjs/core/package.json').version})`);
})().catch((error) => {
  console.error(error);
  process.exit(1);
});
