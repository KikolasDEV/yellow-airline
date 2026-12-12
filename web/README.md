# Yellow Airline · Next.js

Aplicación unificada para Vercel: interfaz, autenticación con cookie HttpOnly, vuelos, reservas,
asientos persistidos, Stripe Checkout/webhook, estados de compra verificados y PDF con QR.

Versión **0.1.0**; Next.js **16.4.6**, React **19.2.4**, Prisma **6.19.3**, Node **22.x**.
Actualización **2026-12-12**: corte consolidado en Git, código legacy retirado y pipelines solo web.
No depende de ejecutar `client/` ni `server/`.

## Estado y destino

Proyecto publicado `yellow-airline-next`, URL **https://yellow-airline-next.vercel.app/**.
Deployment READY `dpl_4dCsatTCZBGzzSadWcerRhV9og9K`: health 200, flags habilitados,
base definitiva Prisma Postgres `yellow-airline-demo`, Free/París y seis migraciones.
Backup real cifrado/restaurado; historial conservado y ocho vuelos futuros añadidos con aprobación.
Staging no recibió datos históricos ni la sexta migración; sigue siendo un entorno separado
que debe prepararse antes de nuevos tests remotos.

Es una **demo sin cobros reales**. `APP_ENV=production` +
`STRIPE_MODE=test` está desplegado, junto al aviso bilingüe y PDF.
Compra sandbox real, webhook/reenvío 200, reserva única, cancelación/expiración y PDF verificados.
No usar claves live para la demo. Los pedidos antiguos sin modo conservan su contrato original.

Leer [estado actual](../docs/estado-actual.md) y [próximos pasos](../proximos-pasos.md)
antes de continuar. Instrucciones de código: [AGENTS.md](AGENTS.md).

**No ejecutar migraciones ni reemplazar producción sin seguir
[el runbook](../docs/migration-to-vercel.md).**

## Local

Desde `web/`, Node 22. Preparar privadamente `.env.local` a partir de `.env.example`.
Usar PostgreSQL **local aislado**, Stripe test y secretos propios.
Configurar APP_ENV=development, STRIPE_MODE=test, APP_URL y ambas conexiones a la misma base.
Confirmar el destino local antes de la migración siguiente; no es una receta para recursos remotos.

```powershell
npm ci
npm run check:env
$env:MIGRATION_APPROVED = 'true'
npm run db:migrate:deploy
npm run db:verify
npm run dev
```

Flags desactivados por defecto. Tras configurar el webhook test, habilitar conscientemente
WRITES_ENABLED, PAYMENTS_ENABLED y SETTLEMENTS_ENABLED. `.env.local` también se carga en scripts Prisma.
No hay migraciones ni seeds en el build. El servidor local usa normalmente el puerto 3000.
El seed demo es opcional, protegido y no sustituye un traslado de datos.

## Calidad

`npm run lint`, `npm run test:unit`, `npm run build`, `npm run test:e2e`.
Integración local PostgreSQL: `npm run test:integration` con TEST_DATABASE_URL explícita.
Runtime: `npm audit --omit=dev`. Ver [testing](../docs/testing.md) para prerrequisitos y
resultados actuales: 21 unitarios, 32 integración y 9 E2E repetidos el 2026-12-09/10.

## Herramientas operativas

| Comando | Alcance |
| --- | --- |
| `npm run check:env` | Validar entorno declarado; no prueba paridad con Vercel |
| `npm run check:staging-env` | Validar específicamente staging |
| `npm run db:generate` | Generar cliente Prisma |
| `npm run db:migrate:deploy` | Aplicar pendientes tras aprobación de destino/operación |
| `npm run db:verify` | Leer conteos, huellas, secuencias y migraciones; no es backup |
| `npm run payments:reconcile` | Escribir estados tras consultar Stripe; requiere aprobación |

No ejecutar `db:migrate:dev`, reset ni seed contra la base definitiva.

## Despliegue

Root `web`, Next.js, Node 22, install `npm ci`, build `npm run build`, sin output override.
Prisma Postgres mediante integración Vercel. Cron diario de conciliación protegido por CRON_SECRET,
verificado mediante invocación remota autenticada, sin pendientes. Su ejecución programada
y alertas quedan para observación. Staging y producción están separados.
Railway está pausado y sin fuente Git, no eliminado. El usuario hará su retirada manual;
el backup portable actual ya pasó restauración de todas las tablas y secuencias.
El runbook se consulta antes de modificar proveedores. La futura limpieza se integra en
`proximos-pasos.md`; no se ha ejecutado.
