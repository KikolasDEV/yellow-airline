# Historia del proyecto

Reconstrucción documental del **2026-12-03**, basada en `git log`, tags, changelogs y el relevo
de las sesiones de preparación. Las fechas siguientes son fechas de Git, no pruebas de publicación.
Los merges y releases pueden tener fechas no estrictamente ordenadas entre ramas.

## Marzo de 2026: del backend vacío al flujo de reserva

| Fecha | Evolución | Referencias |
| --- | --- | --- |
| 24 marzo | Instalación inicial de Node, Express y TypeScript | `84e48e8`, primer commit |
| 25 marzo | Cliente React/Vite, primera interfaz de vuelos, endpoint de prueba, adopción de tsx y conexión frontend/backend | `df045f0`, `58fee1c`, `96b53c9`, `6be9449`, `6965d47` |
| 26 marzo | Tailwind 4, navegación, tarjetas, tipos compartidos y separación de rutas/controladores | `93743c0`, `39dfb75`, `98b180b`, `ec09dd0`, `2462a91` |
| 27–28 marzo | Registro VIP, PostgreSQL/Prisma, seed de vuelos y autenticación con JWT y bcrypt | `4f26f3d`, `237a14c`, `771feb7`, `44026c3`, `28b36f9` |
| 29–31 marzo | Pulido visual, buscador, skeletons/toasts, traducciones y reservas con desglose de pasajeros | `2bb3ce1`, `5b0ea97`, `e8bd622`, `bf57bef`, `9c18410` |

Se estableció una arquitectura separada: SPA en `client/`, API Express en `server/` y
PostgreSQL como persistencia. Las tres primeras migraciones reflejan usuarios/vuelos,
reservas y evolución de pasajeros.

## Abril: producto completo, automatización y despliegue separado

- `2a2e903` (1 abril): primeras instrucciones para agentes.
- `d7625e5`, `6495a29`, `0e79542` (2 abril): PRD, trabajo de pruebas y documentación,
  componentes y mejoras de experiencia.
- `79d5ff1`, `2972b1d`, `09b02dd`, `e3768fb`, `6153156`, `225e1f7`: validaciones de
  pasajeros, identificadores, inexistencia de vuelos y prevención de importes inválidos.
- `32d31f5` (2 abril): precios dinámicos, Stripe Checkout/webhook y boarding pass PDF/QR;
  cuarta migración de pagos/precios.
- `9d5d87e` y siguientes correcciones: revisión de seguridad y automatización de releases;
  las notas asistidas pasaron de OpenAI a Gemini, con ajustes de modelos y parsing.
- `f6f499d`, `afb93ce`, `3f1728e` (3 abril): responsive, idiomas, búsqueda/reserva,
  documentación y compatibilidad de los E2E.
- `e6caff5`, `ca08bb5`, `bf3d396`, `5320379` (3 abril): adaptación al despliegue
  React/Vercel + Express/Railway, ejecución de herramientas y guía operativa.

Las URLs históricas son `yellow-airline.vercel.app` y
`yellow-airline-production.up.railway.app`. Su disponibilidad no se ha consultado para
esta actualización; los commits documentan preparación/configuración, no la salud remota actual.

### Releases legacy

Release Please produjo releases por componente, descritos en
[client/CHANGELOG.md](archive/client-CHANGELOG.md) y
[server/CHANGELOG.md](archive/server-CHANGELOG.md).
Los tags `client-1.5.0` y `client-1.6.0` existen, pero sus cambios se revirtieron en
`69758ac` y `5d90609`; después se generó `client-1.4.1` (`7948a5d`).
Por ello la versión actual del cliente es **1.4.1**, no el tag numéricamente mayor.
El servidor permanece en **1.3.0**. No borrar tags ni reescribir estos changelogs.

## 9–10 abril: inicio de la unificación en Next.js

| Commit | Aportación |
| --- | --- |
| `b37c47d` | Retirada de artefactos TestSprite; no invalida las suites actuales |
| `bbb9927` | Creación de `web/`, aplicación Next.js independiente |
| `3f30990` | Shell y rutas iniciales |
| `6676f5b` | Lecturas de vuelos y reservas |
| `42873be` | Migración inicial del checkout Stripe |
| `7968419`, `bf985d5`, `a01924d`, `64892db` | Preparación de entorno y guías de staging |
| `b6f3182` | Refactor del 10 abril |

La unificación empezó aquí, no en noviembre. La existencia de `web/` no significó que el
sistema publicado dejara automáticamente de usar los servicios antiguos.

