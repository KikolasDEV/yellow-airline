import { afterEach, describe, expect, it, vi } from 'vitest';
import { env } from './env';
import { getStripeClient } from './stripe';
import { getOrderStripeMode } from './stripe-mode';
import { checkEnvironment } from '../../scripts/environment.mjs';

// Environment checker tests must never load the developer's ignored files.
vi.mock('dotenv', () => ({ config: vi.fn() }));
afterEach(() => vi.unstubAllEnvs());

describe('independent Stripe mode', () => {
  it('allows production sandbox without making a network request', () => {
    vi.stubEnv('APP_ENV', 'production');
    vi.stubEnv('STRIPE_MODE', 'test');
    vi.stubEnv('STRIPE_SECRET_KEY', 'sk_test_unit_not_a_real_key');
    expect(env.stripeMode()).toBe('test');
    expect(getStripeClient()).not.toBeNull();
  });

  it.each([
    ['production', 'test', 'sk_live_unit_not_a_real_key'],
    ['production', 'live', 'sk_test_unit_not_a_real_key'],
    ['staging', 'live', 'sk_live_unit_not_a_real_key'],
    ['test', '', 'sk_test_unit_not_a_real_key'],
    ['production', 'invalid', 'sk_test_unit_not_a_real_key'],
  ])('rejects incompatible configuration: %s / %s', (environment, mode, key) => {
    vi.stubEnv('APP_ENV', environment);
    vi.stubEnv('STRIPE_MODE', mode);
    vi.stubEnv('STRIPE_SECRET_KEY', key);
    expect(() => getStripeClient()).toThrow();
  });

  it('retains the original live mode of pre-migration production orders', () => {
    expect(getOrderStripeMode({ environment: 'production', stripeMode: null })).toBe('live');
    expect(getOrderStripeMode({ environment: 'staging', stripeMode: null })).toBe('test');
    expect(getOrderStripeMode({ environment: 'production', stripeMode: 'test' })).toBe('test');
  });

  it('fails closed on unknown persisted environments or modes', () => {
    expect(() => getOrderStripeMode({ environment: 'unknown', stripeMode: null })).toThrow();
    expect(() => getOrderStripeMode({ environment: 'production', stripeMode: 'unknown' })).toThrow();
    expect(() => getOrderStripeMode({ environment: 'staging', stripeMode: 'live' })).toThrow();
  });
});

describe('environment checker', () => {
  const configure = () => {
    for (const [name, value] of Object.entries({
      APP_ENV: 'production', APP_URL: 'https://demo.invalid', STRIPE_MODE: 'test',
      DATABASE_URL: 'postgresql://test:local-only@db.invalid/demo?sslmode=require',
      DIRECT_URL: 'postgresql://test:local-only@db.invalid/demo?sslmode=require',
      JWT_SECRET: 'unit-test-only-not-a-real-secret-at-least-32-characters',
      CRON_SECRET: 'unit-test-only-another-secret-at-least-32-characters',
      STRIPE_SECRET_KEY: 'sk_test_unit_not_a_real_key', STRIPE_WEBHOOK_SECRET: 'whsec_unit_not_a_real_secret',
      WRITES_ENABLED: 'false', PAYMENTS_ENABLED: 'false', SETTLEMENTS_ENABLED: 'false',
    })) vi.stubEnv(name, value);
  };

  it('accepts production plus explicit test mode', () => {
    configure();
    expect(() => checkEnvironment()).not.toThrow();
  });

  it.each(['', 'invalid', 'live'])('rejects missing, invalid or key-incompatible mode: %s', (mode) => {
    configure();
    vi.stubEnv('STRIPE_MODE', mode);
    expect(() => checkEnvironment()).toThrow();
  });

  it('rejects live keys and mode outside production', () => {
    configure();
    vi.stubEnv('APP_ENV', 'staging');
    vi.stubEnv('STRIPE_MODE', 'live');
    vi.stubEnv('STRIPE_SECRET_KEY', 'sk_live_unit_not_a_real_key');
    expect(() => checkEnvironment()).toThrow('solo permitido');
  });
});
