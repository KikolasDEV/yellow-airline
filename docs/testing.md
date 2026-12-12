# Testing

## Validación de limpieza (2026-12-12)

Solo existe la aplicación `web/`. Lint/build, 21 unitarios, 32 integración PostgreSQL y 9 E2E,
auditoría runtime sin avisos tras retirar las carpetas legacy. La integración usa un cluster
nuevo en loopback:55443 y base `_test`; el temporal anterior tenía un archivo faltante,
no era un defecto de aplicación ni una incidencia de producción.
CI remota del primer push: `48433430142`, success; resultados del segundo push en estado actual.
Backup portable definitivo restaurado: todas las tablas/secuencias y sus huellas coinciden.
La sección legacy inferior conserva comandos/resultados HISTÓRICOS: sus directorios ya no existen.

Actualización documental **2026-12-03**, código base `d306b12`.
Estos comandos son procedimientos; no se han vuelto a ejecutar suites en esta tarea documental.
Node.js 22. Ejecutar comandos dentro de cada aplicación; no existe runner raíz.

## Validación técnica posterior al relevo (2026-12-03)

**Repetida durante el corte del 2026-12-09/10:** 21 unitarios, 32 integración, 9 E2E,
lint/build y auditoría runtime sin avisos tras actualizar DOMPurify transitivo a 3.5.1.
Aceptación remota sin mocks: registro/login de cuenta ficticia, compra test de 102,60 €,
webhook original/reenvío/expiración POST 200, una sola reserva, asiento/total correctos,
PDF con DEMO/QR y doble clic/cancelación con expiración Stripe confirmada.
Conciliación remota autenticada sin pendientes; prueba sin sesión devuelve 401.
Datos históricos reales respaldados, restaurados y comparados por huellas/secuencias.
Esto no equivale al login manual de la cuenta antigua ni a observar el cron programado.
La auditoría completa conserva avisos de herramientas (4 altos y 1 bajo); no afectan al
resultado runtime limpio y no se aplicaron upgrades mayores ni overrides.

En `web/`: **21 unitarios, 32 integración y 9 E2E**; lint/build satisfactorios.
Instalación reproducible comprobada con `npm ci`; Prisma 6.19.3 generado.
Integración sobre PostgreSQL 18 temporal loopback, puerto 55439, base `_test`, solo fixtures.
Se aplicaron seis migraciones exclusivamente allí; no se migró staging ni producción.
Los casos nuevos cubren producción+test, claves/modos cruzados, metadata ausente/incompatible,
histórico NULL test/live, idempotencia antigua, firma/modo de webhook, cancelación y cron.
E2E comprueba aviso ES/EN móvil/reduced motion y texto DEMO en el PDF descargado.
El servidor E2E fuerza claves ficticias, conexión loopback inutilizable y VERCEL=0.
Runtime auditado sin vulnerabilidades. Auditoría completa: cuatro avisos altos en herramientas
Prisma 6, sin aplicar actualización mayor ni overrides. Suites legacy no repetidas.
Los resultados históricos siguientes se conservan como referencia, no se suman a los nuevos.

## Resultados anteriores registrados

| App | Unitarios | Integración | E2E |
| --- | ---: | ---: | ---: |
| web | 8 | 17 | 8 |
| client | 4 | — | 4 |
| server | 8 | — | — |

**49 tests superados** en la validación técnica previa, junto a lint/build de las tres apps y
auditorías runtime satisfactorias. No se conserva aquí una fecha individual por ejecución;
es evidencia de la sesión anterior, no un informe recién generado.
El ensayo local de dump/restore fue con fixtures y preservó huellas/secuencias: **no es backup
de Railway** ni prueba de importación de datos reales.

Repetir tras cambios de código y antes del lanzamiento. Ver [estado actual](estado-actual.md).

## web/

```powershell
npm ci
npm run lint
npm run test:unit
npm run build
npx playwright install chromium
npm run test:e2e
npm audit --omit=dev
```

- Unitarios: reglas de precios/asientos, totales legacy, validación de pasajeros, CSRF, límites de
  cuerpo y separación de audiencias JWT.
- Playwright: servidor Next de producción en 3100, búsqueda/selección/envío de asientos,
  estado de compra verificado, idioma persistente y descarga PDF. Las API están mockeadas.
- Playwright no prueba entrega real de Stripe ni una base remota.
- Los tests `api-guards.spec.ts` sí llaman handlers HTTP reales para probar rechazo de origen,
  mantenimiento, firma ausente y acceso al cron, sin necesitar credenciales de base de datos.

## Integración PostgreSQL

Crear una base **local, aislada, con nombre terminado en `_test`**. No usar recursos productivos.
Preparar su esquema con las migraciones de `web/`, siguiendo los controles de entorno y aprobación
del runbook. Alternativamente, los pasos exactos están automatizados en el job `web` de CI.

```powershell
$env:TEST_DATABASE_URL = 'postgresql://test:local-only@127.0.0.1:5432/yellow_airline_test'
npm run test:integration
Remove-Item Env:TEST_DATABASE_URL
```

Se ejecutan bloqueos y transacciones reales en PostgreSQL. Solo se mockea el límite del SDK Stripe.
Cobertura: competencia por asientos/capacidad, doble clic, entrega duplicada concurrente, importes
inconsistentes, retenciones, expiración confirmada, aislamiento de entorno, reservas históricas,
timeout al crear sesión/idempotencia, propiedad de compra, firma inválida, bcrypt y rate limit atómico.
La suite rechaza hosts remotos y no toma DATABASE_URL como destino implícito. Borra solo sus fixtures.

Tests concretos:
```powershell
npm run test:unit -- src/lib/checkout.test.ts
npm run test:integration -- -t "serializes"
npm run test:e2e -- journey.spec.ts
```

## Legacy

En client/: `npm run lint`, `npm run build`, `npm run test:unit`, `npm run test:e2e`.
En server/: `npm run lint`, `npm run build`, `npm run test:unit`.
Sus E2E usan mocks de red, no un backend real.
Para validar server sin modificar dist/ versionado:
`npm run build -- --outDir <directorio-temporal-dedicado>`.

## CI

El job web instala con npm ci, ejecuta lint/unitarios, migra PostgreSQL local de CI, prueba
integración, build, E2E y auditoría runtime. Los jobs legacy siguen activos durante la transición.
El trigger local actual contempla **PR y push contra main**; su ejecución remota no está verificada.
Una ejecución local o un push satisfactorio no demuestran que los jobs remotos hayan pasado.
Se conserva el aviso de herramientas Prisma 6 descrito en
[dependencias del runbook](migration-to-vercel.md#dependencias); no aplicar upgrade mayor ciego.

## Validación manual obligatoria

Una compra Stripe sandbox real, entrega/reenvío del webhook, cancelación/expiración, PDF y
restauración de datos deben pasar antes del cambio. Seguir
[el runbook](migration-to-vercel.md) y registrar evidencias sin PII.
También verificar health 200, login histórico autorizado, cron/alertas y ausencia de llamadas
a Railway. La última evidencia remota no cumple aún estos criterios.

## Aceptación aún pendiente

La separación `STRIPE_MODE`, el aviso de demo y ambos triggers CI están implementados
localmente y desplegados en el corte. La aceptación sandbox, webhook/reenvío, conciliación
autenticada y backup/restauración reales ya se verificaron. Falta CI remota, login histórico manual
y observación de cron programado/alertas.
Plan de ejecución: [próximos pasos](../proximos-pasos.md).
