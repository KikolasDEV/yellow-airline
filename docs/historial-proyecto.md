# Evolución técnica

Yellow Airline empezó como un frontend y un backend separados y evolucionó hacia una
aplicación unificada. El historial de Git conserva las implementaciones anteriores
y las decisiones que dieron forma al sistema actual.

## Principales hitos

| Etapa | Evolución |
| --- | --- |
| Marzo de 2026 | API con Express y TypeScript, cliente React/Vite, PostgreSQL, autenticación, idiomas y primeras reservas |
| Abril de 2026 | Precios dinámicos, Stripe Checkout, webhook y documentos PDF/QR; inicio de la aplicación `web/` |
| Noviembre de 2026 | Checkout transaccional, asientos persistidos, retenciones, idempotencia y pruebas concurrentes |
| Diciembre de 2026 | Unificación de interfaz y API, separación de entorno y modo de pago, conservación del historial de datos y retirada del código anterior |
| Diciembre de 2026 | Rediseño visual de búsqueda, destinos, cuenta y reservas; ampliación de E2E para temas, idiomas y móvil |

## Decisiones relevantes

### Una aplicación en lugar de dos servicios

La interfaz y la API se integraron en `web/`, reduciendo la separación entre cliente
y servidor y manteniendo los módulos de dominio diferenciados.
Las carpetas anteriores `client/` y `server/` no forman parte del árbol activo.

### Integridad antes que confirmación visual

El checkout pasó a persistir un pedido antes de contactar con el proveedor.
La capacidad y los asientos se protegen mediante transacciones y restricciones,
y la confirmación depende del estado de pago verificado, no de una URL de retorno.

### Compatibilidad de los datos

Las ampliaciones del esquema son aditivas. Las reservas anteriores conservan
la interpretación de sus precios y los pedidos mantienen el modo de pago con el que
se crearon, sin reclasificarse según el entorno actual.

### Diseño y comportamiento coherentes

El rediseño renovó la presentación sin modificar las reglas de compra.
La suite de navegador se amplió para cubrir filtros, selección, temas,
idiomas, teclado y diferentes anchos de pantalla.

## Referencias en Git

| Commit | Aportación |
| --- | --- |
| `84e48e8` | Inicio del proyecto |
| `bbb9927` | Creación de la aplicación `web/` |
| `df01f2a` | Checkout transaccional y retenciones de asientos |
| `8084240` | Pruebas de concurrencia, E2E y CI |
| `eaf6c67` | Separación del entorno de aplicación y del modo Stripe |
| `a55d2f5` | Retirada de aplicaciones y automatismos anteriores |
| `c963688` | Rediseño de la experiencia de viaje |
| `9b3fecf` | Ampliación de las pruebas de la interfaz |

Los [changelogs archivados](archive/README.md) conservan las releases de las aplicaciones
anteriores. El código previo a su retirada es consultable en el commit `273271f`.
