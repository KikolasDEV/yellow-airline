import { defineConfig, devices } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  use: { baseURL: 'http://localhost:3100', trace: 'retain-on-failure' },
  webServer: {
    command: 'npm run start -- --port 3100',
    url: 'http://localhost:3100', reuseExistingServer: false, timeout: 120000,
    // Never inherit remote connections or provider flags from ignored local configuration.
    // HTTP guard tests must reject before any database/Stripe call.
    env: {
      APP_ENV: 'test', STRIPE_MODE: 'test', APP_URL: 'http://localhost:3100', VERCEL: '0',
      DATABASE_URL: 'postgresql://test@127.0.0.1:1/yellow_airline_e2e_test',
      DIRECT_URL: 'postgresql://test@127.0.0.1:1/yellow_airline_e2e_test',
      JWT_SECRET: 'e2e-only-not-a-real-secret-at-least-32-characters',
      CRON_SECRET: 'e2e-only-another-secret-at-least-32-characters',
      STRIPE_SECRET_KEY: 'sk_test_e2e_not_a_real_key', STRIPE_WEBHOOK_SECRET: 'whsec_e2e_not_a_real_secret',
      WRITES_ENABLED: 'false', PAYMENTS_ENABLED: 'false', SETTLEMENTS_ENABLED: 'false',
    },
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
});
