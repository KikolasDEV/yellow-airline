# Yellow Airline Server — legacy

API Express 5 con TypeScript, Prisma/PostgreSQL, bcrypt/JWT y Stripe.
Versión **1.3.0**, Node **22.x**. Referencia histórica de alojamiento:
`https://yellow-airline-production.up.railway.app` (sin verificación remota en esta actualización).

**Actualización documental: 2026-12-03.** El desarrollo principal está en
[`web/`](../web/README.md); Express se conserva para transición y recuperación.
La base antigua todavía no tiene respaldo/importación reales verificados.
No retirar Railway ni su base antes de preservar datos, conciliar pagos y aceptar el corte.

## Desarrollo local

Desde `server/`: `npm ci`, preparar configuración privada para PostgreSQL y Stripe test
aislados, y `npm run dev`. El puerto local habitual es 5000.
No usar credenciales ni datos productivos en pruebas.
Comandos disponibles:

```powershell
npm run lint
npm run test:unit
npm run build
npm run start
```

`dist/` contiene artefactos generados **versionados**. Para revisar el build sin cambiarlos:
`npm run build -- --outDir <directorio-temporal-dedicado>`.
`db:deploy` y `db:seed` existen, pero no son una receta de migración remota:
las migraciones nuevas pertenecen a `web/`; no ejecutar operaciones remotas sin destino aprobado.

## Controles de transición implementados

- `LEGACY_WRITES_ENABLED=false`: bloquea registro, checkout y CRUD de vuelos.
- `LEGACY_WEBHOOK_ENABLED=false`: pausa confirmaciones con 503 para conservar reintentos.
- `FLIGHT_ADMIN_TOKEN`: exige token de operador para CRUD; nunca enviarlo desde frontend.
- El webhook ignora sesiones etiquetadas como Next.js.

Estos controles requieren comprobar configuración/redeploy remoto. No asumir que están activos.
Express no comprende retenciones/asientos de CheckoutOrder: no abrir a la vez compras legacy y Next.

Conservar [CHANGELOG.md](CHANGELOG.md), migraciones históricas y tags.
Leer [estado](../docs/estado-actual.md), [runbook](../docs/migration-to-vercel.md),
[testing](../docs/testing.md) y [próximos pasos](../proximos-pasos.md).
