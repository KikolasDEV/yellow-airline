# Arquitectura

## Visión general

Yellow Airline es una aplicación unificada: la interfaz y la API comparten origen
y despliegue. PostgreSQL conserva usuarios, inventario, pedidos y reservas;
Stripe gestiona el checkout y comunica su resultado mediante eventos firmados.

```text
Navegador ──→ Next.js en Vercel
                   ├── Páginas y componentes
                   ├── Route Handlers ──→ Servicios de dominio ──→ PostgreSQL
                   └── Checkout ──→ Stripe
                                      │
Webhook firmado ←─────────────────────┘
       └──→ Validación e integración transaccional del pago

Cron autenticado ──→ Conciliación de compras conocidas
```

La aplicación reside en `web/`. No necesita un backend Express independiente
ni una instalación npm en la raíz.

## Organización

| Directorio | Responsabilidad |
| --- | --- |
| `src/app/` | Páginas, layout y API del mismo origen |
| `src/components/` | Interfaz, navegación y providers de sesión, idioma y tema |
| `src/modules/` | Servicios y validaciones por dominio: auth, flights, bookings y payments |
| `src/lib/` | Entorno, persistencia, precios, asientos y seguridad de peticiones |
| `src/middleware/auth.ts` | Helper de autorización utilizado por los handlers |
| `prisma/` | Esquema y migraciones de base de datos |
| `scripts/` | Validación de configuración, migraciones, verificación y conciliación |
| `tests/` | Integración y E2E; los unitarios también conviven con el código que prueban |

Los handlers con acceso a base de datos y pagos utilizan runtime Node.js.
Los módulos de servidor se mantienen fuera de los componentes cliente.

## API principal

Las rutas de esta tabla son relativas a `/api`.

| Área | Rutas | Responsabilidad |
| --- | --- | --- |
| Autenticación | `/auth/register`, `/auth/login`, `/auth/logout`, `/auth/session` | Identidad y sesión en cookie HttpOnly |
| Inventario | `/flights`, `/flights/seats` | Vuelos, precios y disponibilidad |
| Reservas | `/bookings`, `/bookings/my-bookings` | Reservas del propietario; la creación pasa por checkout |
| Compras | `/payments/checkout-session`, `/payments/session`, `/payments/cancel` | Crear o reanudar, verificar y cancelar una compra propia |
| Eventos | `/payments/webhook` | Verificar firma y procesar eventos de forma idempotente |
| Operación | `/health`, `/cron/reconcile` | Salud del servicio y conciliación autenticada |

Los métodos HTTP, esquemas y límites están definidos en
[`web/src/app/api/`](../web/src/app/api).

## Modelo de datos

Fuente: [`web/prisma/schema.prisma`](../web/prisma/schema.prisma).

- **User:** identidad, hash de contraseña, pasaporte e indicador de pertenencia a Yellow Gold.
- **Flight:** origen, destino, salida, precio base y capacidad.
- **CheckoutOrder:** estado de compra y snapshot inmutable de pasajeros, asientos, importes,
  moneda, entorno y sesión Stripe.
- **FlightSeat:** asignación de un número de asiento a un pedido, con unicidad por vuelo.
- **Booking:** reserva confirmada, referencia, viajeros, asientos e importes.
- **RateLimitBucket:** contadores compartidos entre instancias para limitar peticiones.

Las ampliaciones del esquema conservan compatibilidad con reservas anteriores.
`Booking.finalPrice` representa el precio unitario histórico; `totalAmount` guarda
el total en céntimos. Los pedidos anteriores sin `stripeMode` mantienen su contrato original,
sin reclasificarse según la configuración actual.

## Ciclo de una compra

1. El usuario autenticado elige vuelo, viajeros y asientos.
2. El servidor valida origen, petición y reglas de dominio.
3. Una transacción bloquea la fila del vuelo con `SELECT … FOR UPDATE`,
   comprueba capacidad y reserva los asientos.
4. Se persiste el pedido en `CREATING` antes de contactar con Stripe.
5. Se crea la sesión con idempotencia `checkout:<orderId>` y metadata de pedido y entorno.
6. El webhook, la consulta de estado o la conciliación verifican el resultado del proveedor.
7. Un pago coherente crea una única reserva `PAID`; las inconsistencias pasan a `REVIEW`.
8. Solo una expiración confirmada por Stripe libera una retención y pasa a `EXPIRED`.
9. La interfaz consulta una compra propia antes de presentar la confirmación.

Visitar una URL de éxito no acredita un pago. Los pedidos activos `CREATING`, `OPEN`
y `REVIEW` cuentan para disponibilidad.

## Seguridad y aislamiento

- `APP_URL` fija el origen permitido para mutaciones y retornos de checkout.
- La autenticación y la autorización por propietario se comprueban en el servidor.
- `APP_ENV` y `STRIPE_MODE` son explícitos e independientes del scope de despliegue.
- Claves, modo de pago, metadata y pedido persistido deben ser coherentes.
- La aplicación pública utiliza Stripe en pruebas; los entornos no comparten datos reales
  ni credenciales productivas.
- Los flags de escrituras, pagos y confirmaciones permiten mantenimiento controlado.
- La conciliación autenticada complementa al webhook, sin sustituir sus validaciones.
- Las migraciones se aplican deliberadamente fuera del build; los secretos no se versionan.

Lecturas relacionadas: [reglas de negocio](logica-negocio.md),
[desarrollo local](desarrollo-local.md) y [pruebas](testing.md).
