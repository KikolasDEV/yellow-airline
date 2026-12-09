# PRD — Yellow Airline

Actualización **2026-12-03**. Alcance de código referido a `d306b12`;
publicación y evidencias en [estado actual](estado-actual.md).

## Producto y objetivo

Demo de portfolio que modela una reserva de vuelo: búsqueda, autenticación, pasajeros,
asientos, checkout sandbox, confirmación persistida y consulta con PDF/QR.
Permite enseñar producto, interfaz, reglas de dominio, concurrencia, seguridad y operación.
No ofrece transporte, no cobra dinero real y no emite documentación válida para viajar.

## Usuario objetivo

- Visitante del portfolio que explora el catálogo y la experiencia de compra.
- Usuario registrado que simula una reserva y consulta únicamente sus viajes.
- Operador del proyecto que valida datos, eventos y funcionamiento de la demo.

La capa VIP es parte de la experiencia de marca, no una suscripción comercial.
No existe una consola administrativa completa de producto.

## Estado y alcance

| Área | Implementado en web/ | Pendiente operativo/producto |
| --- | --- | --- |
| Descubrimiento | Ruta/fecha, calendario, disponibilidad y sugerencias sobre inventario | Catálogo futuro en el destino |
| Sesión | Registro/login, cookie HttpOnly, consulta/logout | Validación remota y login histórico tras traslado |
| Compra | Pasajeros/asientos, snapshot de precios, idempotencia y capacidad bloqueada | Compra sandbox completa en la URL final |
| Confirmación | Firma webhook, validación de sesión, propiedad y revisión de inconsistencias | Entrega/reenvío remotos verificados |
| Postcompra | Reservas propias y PDF/QR | Aceptación final con datos conservados |
| Presentación | Español/inglés, responsive, temas | Aviso visible inequívoco de demo |
| Plataforma | Next.js unificado y herramientas de migración/conciliación | Separar modo Stripe, trasladar datos y publicar |

## Requisitos funcionales

- **RF-01 Búsqueda:** origen/destino y fecha, precio calculado por servidor y disponibilidad.
- **RF-02 Autenticación:** nombre/email/pasaporte/contraseña; hash bcrypt; JWT en cookie
  HttpOnly en Next.js. No reutilizar el token localStorage legacy como sesión nueva.
- **RF-03 Reserva:** usuario autenticado, al menos un adulto, hasta nueve viajeros,
  infantes sin asiento y no más que adultos, asientos únicos para adultos/niños.
- **RF-04 Compra:** pedido persistido antes de Stripe, precios inmutables y creación idempotente.
  No vender capacidad ni asientos retenidos por otra compra.
- **RF-05 Confirmación:** solo un pago verificado permite Booking PAID. Webhook,
  consulta de estado y conciliación usan las mismas reglas; una URL de éxito no acredita pago.
- **RF-06 Postcompra:** solo el dueño inspecciona la compra; reservas pagadas muestran
  referencia, ruta, viajeros, importe y PDF/QR sin incluir secretos.
- **RF-07 Demo:** objetivo aprobado de entorno público con Stripe test y aviso visible.
  La separación `STRIPE_MODE`, aviso, despliegue/configuración y aceptación sandbox remotos
  están verificados. No se emiten billetes ni se realizan cargos reales.

## Requisitos no funcionales

- TypeScript, entradas validadas, errores JSON, cuerpos acotados, control de origen y rate limit.
- PostgreSQL y transacciones para integridad de inventario; compatibilidad histórica aditiva.
- Interfaz con teclado, responsive, español/inglés y reduced motion.
- Secretos solo en configuración protegida; Preview/staging sin recursos productivos.
- Lint/build/tests y auditoría runtime antes de publicar; aceptación manual sandbox adicional.
- Un único despliegue Next.js en Vercel como objetivo, sin dependencia operativa de Railway.
- Datos históricos conservados, backup restaurable y rollback sin pérdida de compras nuevas.

## Límites deliberados

- Solo ida; ida/vuelta se representa con dos compras independientes.
- Pago con tarjeta en Checkout alojado; no ampliar métodos diferidos sin revisar capacidad.
- No integración con aerolíneas, GDS, emisión real, facturación comercial o check-in real.
- Las dos primeras filas llevan suplemento de 18 €/asiento, sin atribuirles certificación
  aeronáutica ni salida de emergencia.
- No reembolsos automáticos, panel de soporte completo ni resolución automática de REVIEW.
- No descuentos ni disponibilidad ficticios para inducir una compra.
- No eliminar datos ni infraestructura legacy como parte de una simple publicación.

## Aceptación de la entrega final

La entrega se considerará completa al verificar la URL nueva, datos históricos conservados,
health 200, checkout sandbox y webhook idempotente, reserva/PDF correctos, aviso de demo,
operación independiente de legacy y recuperación probada.
Ni un build local ni un despliegue verde por sí solos cumplen esos criterios.

Orden y criterios detallados: [próximos pasos](../proximos-pasos.md).
Reglas exactas: [lógica de negocio](logica-negocio.md).
