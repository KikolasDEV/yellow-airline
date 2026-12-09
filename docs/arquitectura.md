# Arquitectura

Referencia de código: `d306b12`; actualización documental **2026-12-03**.
El estado remoto se describe por separado en [estado actual](estado-actual.md).

## Tres aplicaciones independientes

| Directorio | Responsabilidad | Situación |
| --- | --- | --- |
| `web/` | Next.js App Router: UI, Route Handlers, autenticación, dominio y persistencia | Línea principal y destino Vercel |
| `client/` | SPA React/Vite que consume la API Express | Legacy, conservada para transición |
| `server/` | API Express, Prisma y webhook antiguo | Legacy, no retirar antes de preservar datos y conciliar pagos |

No hay workspace npm raíz: cada aplicación tiene `package.json`, lockfile e instalación propios.
`web/` no necesita ejecutar ni importar las aplicaciones legacy.

```text
Publicado en el corte autorizado del 2026-12-09/10:
Navegador -> Next.js en Vercel (web/)
                  |-> Prisma -> Prisma Postgres yellow-airline-demo (Free, París)
                  |-> Stripe Checkout sandbox
Stripe webhook --> Route Handler firmado -> transacción PostgreSQL
Cron protegido --> conciliación de compras conocidas

Sistema histórico:
Navegador -> React/Vite en Vercel (client/)
                  -> Express en Railway (server/) -> PostgreSQL antiguo
Stripe webhook ---------------------------------> Express
```

«Solo Vercel» significa un único despliegue de aplicación sin backend Railway: PostgreSQL
sigue siendo un servicio gestionado mediante integración y Stripe un proveedor externo.
La base definitiva es **yellow-airline-demo**; **yellow-airline-staging** sigue separada,
sin datos históricos. Las aplicaciones legacy permanecen conservadas y pausadas.

## Organización de web/

- `src/app/`: páginas, layout y API del mismo origen.
- `src/components/`: UI, shell y providers de sesión, idioma y tema.
- `src/modules/`: servicios y esquemas por dominio (`auth`, `flights`, `bookings`, `payments`).
- `src/lib/`: entorno, Prisma, Stripe, precios, asientos y seguridad de peticiones.
- `src/middleware/auth.ts`: helper de autorización de handlers, **no** interceptor Next.js.
- `prisma/`: esquema, seis migraciones aplicadas en la base definitiva; seed demo solo no productivo.
- `scripts/`: entorno, migración aprobada, verificación y conciliación.
- `tests/integration/`, `tests/e2e/` y tests junto al código: integración, navegador y unitarios.

Route Handlers usan runtime Node.js para Prisma, bcrypt, JWT y Stripe. Los módulos de servidor
no se importan en componentes cliente. Leer `web/AGENTS.md` antes de cambiar APIs Next.js.

## Superficie HTTP principal

Rutas bajo `/api`, implementadas en `web/src/app/api/`:

| Grupo | Rutas | Contrato |
| --- | --- | --- |
| Autenticación | `/auth/register`, `/auth/login`, `/auth/logout`, `/auth/session` | Cookie HttpOnly y sesión validada |
| Inventario | `/flights`, `/flights/seats` | Vuelos, precios y asientos disponibles |
| Reservas | `/bookings`, `/bookings/my-bookings` | No sustituir el checkout por escritura directa; reservas propias |
| Compras | `/payments/checkout-session`, `/payments/session`, `/payments/cancel` | Crear/reanudar, verificar y cancelar una compra del usuario |
| Webhook | `/payments/webhook` | Cuerpo original y firma Stripe; confirmación idempotente |
| Operación | `/health`, `/cron/reconcile` | Salud y conciliación con autorización de cron |

Los métodos y validaciones exactos están en cada `route.ts`; esta tabla no autoriza
operaciones ni implica que estén disponibles remotamente.

## Persistencia y compatibilidad

Fuente: `web/prisma/schema.prisma`.

- **User**: identidad, contraseña bcrypt, pasaporte e indicador VIP; no exponer datos personales.
- **Flight**: ruta, salida, precio base y capacidad; fila bloqueada al mutar capacidad/asientos.
- **Booking**: reserva histórica, pasajeros, referencia, sesión Stripe y precios. Los nuevos
  `selectedSeats` y `totalAmount` son aditivos; se conservan campos antiguos.
- **CheckoutOrder**: snapshot inmutable de pasajeros, asientos, importes, moneda, origen y
  entorno; relación con sesión Stripe y reserva confirmada.
- **FlightSeat**: exclusión de cada número de asiento por vuelo mediante clave compuesta.
- **RateLimitBucket**: contadores compartidos entre instancias, almacenados en PostgreSQL.

`finalPrice` es el precio **unitario** histórico en euros; `totalAmount` es el total nuevo en
céntimos. No reinterpretar ni reescribir importes antiguos. `CheckoutOrder.stripeMode`
persiste el modo nuevo; NULL conserva el contrato anterior (producción=live/resto=test),
incluida la metadata original al reintentar. No se rellena con el modo actual.

## Ciclo de una compra

1. El usuario autenticado elige vuelo, viajeros y asientos.
2. El servidor valida origen, cuerpo y reglas; dentro de transacción bloquea Flight con
   `SELECT ... FOR UPDATE`, comprueba capacidad y ocupa asientos.
3. Persiste CheckoutOrder en `CREATING` con precio inmutable antes de llamar a Stripe.
4. Crea la sesión con idempotencia `checkout:<orderId>` y metadata
   `app=yellow-airline-web`, `environment`, `orderId`, `stripeMode`; pasa a `OPEN` si procede.
5. Webhook firmado, consulta de estado o conciliación sincronizan la sesión.
6. Pago válido crea una única Booking `PAID`; inconsistencias llevan a `REVIEW`.
7. Solo la expiración confirmada por Stripe libera una retención y pasa a `EXPIRED`.
8. La UI consulta el estado de una compra propia antes de mostrar confirmación y PDF.

No hay garantía de pago por visitar `/success`, ni liberación por reloj local.
Los estados activos `CREATING`, `OPEN`, `REVIEW` cuentan para disponibilidad.

## Aislamiento y operación

- `APP_URL` fija el origen permitido y los retornos de Stripe; no se deriva del Host recibido.
- `APP_ENV` es explícito y distinto del scope Production/Preview de Vercel.
- El código local requiere `STRIPE_MODE` explícito y permite producción+test. Valida claves,
  livemode y metadata contra el modo persistido, sin perder aislamiento APP_ENV.
  Live solo se admite en APP_ENV production por compatibilidad; la demo debe usar test.
  Configuración producción+test y aceptación sandbox ya verificadas en la base definitiva.
- Webhooks legacy/Next se separan por metadata. No compartir escritores de checkout
  durante el corte; no usar el mismo sandbox/APP_ENV con bases Next divergentes.
- Flags de escritura, compras y confirmaciones permiten mantenimiento controlado.
- Cron definido a las 04:00 UTC, protegido por `CRON_SECRET`; no sustituye webhook ni alertas.
- Migraciones manuales aprobadas, nunca en build. Backups fuera de Git y recuperación que
  conserve compras posteriores al cambio.

Detalles de reglas: [lógica de negocio](logica-negocio.md).
Operaciones: [runbook](migration-to-vercel.md). Orden futuro: [próximos pasos](../proximos-pasos.md).
