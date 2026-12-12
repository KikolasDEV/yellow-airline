# Yellow Airline

**Una experiencia de reserva de vuelos, desde la búsqueda hasta la confirmación.**

Aplicación full stack con búsqueda de destinos, selección de pasajeros y asientos,
pagos con Stripe y gestión de reservas. Una única aplicación reúne interfaz, API y
persistencia, con especial atención a la integridad del inventario y la seguridad del checkout.

**[Ver aplicación](https://yellow-airline-next.vercel.app/)** ·
[Arquitectura](docs/arquitectura.md) · [Pruebas](docs/testing.md) ·
[Desarrollo local](docs/desarrollo-local.md)

[![CI](https://github.com/KikolasDEV/yellow-airline/actions/workflows/ci.yml/badge.svg)](https://github.com/KikolasDEV/yellow-airline/actions/workflows/ci.yml)

![Portada de Yellow Airline: buscador de vuelos, fotografía de viaje e identidad visual amarilla](docs/images/home.webp)

> La aplicación permite explorar una reserva completa sin cargos reales. No es una aerolínea
> ni emite billetes válidos para viajar.

## Funcionalidades

- **Descubrimiento de vuelos:** filtros por origen, destino y fecha, precios dinámicos
  y recomendaciones basadas en el inventario disponible.
- **Reserva personalizada:** trayectos de solo ida, adultos, niños y bebés, con mapa
  de asientos y desglose de suplementos.
- **Cuenta de usuario:** registro, inicio de sesión y acceso a las reservas propias.
- **Checkout y confirmación:** compra persistida, disponibilidad retenida y estado
  contrastado con Stripe antes de mostrar la confirmación.
- **Gestión de viajes:** consulta de reservas y descarga de un documento PDF con localizador y QR.
- **Interfaz adaptable:** español e inglés, temas claro y oscuro, navegación por teclado
  y respeto a las preferencias de movimiento reducido.

## Decisiones de ingeniería

| Problema | Solución implementada |
| --- | --- |
| Dos usuarios intentan reservar el mismo asiento | Transacciones, bloqueo de la fila del vuelo y unicidad de asiento por vuelo |
| Doble clic o reintento durante el pago | Pedido persistido y clave de idempotencia por compra |
| Webhooks duplicados o respuestas tardías | Validación de firma y confirmación idempotente |
| Un pago queda en un estado ambiguo | Estado de revisión y conciliación; los asientos no se liberan solo por tiempo local |
| El precio cambia durante la compra | Importes inmutables en céntimos, calculados y guardados en el servidor |
| Un usuario intenta consultar una compra ajena | Autorización por propietario y sesión en cookie HttpOnly |

Estas reglas se detallan en la [lógica de negocio](docs/logica-negocio.md) y se comprueban
con pruebas de concurrencia, seguridad y recorrido de usuario.

## Stack

| Capa | Tecnologías |
| --- | --- |
| Interfaz | Next.js 16, React 19, TypeScript, Tailwind CSS 4 |
| API y dominio | Route Handlers, Zod, JWT y bcrypt |
| Persistencia | PostgreSQL y Prisma |
| Pagos y documentos | Stripe Checkout y webhooks, jsPDF, QRCode |
| Idiomas | i18next |
| Calidad y entrega | Vitest, Playwright, GitHub Actions y Vercel |

## Arquitectura

```text
Navegador ──→ Next.js: páginas y API ──→ PostgreSQL
                        │
                        ├──→ Stripe Checkout
                        └──← Webhook firmado de Stripe
```

```text
web/
├── src/app/          Páginas y endpoints HTTP
├── src/components/   Interfaz, sesión, idiomas y temas
├── src/modules/      Autenticación, vuelos, reservas y pagos
├── src/lib/          Precios, asientos y seguridad
├── prisma/           Esquema y migraciones
└── tests/            Integración y E2E
docs/                 Documentación técnica
```

El proyecto evolucionó desde un frontend y un backend separados hacia una aplicación
unificada, conservando compatibilidad con los datos anteriores.
[Ver evolución técnica](docs/historial-proyecto.md).

## Calidad y pruebas

La [suite verificada en CI](https://github.com/KikolasDEV/yellow-airline/actions/runs/48972211095)
incluye **69 pruebas: 21 unitarias, 32 de integración y 16 E2E**, además de lint,
build y auditoría de dependencias de ejecución.

- **Unitarias:** precios, pasajeros, asientos, totales y controles de seguridad.
- **Integración:** PostgreSQL aislado, transacciones, concurrencia e idempotencia,
  con el límite de Stripe simulado.
- **E2E:** filtros, reserva, PDF, idiomas, temas, teclado y layouts de 320 a 1440 px.
  Las API de los recorridos de navegador se aíslan con mocks.

Los tests automatizados no sustituyen una validación de entrega real del webhook.
[Comandos, cobertura y límites de las pruebas](docs/testing.md).

## Desarrollo local

Requisitos: **Node.js 22**, npm, PostgreSQL local y credenciales propias de Stripe en pruebas.

```sh
cd web
npm ci
```

Crea `web/.env.local` a partir de `web/.env.example`, configura los recursos locales y
prepara el esquema según la [guía de desarrollo](docs/desarrollo-local.md).
Después, desde `web/`:

```sh
npm run check:env
npm run dev
```

La aplicación se abre en `http://localhost:3000`. Las instalaciones y los comandos
se ejecutan en `web/`, no en la raíz.

## Documentación

- [Arquitectura y API](docs/arquitectura.md)
- [Reglas de reserva, precios y pagos](docs/logica-negocio.md)
- [Producto y alcance](docs/PRD.md)
- [Desarrollo local](docs/desarrollo-local.md)
- [Pruebas y CI](docs/testing.md)
- [Evolución del proyecto](docs/historial-proyecto.md)
