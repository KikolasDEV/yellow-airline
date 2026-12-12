# Producto y alcance

## Objetivo

Yellow Airline modela una experiencia de reserva de vuelos de principio a fin:
búsqueda, cuenta de usuario, pasajeros, asientos, checkout, confirmación y consulta
de reservas con PDF y QR.

El proyecto permite evaluar tanto la experiencia de usuario como el tratamiento de
concurrencia, pagos asíncronos, autorización y persistencia.
No ofrece transporte ni emite documentación válida para viajar.

## Recorrido del usuario

1. Explorar destinos o filtrar vuelos por origen, destino y fecha.
2. Elegir un vuelo y configurar adultos, niños y bebés.
3. Seleccionar los asientos necesarios y consultar el importe estimado.
4. Crear una cuenta o iniciar sesión para continuar la compra.
5. Completar el checkout de pruebas y esperar la confirmación verificada.
6. Consultar las reservas propias y descargar el documento PDF.

La búsqueda actualiza los resultados al cambiar los filtros.
Los pasajeros se seleccionan al reservar, no desde el buscador inicial.

## Requisitos funcionales

| Área | Comportamiento |
| --- | --- |
| Descubrimiento | Filtros de ruta y fecha, fechas disponibles, sugerencias y precios sobre inventario existente |
| Identidad | Registro, login, consulta de sesión y logout |
| Viajeros | Al menos un adulto, máximo nueve personas y bebés acompañados sin asiento |
| Asientos | Selección individual, capacidad controlada y suplementos indicados |
| Compra | Pedido persistido, precio confirmado en servidor y creación idempotente del checkout |
| Confirmación | Verificación de pago, importe, moneda, entorno y propiedad antes de confirmar |
| Postcompra | Reservas propias, localizador, viajeros, asientos, importe y PDF con QR |
| Presentación | Español/inglés, móvil/escritorio, temas claro/oscuro y navegación por teclado |

Yellow Gold identifica la experiencia de cuenta; no es una suscripción comercial.
La aclaración de ausencia de cargos y de validez para viajar aparece en el paso de pago
y en el documento descargado.

## Requisitos de calidad

- Integridad de asientos y capacidad incluso con solicitudes concurrentes.
- Precios calculados en servidor y snapshot de compra inmutable.
- Procesamiento idempotente de reintentos y eventos de pago.
- Validación de entradas, autorización por propietario, control de origen y rate limiting.
- Separación entre configuración de aplicación y modo de pago.
- Interfaz adaptable, foco visible y respeto a movimiento reducido.
- Pruebas unitarias, integración con PostgreSQL y E2E automatizadas.

## Límites deliberados

- Solo se reservan trayectos de ida; ida y vuelta requiere dos compras independientes.
- Stripe funciona en pruebas: no se realizan cargos reales.
- No hay integración con aerolíneas o GDS, emisión real ni check-in operativo.
- Las dos primeras filas tienen un suplemento de 18 € por asiento; no representan una
  certificación aeronáutica ni una ubicación de emergencia.
- No se implementan hoteles, alquiler de coches, reembolsos automáticos o un panel de soporte.
- No se anuncian descuentos, disponibilidad ni servicios inexistentes.
- Un pedido `REVIEW` necesita revisión, no otro intento automático de cobro.

Detalles de implementación: [arquitectura](arquitectura.md) y
[reglas de negocio](logica-negocio.md).
