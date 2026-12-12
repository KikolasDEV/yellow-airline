# Yellow Airline — aplicación

Este directorio contiene la interfaz, la API y la persistencia de Yellow Airline.
La presentación del proyecto y la aplicación publicada están en el
[README principal](../README.md).

## Organización

| Directorio | Responsabilidad |
| --- | --- |
| `src/app/` | Páginas, layout y endpoints HTTP |
| `src/components/` | Interfaz y providers de sesión, idioma y tema |
| `src/modules/` | Autenticación, vuelos, reservas y pagos |
| `src/lib/` | Entorno, precios, asientos, persistencia y seguridad |
| `prisma/` | Esquema, migraciones y datos de desarrollo opcionales |
| `scripts/` | Validación del entorno y herramientas de base de datos |
| `tests/` | Pruebas de integración y navegador |

## Ejecutar

Requiere Node.js 22 y configuración local propia. Todos los comandos siguientes
se ejecutan desde `web/`.

```sh
npm ci
npm run check:env
npm run dev
```

Antes del primer arranque, configura `.env.local` y prepara una base local siguiendo
la [guía de desarrollo](../docs/desarrollo-local.md).

## Validar

```sh
npm run lint
npm run test:unit
npm run build
npm run test:e2e
npm audit --omit=dev
```

La integración usa `npm run test:integration` con `TEST_DATABASE_URL` explícita
hacia una base local aislada terminada en `_test`.

- [Arquitectura](../docs/arquitectura.md)
- [Reglas de negocio](../docs/logica-negocio.md)
- [Configuración local](../docs/desarrollo-local.md)
- [Pruebas y CI](../docs/testing.md)
