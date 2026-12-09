-- Additive: old writers can still insert NULL during a controlled rollback.
-- Do not backfill: NULL preserves the old metadata/idempotency contract.
ALTER TABLE "CheckoutOrder" ADD COLUMN "stripeMode" TEXT;
ALTER TABLE "CheckoutOrder" ADD CONSTRAINT "CheckoutOrder_stripeMode_check"
  CHECK ("stripeMode" IS NULL OR "stripeMode" IN ('test', 'live'));
