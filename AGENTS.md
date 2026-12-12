# Project context for coding agents

## Read before working

1. `README.md`: public product overview.
2. `docs/README.md`: technical documentation index.
3. `docs/arquitectura.md` and `docs/logica-negocio.md`: architecture and booking invariants.
4. `web/AGENTS.md` before changing application code.
5. `docs/desarrollo-local.md` and `docs/testing.md` for setup and validation.

Keep the public README focused on the product and technical evidence. Do not add session
handoffs, pending task lists, private infrastructure identifiers or local backup paths there.
These agent instructions are maintained separately from public-facing project documentation.

## Current architecture

- Only `web/` is an application. It contains Next.js App Router UI and API, React,
  TypeScript, PostgreSQL/Prisma, Stripe Checkout and signed webhooks.
- Node.js 22; npm commands run inside `web/`. There is no root npm workspace.
  Keep the lockfile and `legacy-peer-deps=true` in `.npmrc`.
- Deployment: Vercel project `yellow-airline-next`, root `web`,
  https://yellow-airline-next.vercel.app/, production branch `main`.
- Definitive Prisma Postgres: `yellow-airline-demo`, Paris,
  resource `store_CQBi8NLCIipo70am`. Staging is separate and must not receive historical data.
- The public application MUST retain `APP_ENV=production` and `STRIPE_MODE=test`.
  Never enable real charges to make the application look more realistic.
- Six migrations preserve historical compatibility. Do not modify their files/checksums.
  New schema changes remain additive while historical compatibility is required.
- `client/` and `server/` are retired. Their source is recoverable at `273271f`;
  changelogs remain in `docs/archive/`. Do not recreate an Express proxy or root workspace.

## Design and implemented scope

- The travel-first redesign is implemented: local photography, yellow/charcoal identity,
  compact navigation, destination cards, flight rows and consistent account/booking screens.
- Preserve Spanish/English, keyboard navigation, visible focus, reduced motion and responsive
  layouts. Light is the initial theme; saved dark preferences remain supported.
- Keep imagery provenance in `web/public/images/README.md`; no borrowed airline branding.
- Do not reintroduce global portfolio/test-mode banners. Preserve the discreet clarification
  before payment and in the PDF that there are no real charges or valid travel documents.
  This presentation decision never authorizes weakening payment-mode checks.
- Search filters update immediately. Trips are one-way; travellers are chosen in the booking
  dialog. Do not advertise return-trip checkout, hotels, car hire, actual check-in or other
  functionality that is not implemented.
- Prices, availability and destination offers come from the inventory. No fabricated discounts,
  reviews, routes, services or operational claims.
- Redesign code: `c963688`; expanded browser tests: `9b3fecf`. The application was published
  and checked on 2026-12-12. Provider state must be rechecked before new operational work.

## Commands and validation

Run inside `web/` with Node.js 22:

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
npm run db:generate
npm run db:migrate:deploy
npm run db:verify
```

- Web changes require lint, build, unit tests, E2E and runtime audit.
  Database/payment changes also require integration tests.
- Integration requires explicit `TEST_DATABASE_URL` on loopback with a database ending
  `_test`; never infer it from `DATABASE_URL`. Remove only the suite's fixtures.
- E2E starts a production build on port 3100 with synthetic resources. Browser API mocks
  and the mocked Stripe integration boundary do not prove real Stripe delivery.
- Verified CI reference on 2026-12-12: 21 unit, 32 integration, 16 E2E tests;
  run `48972211095`. Do not substitute historical results for a new validation.
- Documentation-only changes require checking local links, removed-file references and
  `git diff --check`; do not claim new runtime test results unless actually executed.
- Do not blindly upgrade npm, Prisma or apply unsafe dependency overrides.

## Safety and authorization

- Never read or print real `.env` values, credentials, private keys or authentication tokens.
  Public examples and variable names are not evidence of valid deployed configuration.
- Preserve unfamiliar work and ignored local configuration. Never discard changes, force-push
  or rewrite history without explicit authorization.
- Commit, push and deploy only when authorized; a push to `main` can trigger CI,
  release automation and a production deployment. Do not merge release PRs automatically.
- Never migrate, restore, seed, reset or change providers without approval of exact targets.
  No migrations or seeds in install/build hooks.
- `db:migrate:deploy` requires `MIGRATION_APPROVED=true`; production also requires
  `MIGRATION_BACKUP_CONFIRMED=true`. These acknowledgements are not backup evidence.
- Restore only onto an approved empty private database. Never replace the definitive database
  with an older snapshot, which could discard purchases made after it.
- Seeds are explicitly gated and non-production only. Future inventory requires an approved
  additive operation, never rewriting dates of historically reserved flights.
- Keep backups and recovery keys outside Git and separately protected. Do not delete private
  legacy files or recovery material because their documentation was removed.
- Legacy Railway writers/webhook were paused and old Git deploy sources disconnected at the
  last verified handoff. Their deletion was reserved to the user; do not assume it happened.
  Do not delete shared resources or the unrelated Railway project `gymflow`.
- Keep definitive Vercel/Prisma/Stripe resources untouched unless their exact change is approved.
  Preview/staging must not receive definitive data or credentials.
- Do not spawn subagents unless the user or applicable instructions explicitly authorize them.

## Booking and payment invariants

- Every capacity/seat mutation locks the PostgreSQL Flight row inside the transaction.
- Orders persist immutable integer-cent prices, party, seats, environment and Stripe mode.
  Stripe session creation uses `checkout:<orderId>` idempotency.
- Keys, livemode, metadata and persisted payment mode must agree.
  Pre-migration NULL modes retain production=live/other=test; never backfill blindly.
- Release seats only after Stripe expiration is confirmed, never from a local timestamp alone.
  Unknown/inconsistent paid sessions fail closed and need reconciliation.
- Only the authenticated owner may inspect or cancel a purchase. Success URLs prove nothing.
- `Booking.finalPrice` remains the historical UNIT price; `totalAmount` is the total in cents.
  Infants have no seat and require an adult; maximum nine travellers.
- Normal maintenance preserves settlement processing for payments already in progress.
  A final snapshot requires pausing every writer deliberately.
- `APP_URL` is the canonical trusted origin, not an arbitrary incoming Host.

## Code and evidence

Preserve TypeScript/ESM style and the `@/` alias; avoid new `any`.
Keep server-only modules out of client components. Validate and bound requests,
return JSON errors/statuses and log identifiers without personal information.
Distinguish local tests, CI, real sandbox delivery and provider observations.
Never claim deployment, backups, cron execution or resource cleanup without evidence.
