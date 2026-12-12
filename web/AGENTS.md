<!-- BEGIN:nextjs-agent-rules -->
# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` before writing any code. Heed deprecation notices.
<!-- END:nextjs-agent-rules -->

## Application-specific rules

Read the root `AGENTS.md`, `README.md`, `docs/estado-actual.md`, and `proximos-pasos.md`
(paths relative to the repository root), then `docs/migration-to-vercel.md` for operations.
This app is the Vercel target; it does not proxy requests to Railway.
Use Node.js runtime for Prisma, bcrypt, JWT and Stripe. `src/middleware/auth.ts` is an ordinary
helper, not a Next.js request interception file; authorization happens in each handler.

The original four migrations are shared with the legacy backend. New migrations live only here.
Never change already applied migration files. `CheckoutOrder`, `FlightSeat`, and `RateLimitBucket`
are additive. Do not remove old Booking fields while rollback remains necessary.

`APP_ENV` must be explicit. Preview deployments are not automatically staging and a staging project's
primary deployment uses Vercel's Production variable scope. Mutation origin checking intentionally
rejects noncanonical Preview hosts unless APP_URL is configured for that isolated deployment.

Handoff 2026-12-03: code baseline `d306b12`; app version 0.1.0, Next.js 16.4.6,
Prisma 6.19.3, Node 22. Last remote evidence (2026-12-02): staging initialized with five
migrations and no users/flights/bookings; no Production deployment on the new project.
Do not treat this as a fresh provider check or repeat initialization blindly.
This is historical. The approved 2026-12-09/10 cutover restored/verified the encrypted real backup
to definitive `yellow-airline-demo`, applied six migrations and published the new URL.
Sandbox checkout/webhook/replay/cancel/PDF and authenticated reconciliation were verified.
Legacy writers/webhook are paused, resources retained. See the latest state block before operating.

Approved final project/URL: `yellow-airline-next` / `https://yellow-airline-next.vercel.app/`.
Stripe must remain sandbox. Local code now requires explicit `STRIPE_MODE`, validates keys and
livemode independently of APP_ENV, and persists the mode/metadata for new orders.
The sixth additive migration was applied to the approved definitive DB, not staging.
NULL-mode orders preserve the old production=live/other=test contract and original metadata.
Never reclassify them as test or configure live keys for the public demo.

The exact cutover targets and subsequent cleanup/commits/pushes were authorized.
The first consolidation push through 273271f passed remote CI. Legacy code and exclusive
automation are now removed; preserve archived changelogs, Git history and all web migrations.
Do not delete Railway: the user owns that final manual step. Recheck current deployment/CI evidence.
Confirm exact remote targets before provider changes. Do not assume ignored local configuration exists elsewhere
or local JWT/cron secrets equal remote secrets.

Tests:
- `npm run test:unit`: pure logic/security checks.
- `TEST_DATABASE_URL=... npm run test:integration`: real local PostgreSQL, Stripe SDK mocked.
- `npm run build`, then `npm run test:e2e`: production server, API responses mocked.

The daily protected reconciliation cron is a safety net, not a replacement for webhook delivery or
operator alerts. Unknown Stripe sessions must not free seats automatically.
