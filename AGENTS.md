# AGENTS.md

## Read first

Read `AGENTS.md` -> `README.md` -> `docs/estado-actual.md` -> `proximos-pasos.md`.
`docs/README.md` indexes documentation; `docs/historial-proyecto.md` preserves history.
Use `docs/migration-to-vercel.md` for operations/recovery. Do not create a separate cleanup plan.

## Current architecture and authorization (2026-12-12)

- Only `web/` is an application: Next.js App Router, UI and API on Vercel. No root npm workspace.
- Final project: `yellow-airline-next`, URL `https://yellow-airline-next.vercel.app/`, root `web`,
  Node 22. Definitive Prisma Postgres: `yellow-airline-demo`, Free/Paris,
  resource `store_CQBi8NLCIipo70am`. Staging is separate and has no historical data.
- The public portfolio demo MUST use `APP_ENV=production` + `STRIPE_MODE=test`, never live charges.
- The approved cutover preserved historical data and applied six migrations. Real sandbox
  checkout/webhook/replay/cancel/PDF and reconciliation passed; see dated evidence.
- The user authorized organized commits/pushes and removal of `client/`, `server/` and exclusive
  automation. Changelogs are in `docs/archive/`; full old source is recoverable at `273271f`.
- Railway API writers/webhook are paused; the old Stripe endpoint is disabled with no open
  sessions. Legacy Git deploy sources are disconnected.
  Do not delete the Railway project: the user will do that after the final handoff.
- User confirmed downloading the new acceptance purchase, NOT a historical-account login.
- Preserve unfamiliar work and recheck Git/provider state. Never force-push or discard changes.
  A push can trigger CI, releases and Vercel deployments; only push when authorized.
- No subagents unless the user or applicable instructions explicitly authorize them.

## Commands

Use Node.js 22 and npm inside `web/`. Keep its lockfile and `legacy-peer-deps=true` in `.npmrc`.
Do not blindly upgrade npm, Prisma or apply unsafe dependency overrides.

```text
npm ci
npm run dev
npm run lint
npm run build
npm run test:unit
npm run test:integration
npm run test:e2e
npm audit --omit=dev
npm run check:env
npm run check:staging-env
npm run db:generate
npm run db:migrate:deploy
npm run db:verify
npm run payments:reconcile
```

Integration requires explicit `TEST_DATABASE_URL` on loopback with a database ending `_test`;
never infer it from DATABASE_URL. Only suite fixtures are removed. E2E starts a production
server on 3100 with synthetic resources; mocks are not evidence of Stripe delivery.
Read `web/AGENTS.md` and installed Next.js docs before changing Next.js APIs.

## Safety and operations

- Never read/print `.env` contents, private keys or real secret values; never commit them.
  Private legacy files were moved outside the repo without opening them. Do not discard them.
- Do not assume local ignored config exists in another clone or that local secrets equal Vercel.
- Never migrate, restore, seed, reset or change providers without approval of exact targets.
- Preserve all six applied migration files/checksums. New migrations live in `web/` and remain
  additive while historical compatibility is needed. No migrations or seeds in build hooks.
- `db:migrate:deploy` requires MIGRATION_APPROVED=true; production also requires
  MIGRATION_BACKUP_CONFIRMED=true. These flags are acknowledgements, not backup evidence.
- Restore only onto an approved EMPTY private database. Never restore an old snapshot over
  the definitive database, which already contains post-cutover purchases.
- Demo seeds are non-production only and explicitly gated. Future flights need an approved
  additive administrative operation; do not rewrite historical flight dates.
- Preview/staging must never receive definitive data or credentials. APP_ENV is independent
  of Vercel Production/Preview scope. APP_URL is the canonical trusted origin, never an arbitrary Host.
- Enable WRITES_ENABLED, PAYMENTS_ENABLED and SETTLEMENTS_ENABLED deliberately.
  Normal maintenance keeps settlements active; a final snapshot pauses ALL writers.
- Backup/recovery material stays outside Git. Portable encrypted backups have a separate key;
  preserve both independently of this Windows profile and copy them to approved secure storage.
- Do not delete shared projects, accounts, databases or integrations. Keep the unrelated
  Railway project `gymflow` and all definitive Vercel/Prisma/Stripe resources untouched.

## Booking invariants

- All capacity/seat mutations lock the PostgreSQL Flight row.
- Orders persist immutable integer-cent prices, party, seats, environment and Stripe mode.
  Stripe creation uses `checkout:<orderId>` idempotency.
- STRIPE_MODE is explicit. Keys, livemode, metadata and persisted order mode must match.
  NULL-mode pre-migration orders preserve production=live/other=test; never backfill blindly.
- Never release seats on a local timestamp alone: require confirmed Stripe expiration.
  Unknown/inconsistent paid sessions fail closed and need reconciliation.
- Only the authenticated owner can inspect a purchase. Success URLs are not proof of payment.
- Booking.finalPrice remains the historical UNIT price; totalAmount is the new total in cents.
  Infants have no seat, require an adult; maximum nine travellers.

## Code and validation

Preserve TypeScript/ESM style and the `@/` alias; avoid new `any`. Keep server-only modules out
of client components. Validate/bound requests, return JSON errors/statuses, log identifiers
without personal information. Preserve ES/EN, keyboard accessibility and reduced motion.
Run lint/build/unit/E2E and runtime audit for web changes; integration for database/payments.
Distinguish local tests, CI, real sandbox delivery and provider observations. Never claim
deployment, backups, scheduled cron or cleanup success without evidence.