## 19 noviembre: consolidación segura de la migración

Siete commits separaron responsabilidades:

| Commit | Trabajo |
| --- | --- |
| `01142a1` | Dependencias, Node 22 e instalaciones reproducibles con npm |
| `72019a2` | Protección de escrituras legacy, administración y aislamiento del webhook Next |
| `df01f2a` | Checkout transaccional, asientos, retenciones, migración aditiva y herramientas de verificación/conciliación |
| `f0b5e94` | Interfaz de reserva y estados de pago verificados, idiomas y PDF |
| `8084240` | Unitarios, integración concurrente PostgreSQL, E2E de producción y CI |
| `a5f0b6e` | Release Please independiente para `web/` |
| `d306b12` | Runbook de cambio, traslado de datos y recuperación |

La quinta migración, `20261117150000_safe_checkout`, incorpora estructuras aditivas para
compras, asientos y rate limit, conservando el contrato histórico de Booking.
La fecha del directorio de migración no es la fecha en que se aplicó remotamente.

## Diciembre: preparación externa, todavía sin corte

Según el registro de la sesión del **2026-12-02**:

- Se preparó el proyecto Vercel nuevo, raíz `web`, Node 22 y configuración local protegida.
- El usuario creó Prisma Postgres `yellow-airline-staging`, en París; no Neon.
- Se verificaron conexiones y se aplicaron las cinco migraciones con autorización expresa.
- La verificación dejó staging con 0 usuarios, 0 vuelos y 0 reservas.
- Se prepararon credenciales y destino webhook sandbox, pero no se completó el checkout remoto.
- La última consulta del proyecto no tenía deployment Production y health devolvía 404.

Estas operaciones no se deducen de Git ni se han repetido en esta actualización.
La validación técnica previa registrada suma 49 tests y un ensayo local con datos ficticios:
ver [estado actual](estado-actual.md).

## 3 diciembre: decisiones y pausa para documentar

Se acordó usar únicamente `https://yellow-airline-next.vercel.app/`, conservar los datos antiguos
y publicar una demo con Stripe sandbox. Se propuso separar `APP_ENV` de `STRIPE_MODE`,
crear una base definitiva y retirar después la infraestructura legacy.

Antes de ejecutar esos cambios se pausó el despliegue para preparar este relevo documental.
**No están implementadas** la separación Stripe, la migración de datos reales ni la limpieza.
El contenido previsto para `LIMPIEZA-README.md` se integra en
[proximos-pasos.md](../proximos-pasos.md), sin crear un segundo plan.

## Cómo ampliar o comprobar la historia

### Limpieza del 12 diciembre

Se publicaron cinco commits de consolidación hasta `273271f`, con CI y Release Please verdes.
Se archivaron los changelogs sin cambios (`010dce9`), se retiraron las aplicaciones y automatismos
legacy (`a55d2f5`) y se añadió vigilancia de health (`9ca74de`). Los despliegues Git legacy quedaron
desconectados, sin borrar recursos. Un backup portable actual de la base definitiva se restauró
completo antes de entregar el borrado manual de Railway al usuario.

### Corte del 9–10 diciembre (sin nuevo commit/push)

Con aprobación expresa se respaldó y restauró el origen real de Railway, se conciliaron sus
pagos test y se pausaron sus escritores. Se creó `yellow-airline-demo` Free/París, se conservaron
los datos y se aplicaron las dos migraciones pendientes. Se publicó Next desde el árbol local
en la URL nueva; aceptación real de compra sandbox, webhook/reenvío/expiración 200, PDF y
conciliación autenticada. Ocho vuelos futuros añadidos con aprobación sin tocar históricos.
Datos/evidencias en `estado-actual.md`. No se retiró legacy; comienza observación.

Después de ese relevo, el mismo 3 de diciembre el usuario autorizó continuar: se implementaron
localmente la separación Stripe, sexta migración aditiva, aviso de demo y CI PR+push.
Se validó web con 21 unitarios, 32 integración y 9 E2E, lint/build y auditoría runtime limpia.
No hay commit/push, migración remota, traslado real de datos ni retirada. El health público nuevo
seguía en 404. Detalle y bloqueos en `estado-actual.md`.

Desde la raíz: `git log --reverse --date=short --format="%h %ad %s"`,
`git show <sha>` y `git tag --list --sort=creatordate`.
Conservar los registros históricos; añadir nuevos hitos con evidencia y fecha en vez de
reinterpretar decisiones pendientes como operaciones completadas.
