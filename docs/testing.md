# Pruebas y calidad

## Suite de referencia

La [ejecución de CI verificada el 12 de diciembre de 2026](https://github.com/KikolasDEV/yellow-airline/actions/runs/48972211095)
superó lint, build, auditoría runtime y las siguientes suites:

| Suite | Casos | Alcance |
| --- | ---: | --- |
| Unitarios | 21 | Precios, viajeros, asientos, totales y seguridad |
| Integración | 32 | PostgreSQL real aislado; proveedor Stripe simulado |
| E2E | 16 | Recorridos de navegador y controles HTTP |
| **Total** | **69** | |

La evidencia está asociada a esa ejecución, no es una garantía permanente sobre
versiones futuras o sobre el estado de los servicios externos.

## Ejecutar las comprobaciones

Requiere Node.js 22. Desde `web/`, con las dependencias instaladas:

```sh
npm run lint
npm run test:unit
npm run build
npx playwright install chromium
npm run test:e2e
npm audit --omit=dev
```

El build necesita una configuración válida, aunque no realiza migraciones ni seeds.
Consulta [desarrollo local](desarrollo-local.md) para preparar el entorno.

## Unitarios

Los tests conviven con el código en `web/src/lib/`.
Cubren precios, validación de pasajeros, distribución de asientos, totales de reservas
anteriores, límites de cuerpo, control de origen y separación de audiencias JWT.

```sh
npm run test:unit -- src/lib/checkout.test.ts
```

## Integración PostgreSQL

La suite requiere `TEST_DATABASE_URL` explícita hacia una base **local, aislada y con
nombre terminado en `_test`**. No utiliza `DATABASE_URL` como destino implícito
y rechaza hosts remotos.

Prepara previamente el esquema con las migraciones existentes, únicamente sobre esa base
de pruebas. La preparación completa también está descrita en el
[workflow de CI](../.github/workflows/ci.yml).

Ejemplo PowerShell con una conexión local ficticia que debes adaptar:

```powershell
$env:TEST_DATABASE_URL = 'postgresql://test:local-only@127.0.0.1:5432/yellow_airline_test'
npm run test:integration
Remove-Item Env:TEST_DATABASE_URL
```

Se ejecutan bloqueos y transacciones reales. Solo se simula el límite del proveedor de pagos.
Los casos incluyen:

- Competencia por asientos y capacidad.
- Reintentos, doble clic y entrega duplicada de eventos.
- Importes inconsistentes y estados ambiguos.
- Cancelación, expiración confirmada e idempotencia después de un timeout.
- Aislamiento de entorno y modo de pago.
- Compatibilidad de reservas anteriores.
- Propiedad de la compra, firma de webhook, contraseñas y rate limiting.

La limpieza elimina exclusivamente los fixtures de la suite.

## E2E

Playwright arranca una compilación de producción en el puerto `3100`.
La configuración fuerza recursos sintéticos y una conexión de base de datos inutilizable,
evitando heredar conexiones remotas del entorno local.

Los recorridos cubren filtros, fechas, selección de asientos, envío al checkout, estado
verificado, PDF, idioma persistente, temas, menú móvil, teclado, errores y layouts de
320, 390, 768 y 1440 px. Las API de estos recorridos están interceptadas.

Los controles de `api-guards.spec.ts` sí llaman handlers HTTP reales para comprobar
rechazo de origen, mantenimiento, firma ausente y cron no autorizado antes de efectos externos.

```sh
npm run test:e2e -- journey.spec.ts
```

## CI

El [job `web`](../.github/workflows/ci.yml) se ejecuta en PR y push a `main`.
Instala desde el lockfile, levanta PostgreSQL aislado, aplica sus migraciones y ejecuta
lint, unitarios, integración, build, E2E y auditoría de dependencias de ejecución.
Los resultados de navegador se guardan como artefacto si hay un fallo.

## Límites de la validación

Los mocks de navegador y del proveedor no acreditan una entrega real de Stripe.
La verificación del checkout en sandbox debe contrastar también el webhook firmado,
los reenvíos sin duplicados, cancelación, expiración, importes y documento descargado.

La navegación pública puede comprobar presentación y lectura del inventario sin crear
usuarios ni compras. No demuestra por sí sola el flujo autenticado de pago.
