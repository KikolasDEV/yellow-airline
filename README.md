# Yellow Airline

Aplicación full stack de **portfolio** para buscar vuelos, elegir pasajeros/asientos,
simular una compra con Stripe y consultar reservas con PDF/QR.
No es una aerolínea ni emite billetes reales.

> **Estado al 2026-12-10:** demo publicada en la URL nueva, health 200, datos históricos
> respaldados/restaurados y compra sandbox real verificada con webhook/reenvío y PDF.
> Legacy permanece conservado y con escrituras/webhook pausados. Falta aceptación manual
> del login histórico y observación antes de autorizar su retirada.

## Destino y transición

- **Demo pública:** https://yellow-airline-next.vercel.app/ — Next.js en Vercel,
  Prisma Postgres definitivo `yellow-airline-demo` (Free/París) y Stripe sandbox.
- **Pagos:** demo sin cobros reales. La separación `APP_ENV=production` /
  `STRIPE_MODE=test` está desplegada, con aviso explícito de demo y seis migraciones aplicadas.
- **Datos antiguos:** 1 usuario, 8 vuelos y 1 reserva pagada conservados, con respaldo cifrado,
  restauración y huellas verificadas. Se añadieron 8 vuelos futuros y fixtures de aceptación.
- **Legacy:** React/Vite en Vercel y Express/Postgres en Railway se conservan para recuperación;
  la API antigua no admite nuevas escrituras ni confirmaciones.

Referencias legacy, no son la demo actual:
https://yellow-airline.vercel.app y https://yellow-airline-production.up.railway.app.
No son el destino final recomendado.

## Qué incluye el código

- Búsqueda por ruta/fecha, calendario e inventario con precios dinámicos.
- Registro/login y experiencia VIP; en Next.js, sesión con cookie HttpOnly.
- Viajes de solo ida, pasajeros y mapa de asientos según capacidad.
- Checkout persistido e idempotente, retenciones, bloqueo transaccional y webhook firmado.
- Estado de compra verificado y reservas propias; PDF con QR.
- Español/inglés, tema claro/oscuro y UI responsive.
- Pruebas unitarias, integración PostgreSQL, E2E, CI y releases por componente.

La aceptación remota comprobó registro/login nuevos, compra test de 102,60 €, asiento 3A,
webhook original/reenvío 200 sin duplicados, cancelación/expiración y PDF con aviso/QR.
Los PDF y la experiencia de pago son de demostración. La prueba manual de cuenta antigua
sigue pendiente; no se han usado ni solicitado sus credenciales.

## Estructura y stack

| Aplicación | Stack principal | Función |
| --- | --- | --- |
| [`web/`](web/README.md) | Next.js 16.4.6, React 19.2.4, TypeScript, Tailwind 4, Prisma 6.19.3 | Aplicación unificada y desarrollo principal |
| [`client/`](client/README.md) | React 19, Vite 8, TypeScript | Frontend legacy, versión 1.4.1 |
| [`server/`](server/README.md) | Express 5, TypeScript, Prisma 6.19.3 | API legacy, versión 1.3.0 |
| [`docs/`](docs/README.md) | Documentación funcional, histórica y operativa | Contexto y procedimientos |

Las tres aplicaciones son independientes: no hay workspace npm ni instalación raíz.
`web/` tiene versión **0.1.0**, usa Node **22.x** y no necesita ejecutar `client/` ni `server/`.
Stripe, bcrypt/JWT, i18next, jsPDF/QR, Vitest y Playwright completan la solución.

## Arranque local de la aplicación principal

1. Usar Node.js 22.
2. Entrar en `web/` e instalar con su lockfile:

   ```powershell
   cd web
   npm ci
   ```

3. Crear privadamente `.env.local` a partir de `.env.example`, con PostgreSQL **local aislado**,
   Stripe test y secretos propios. Configurar `APP_ENV=development`, `STRIPE_MODE=test`, `APP_URL` y conexiones
   pooled/directa a la misma base; nunca copiar credenciales productivas.
4. Validar y preparar **solo esa base local**, tras confirmar el destino:

   ```powershell
   npm run check:env
   $env:MIGRATION_APPROVED = 'true'
   npm run db:migrate:deploy
   npm run db:verify
   npm run dev
   ```

La aplicación local usa normalmente `http://localhost:3000`.
Los flags de escrituras, pagos y confirmaciones empiezan en `false`; activarlos deliberadamente
solo con el entorno test preparado. Sin vuelos, crear catálogo demo únicamente mediante el
procedimiento no productivo protegido del [runbook](docs/migration-to-vercel.md).
No hay migraciones ni seeds en el build.

**No ejecutar esta receta contra una base remota.** Staging y producción requieren destino
y operación aprobados, respaldo cuando corresponda y el runbook completo.

## Calidad

Dentro de `web/`:

```powershell
npm run lint
npm run test:unit
npm run build
npm run test:e2e
npm audit --omit=dev
```

Integración: `npm run test:integration`, con `TEST_DATABASE_URL` explícita hacia PostgreSQL
loopback y nombre de base terminado en `_test`.
Ver [testing](docs/testing.md) para instalación del navegador, comandos y límites.

Validación local de `web/` repetida el 2026-12-09/10: **21 unitarios, 32 de integración y 9 E2E**,
lint/build y auditoría runtime sin vulnerabilidades. No se repitieron las suites legacy.
Los E2E siguen usando mocks; la evidencia remota real está separada en `docs/estado-actual.md`.
CI declara PR y push a `main`; su ejecución remota sigue sin verificarse.

## Evolución y desarrollo asistido

El proyecto empezó en marzo de 2026 con Express/React, añadió PostgreSQL, autenticación,
reservas, Stripe y despliegue separado en abril, comenzó Next.js también en abril y reforzó
la migración y seguridad en noviembre. En diciembre se prepararon recursos y migraciones
de staging, sin completar todavía el cambio.

Se ha desarrollado con asistencia de IA y revisión humana para implementación, documentación,
pruebas y automatización. Las decisiones y los resultados deben justificarse con código,
tests y evidencia de proveedores, no solo con respuestas de un asistente.

## Documentación y continuación

Para una nueva sesión: **[AGENTS.md](AGENTS.md) → este README →
[estado actual](docs/estado-actual.md) → [proximos-pasos.md](proximos-pasos.md)**.

- [Índice documental](docs/README.md)
- [Historia desde el primer commit](docs/historial-proyecto.md)
- [Arquitectura](docs/arquitectura.md), [producto](docs/PRD.md) y [reglas](docs/logica-negocio.md)
- [Runbook de migración, operación y rollback](docs/migration-to-vercel.md)
- [Staging](docs/vercel-staging-web.md) y [checklist](docs/vercel-staging-checklist.md)
- [Versiones y releases](docs/versionado.md)
- [Despliegue legacy: referencia histórica](docs/deploy-guide.md)

El despliegue se hizo desde cambios locales, sin commit ni push. La futura limpieza
Railway/Vercel legacy está integrada en `proximos-pasos.md`.
No retirar recursos ni borrar las aplicaciones antiguas antes de conservar los datos,
conciliar pagos y verificar el corte.
