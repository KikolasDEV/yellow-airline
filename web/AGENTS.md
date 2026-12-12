# Application instructions

Read `../AGENTS.md` and the technical documentation linked there.
This directory is the only application; all npm commands run here.

## Framework documentation

Before changing Next.js APIs or conventions, read the relevant installed documentation
in `node_modules/next/dist/docs/`. Do not assume APIs from another version.
The package manifest and lockfile determine the actual installed versions.

## Structure and conventions

- `src/app/`: pages, layout and same-origin Route Handlers.
- `src/components/`: presentation, account/booking screens and providers.
- `src/modules/`: auth, flights, bookings and payments services/validation.
- `src/lib/`: configuration, persistence, pricing, seat and request-security helpers.
- `src/middleware/auth.ts` is an ordinary helper, not a Next.js interception file.
  Authorization belongs in the relevant handlers.
- Use Node.js runtime for Prisma, bcrypt, JWT and Stripe.
  Never import server-only helpers into client components.
- Keep the `@/` alias, explicit types and the surrounding TypeScript/ESM style.

## Interface

Preserve the implemented travel-first design and shared CSS tokens.
The home page uses instant origin/destination/date filters, inventory-derived offers and
one-way flight selection. The booking dialog owns passenger and seat selection.
Keep account, payment-status and reservation screens visually consistent.

Spanish/English, light/dark preferences, keyboard access, reduced motion and mobile layouts
are part of the existing scope. Preserve contextual payment/PDF clarification without
reintroducing global test/portfolio labels or suggesting real ticket issuance.

## Persistence and payments

- Preserve all six migration files and historical Booking semantics.
- `CheckoutOrder` owns the immutable price/passenger/seat snapshot before Stripe is called.
- Lock the Flight row for capacity mutations and maintain seat uniqueness per flight.
- Signed webhook, state inspection and reconciliation must use the same validated lifecycle.
- Never confirm payment from a redirect or release seats without verified Stripe expiration.
- Require authenticated ownership for order/reservation access.
- Keep `STRIPE_MODE` explicit and sandbox enabled for the public application.
- Existing NULL-mode orders preserve their original environment/mode and metadata contract.
- `APP_ENV` is independent of the Vercel Production/Preview scope.
  `APP_URL` must match the configured trusted browser origin for mutations.
- Do not run migrations/seeds during build or use production resources for tests.

## Verification

```text
npm run lint
npm run test:unit
npm run build
npm run test:e2e
npm audit --omit=dev
```

For database/payment changes, also run `npm run test:integration` against explicit
loopback `TEST_DATABASE_URL` ending `_test`. E2E uses synthetic resources on port 3100;
its API mocks do not establish external provider delivery.

No provider, database or payment-mode changes are implied by a request to change the UI.
Follow the authorization and recovery safeguards in the root instructions.
