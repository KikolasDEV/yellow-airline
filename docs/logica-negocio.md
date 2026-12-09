# Lógica de negocio

Contrato de **web/** en `d306b12`, documentado el **2026-12-03**.
Las diferencias legacy están señaladas; no confundir implementación con despliegue.

## Entidades y precios

User identifica al propietario. Flight aporta ruta, salida, capacidad y precio base.
CheckoutOrder guarda el compromiso inmutable de una compra. Booking conserva el historial pagado.
FlightSeat excluye números duplicados por vuelo. Esquema: `web/prisma/schema.prisma`.

- El servidor es la fuente de verdad del precio; no acepta un total calculado por el cliente.
- Precio unitario: `basePrice × (1 + occupancyRate) × urgencyFactor`, redondeado a dos decimales.
- La ocupación usada para pricing proviene de adultos/niños de reservas PAID.
- Urgencia según horas hasta salida: ≤24 h: 1,4; ≤72 h: 1,25; ≤7 días: 1,15;
  ≤14 días: 1,08; resto: 1.
- Disponibilidad sí descuenta además pedidos activos `CREATING`, `OPEN`, `REVIEW`.
- Dos primeras filas: suplemento de **18 € por asiento**; mapa generado según capacidad.
- CheckoutOrder persiste `unitAmount`, `seatAmount`, `amountTotal` en céntimos y moneda `eur`.
  Total: `unitAmount × (adults + children) + seatAmount`.
- `Booking.finalPrice` sigue siendo el precio **unitario** en euros. `totalAmount` es el
  total nuevo en céntimos. Para una reserva legacy sin total, derivar el total del unitario
  por adultos+niños; no reinterpretarlo como total ni aplicar suplementos retroactivos.

Fuentes: `web/src/lib/pricing.ts`, `web/src/lib/seats.ts` y servicio de pagos.

## Búsqueda y viajeros

- Búsqueda por origen/destino y fecha; resultados ordenados por salida.
- El checkout rechaza vuelos cuya salida esté a una hora o menos.
- Producto de solo ida; ida/vuelta requiere dos compras.
- Entre 1 y 9 adultos; niños/infantes no negativos; máximo **9 viajeros en total**.
- Los infantes no ocupan asiento, requieren adulto y no pueden superar el número de adultos.
- Cada adulto/niño necesita un asiento; cantidad exacta y sin duplicados.
- El servidor comprueba número y existencia de asiento según la capacidad, no solo formato.
- No alterar fechas de vuelos históricos reservados para fabricar catálogo futuro.

## Capacidad, concurrencia y duplicados

- Las reservas PAID consumen adultos+niños; infantes no consumen plazas.
- En Next.js también consumen capacidad las retenciones CREATING/OPEN/REVIEW.
- Cada mutación de capacidad/asientos bloquea la fila Flight con `FOR UPDATE` dentro de
  transacción. La clave FlightSeat por vuelo/número impide asignación doble.
- Se respetan asientos explícitos de reservas históricas; no inventar números para datos antiguos.
  Donde no existen se presenta asignación pendiente.
- Existe una restricción de Booking por usuario/vuelo. Una compra abierta del mismo
  usuario/vuelo se reanuda con su snapshot, aunque el nuevo clic envíe otra selección.
- Un pedido REVIEW no dispara otro pago: exige investigación del operador.
- No activar a la vez checkout Express y Next sobre el inventario final.

## Ciclo de compra Next.js

1. Validar usuario, origen, flags, payload, vuelo, capacidad y asientos.
2. Persistir CheckoutOrder CREATING y FlightSeat antes de la llamada externa.
3. Crear Stripe Checkout con clave de idempotencia `checkout:<orderId>` y metadata
   `app=yellow-airline-web`, `environment`, `orderId`, `stripeMode` para pedidos nuevos.
4. Registrar sesión y estado OPEN sin sobrescribir una confirmación que llegó antes.
5. Webhook firmado, consulta de sesión o conciliación sincronizan con Stripe.
6. Para confirmar: modo `payment`, pago `paid`, total, moneda, entorno, metadata,
   identidad de pedido/sesión y capacidad deben ser coherentes.
7. Crear una sola Booking PAID con total/asientos inmutables y referencia aleatoria.
8. Pago inconsistente, duplicado o posterior a expiración lleva a REVIEW y requiere conciliación.

### Expiración, timeout y cancelación

La fecha local orienta la conciliación, pero **nunca libera por sí sola** capacidad.
Una cancelación solicita/verifica expiración Stripe. Solo una sesión confirmada `expired`
y no pagada permite borrar la retención y pasar a EXPIRED.
Una creación con timeout es ambigua: reusar idempotencia o conciliar, no generar otro cobro.
Sesiones desconocidas fallan de forma cerrada; no adoptar una sesión ajena ni soltar plazas.

### Entorno y modo de pago

El código local requiere **`STRIPE_MODE=test|live`**, independiente de APP_ENV.
Producción+test está permitido; live solo en producción, nunca para esta demo pública.
Las claves, livemode y metadata deben coincidir con el modo persistido del pedido.
Los pedidos previos con `stripeMode=NULL` conservan producción=live/resto=test y pueden
tener la metadata original sin modo. No se reclasifican con la configuración actual.
Cancelar, reanudar y conciliar exige entorno y modo compatibles antes de contactar Stripe.
La sexta migración es aditiva y se aplicó a la base definitiva durante el corte autorizado.

## Identidad, propiedad y seguridad

- Email único, contraseñas bcrypt y sesión Next JWT en cookie HttpOnly.
- Solo el usuario autenticado propietario consulta o cancela su compra y lista sus reservas.
- `/success?session_id=...` no prueba pago: la UI consulta estado verificado.
- `APP_URL` es el origen confiable para mutaciones/retornos, no el Host recibido.
- Firma Stripe sobre cuerpo original; webhook accesible sin eliminar validación.
- Eventos Next se separan de legacy por metadata; los contratos no son intercambiables.
- PDF/QR usa referencia, no credenciales ni datos de autenticación; documento de demo.

## Mantenimiento y revisión

- Checkout necesita `WRITES_ENABLED`, `PAYMENTS_ENABLED` y `SETTLEMENTS_ENABLED`.
- Mantenimiento habitual bloquea escrituras/compras, manteniendo confirmaciones para
  pagos ya iniciados. Un snapshot final sí pausa **todos** los escritores.
- REVIEW requiere contrastar Stripe, pedido, reserva, capacidad e historial. No borrar el
  pedido ni repetir el cobro como reparación; puede necesitar devolución/corrección auditada.
- Cron y script de conciliación ayudan a resolver compras, no sustituyen webhook ni alertas.

## Diferencias del legacy

React conserva su contrato de token en frontend; Next usa cookie y audiencia propia.
Express no comprende las retenciones CheckoutOrder/FlightSeat: su capacidad histórica
se basa en Booking PAID. Por eso un rollback a legacy exige cerrar retenciones y comprobar
compatibilidad de campos nuevos antes de reabrir compras.

El legacy tiene controles `LEGACY_WRITES_ENABLED`, `LEGACY_WEBHOOK_ENABLED` y
`FLIGHT_ADMIN_TOKEN`; no son prueba de que estén configurados remotamente.
Conservar sus migraciones históricas, pero crear las nuevas solo en `web/`.

Operación y recuperación: [runbook](migration-to-vercel.md).
Trabajo futuro: [próximos pasos](../proximos-pasos.md).
