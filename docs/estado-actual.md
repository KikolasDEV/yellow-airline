# Estado actual y relevo

**Actualizado: 2026-12-12. Snapshot histórico inicial: `d306b12`.**

## Rediseño visual del 2026-12-12 — publicado y verificado

- Publicación autorizada por el usuario: `c963688` (interfaz y recursos) y `9b3fecf`
  (pruebas), subidos a `main`. No se incluyeron cambios de servicios, migraciones,
  dependencias o configuración de pagos/proveedores.
- CI remota **success**, run `48971875382`, SHA completo
  `9b3fecfddabd68fcdf98e8f0075e7dcffaabb547`: lint/build, **21 unitarios, 32 de integración
  y 16 E2E**, auditoría runtime sin vulnerabilidades. Release Please **success**,
  run `48971875477`; no se mezclaron PRs de release.
- Vercel Production **Ready**, deployment `dpl_98pcQsDGDTvJrUaeZsfTY2fETdEj`,
  publicado por la integración Git en https://yellow-airline-next.vercel.app/.
  Deployment productivo anterior: `dpl_Gn3TC9LefxKbKV9xQfPjwcGTxLAX`; no se hizo rollback.
- Smoke remoto real sin mocks en navegador aislado, `2026-12-12T12:04:44.673Z`:
  portada nueva, cuatro destinos y ocho vuelos, mapa de 180 asientos por GET,
  ES/EN, tema oscuro persistido, login/registro y aclaración contextual de pago.
  Health HTTP 200 con writes/payments/settlements true; cero errores JS o recursos
  estáticos fallidos y sin desbordamiento en 1440/390 px.
- La comprobación remota bloqueaba cualquier método distinto de GET/HEAD/OPTIONS;
  no se intentó ninguna escritura, registro, login ni compra. No acredita otra entrega
  Stripe ni sustituye la aceptación sandbox histórica. La configuración de pagos se conserva.
- La evidencia anterior corresponde al commit de código/pruebas `9b3fecf`; el commit
  documental posterior solo consolida estos resultados.

- Nueva dirección visual inspirada en la composición comercial de Vueling, con identidad
  Yellow Airline propia: fotografía de portada, buscador blanco, titulares condensados,
  destinos fotográficos, filas de vuelos, bloque Yellow Gold y navegación/footer nuevos.
- Diseño extendido a acceso, registro, selección de pasajeros/asientos, reservas y estados
  de compra. Fotografías WebP locales y variante móvil; fuentes Barlow Condensed y Source Sans 3.
  Procedencia de imágenes en `web/public/images/README.md`; no se usan recursos de Vueling.
- Presentación inicial clara; las preferencias guardadas, incluido el tema oscuro, se respetan.
  Español/inglés, enlace para saltar al contenido, foco visible, menú móvil y movimiento reducido.
- Retirado el banner global y el lenguaje «portfolio», «DEMO» y «modo de prueba» de los textos
  visibles propios. Se mantiene una aclaración discreta sobre ausencia de cargos/documentos
  válidos para viajar antes del pago y en el PDF, sin esas etiquetas.
- Sin cambios en APIs, servicios, precios, autenticación, persistencia, configuración Stripe
  o migraciones. Los filtros siguen siendo inmediatos, los trayectos de solo ida y los pasajeros
  se seleccionan al reservar; no se han añadido funciones ni ofertas ficticias.
- Validación local final: lint/build correctos, **21 unitarios y 16 E2E** superados,
  `npm audit --omit=dev` sin vulnerabilidades y `git diff --check` sin errores.
  E2E incluye filtros, fechas, selección de asientos, pago mockeado, PDF, idiomas,
  tema persistido, teclado, errores y layouts de 320/390/768/1440 px.
- Capturas locales de escritorio/móvil, tema oscuro, acceso y reservas revisadas con inventario
  sintético interceptado en el navegador; sin errores JS ni desbordamiento horizontal en
  las portadas de escritorio/móvil comprobadas. No es aceptación remota ni entrega Stripe real.
- No se repitió integración PostgreSQL **local**: este cambio es de presentación, sin modificar
  servicios de base de datos/pagos. Sí pasó después en el PostgreSQL aislado de CI.
  La publicación no modificó datos, secretos ni ajustes de los proveedores.

## Limpieza del 2026-12-12 — estado más reciente

- Primer push realizado en cinco commits: `c012795`, `eaf6c67`, `8fc57ae`, `baf74e0`,
  `273271f`. CI remota **success**, run `48433430142`; Release Please **success**,
  run `48433429889`. Las ejecuciones de PRs de release bot que piden aprobación no son fallos
  de ese push y no se autorizaron/mezclaron automáticamente.
- Historial legacy conservado en Git hasta `273271f`. Changelogs movidos sin cambios de contenido
  a `docs/archive/` en `010dce9`. `a55d2f5` retira client/server (incluido dist generado), jobs y
  configs/manifests exclusivos. Todas las migraciones web se conservan sin cambios.
- Archivos locales ignorados legacy trasladados, sin abrirlos ni imprimirlos, a
  `C:\Users\User\.opencode\backups\yellow-airline\legacy-local-files-20261212`.
  No se eliminaron ni subieron secretos, backups o claves.
- API Railway desconectada de su fuente Git y Vercel legacy `yellow-airline`
  (`prj_JG1161rnSa5Z6KNSFt3S16ajZoZ3`) desconectado de Git. Los servicios no se eliminaron.
  Nuevo proyecto Vercel y proyecto Railway ajeno `gymflow` no se tocaron en esta retirada.
- Webhook Stripe legacy `we_1THwCJ61UZEnQ9hI4jmVqkU4` deshabilitado, no eliminado,
  solo tras comprobar la cuenta test antigua, URL exacta, escritores pausados y cero sesiones
  abiertas. El webhook sandbox nuevo sigue independiente. No se revocaron claves compartidas.
- PRs de release legacy #43/client y #44/server cerradas sin borrar sus ramas; #45/web se conserva.
  Se eliminó únicamente GEMINI_API_KEY del repositorio GitHub tras comprobar que no quedan
  consumidores en workflows. No se leyó su valor ni se revocó una clave global del proveedor.
- Backup **actual** de `yellow-airline-demo`, incluidas compras posteriores al corte:
  `C:\Users\User\.opencode\backups\yellow-airline\definitive-2026-12-12T10-44-27-516Z.aesgcm`.
  AES-256-GCM, clave separada en `.opencode\recovery-keys\yellow-airline` con el mismo prefijo
  y extensión `.key`. No depende de DPAPI/perfil Windows; recuperador privado junto al backup.
- Restauración portable en PostgreSQL local vacío verificada: todas las tablas y secuencias,
  2 usuarios, 16 vuelos, 2 reservas, 2 pedidos, 1 asiento persistido y 6 migraciones; fingerprints
  coincidentes. Se excluyó únicamente la extensión de infraestructura `prisma_postgres`,
  no disponible en PostgreSQL estándar; no se excluyeron tablas ni datos de aplicación.
  El primer dump que incluía esa extensión no pasó recuperación local y no es el recomendado.
  La instancia privada de recuperación quedó detenida.
- El backup y la clave deben copiarse a almacenamiento seguro externo antes de desechar
  copias antiguas o el equipo. No se afirma que esa copia externa ya exista.
- Cron remoto observado el `2026-12-12T04:54:32.111Z`: GET `/api/cron/reconcile` HTTP 200,
  request `hl5kw-1797051272111-b6194c15dc94`; horario compatible con su programación diaria.
  Sin contratar Observability Plus: solo se consultó la ventana de logs reciente disponible.
- `9ca74de` añade monitor diario/manual de health en GitHub Actions y exclusión de claves/backups
  portables. Los fallos quedan en Actions; entrega de emails depende de preferencias, no verificada.
- Validación tras retirada: lint/build, 21 unitarios, 9 E2E y auditoría runtime sin avisos.
  La instancia temporal de integración antigua tenía un archivo de datos faltante (58P01);
  no se reparó ni se reutilizó. Instancia NUEVA aislada en loopback:55443, base `_test`,
  seis migraciones y **32 tests de integración superados**, luego detenida. Producción no afectada.
- El segundo push y su CI/smoke se contrastan con los runs de Actions del HEAD de limpieza,
  no con ejecuciones antiguas. Los recursos Railway exactos están en `proximos-pasos.md`.
  Login histórico manual no acreditado:
  se confirmó la descarga de la compra NUEVA; sus datos anteriores siguen verificados por huellas.

## Consolidación y limpieza autorizadas el 2026-12-10

El usuario confirmó la descarga de la compra de aceptación y autorizó varios commits y un primer
push de todo el trabajo realizado; después, retirada del código/configuración legacy y un
segundo push validado. No autoriza eliminar Railway automáticamente: lo hará el usuario cuando
se entregue el inventario exacto y los criterios de recuperación. Se preservarán las migraciones
web, la historia Git, tags/changelogs y la configuración privada fuera del repositorio.
La descarga de la compra nueva no acredita un login manual de la cuenta histórica.

## Corte autorizado del 2026-12-09/10 — estado más reciente

- El usuario confirmó que la API usa el Postgres del mismo proyecto Railway y Stripe test.
  Autorizó un corte único, backup cifrado fuera de Git, base definitiva `yellow-airline-demo`,
  publicación del proyecto nuevo, sin push, contratación de planes ni retirada de recursos.
- Origen real leído por túnel SSH privado, sin crear endpoint PostgreSQL público:
  PostgreSQL 18.6, 1 usuario, 8 vuelos, 1 Booking PAID, total histórico 9500 céntimos,
  cuatro migraciones. Sin vuelos futuros ni emails duplicados; secuencias coherentes.
- Stripe legacy es `acct_1THrlL61UZEnQ9hI`, distinto del sandbox nuevo. Una sesión pagada
  reconciliada con la reserva y su importe/moneda; ninguna sesión abierta.
- Backup inicial cifrado con Windows DPAPI CurrentUser y ACL solo del usuario, restaurado
  en PostgreSQL 18 privado local. Coinciden conteos, huellas históricas, importes y secuencias.
  Recuperación DPAPI requiere conservar este perfil Windows; no es una copia portable independiente.
  La instancia local de recuperación quedó detenida.
- Se generó y registró la clave SSH local `~/.ssh/id_ed25519`, nombre Railway
  `yellow-airline-approved-cutover-20261209`, sin sobrescribir claves previas ni mostrar valores.
- API legacy pausada con LEGACY_WRITES_ENABLED=false y LEGACY_WEBHOOK_ENABLED=false,
  desplegada desde el SHA original d306b12. POST de registro devuelve 503.
  Snapshot final después de conciliar y pausar escritores:
  `C:\Users\User\.opencode\backups\yellow-airline\legacy-2026-12-09T23-06-10-666Z.dump.dpapi`.
  Manifiestos y verificaciones quedan junto al archivo, fuera de Git.
- Base definitiva creada en Prisma Postgres, París/cdg1, plan Free, recurso
  `store_CQBi8NLCIipo70am`. Se restauró exclusivamente sobre base vacía, verificando el historial,
  y se aplicaron las migraciones 5 y 6: seis correctas, datos históricos intactos.
  Recurso conectado solo a Production del proyecto nuevo con prefijo DEMO; staging no se restauró.
- Variables Production configuradas por stdin: conexiones definitivas, APP_ENV=production,
  STRIPE_MODE=test y origen canónico. JWT/cron nuevos, secretos y recuperación cifrada fuera de Git.
  No se imprimieron valores ni se modificaron los archivos .env locales.
- Primer deployment Production READY `dpl_9e8gdjzMqtHW64zfNWYsnQHxS6RX`, publicado desde el árbol
  local, no desde un nuevo commit/push. URL pública nueva ya responde health 200, flags inicialmente
  false. `.vercelignore` impide subir secretos, backups, código legacy y dependencias locales.
- El usuario autorizó explícitamente ocho vuelos demo futuros: insertados administrativamente,
  sin seed y sin modificar los ocho históricos. Manifiesto privado de los IDs nuevos conservado.
- Validación local repetida: 21 unitarios, 32 integración con fixtures aislados, 9 E2E,
  lint/build satisfactorios. Auditoría runtime actual sin avisos tras actualizar DOMPurify
  transitivo dentro de 3.x; no se aplicó upgrade mayor de Prisma.
- Deployment actual READY `dpl_4dCsatTCZBGzzSadWcerRhV9og9K`, URL canónica pública, health 200
  con escrituras/compras/settlements true. Primero se probó settlements y conciliación
  autenticada; después se habilitaron registro y compras. Cron invocado manualmente por su
  endpoint remoto con autorización correcta: checked=0, morePossible=false.
- Aceptación real sin mocks en Chrome aislado: registro 201 y login 200 de usuario ficticio
  de validación; cookie/sesión válidas. Flujo UI Madrid–Roma, 1 adulto, asiento 3A,
  checkout `cs_test_a0BoB26zADAQQeN1hHQVk9JIbRhOwj2R4hTiyTcwLk0YcEqebtvg47ElYG`,
  order `4ba4691d-f5d6-4396-98f4-ac7245bbc788`, 10260 céntimos EUR, livemode=false,
  metadata app/production/test. Pago con tarjeta test oficial, éxito verificado y Booking 2 PAID.
- Evento `evt_1UkuFKQ5CBuWFf2BAUQMKflt`: webhook original y reenvío firmado recibidos con
  POST 200 en Vercel; Stripe pending_webhooks=0. Una sola reserva después del reenvío.
  Referencia demo `YA-14D327F4F21A4676C4D5`; consulta propia devuelve total 10260 y asiento 3A.
- PDF remoto generado y descargado: 56586 bytes, cabecera PDF, aviso DEMO, importe/referencia
  correctos e imagen QR embebida. No se afirma una validación de embarque ni billete real.
- Doble creación concurrente en vuelo 10 reusó una sola sesión/order; retuvo 3A. Cancelación
  real devolvió expired y liberó el asiento tras confirmación Stripe. Webhook de expiración 200.
- Verificación final SQL: 2 usuarios, 16 vuelos (8 futuros), 2 reservas PAID (1 histórica,
  1 aceptación), 1 pedido PAID y 1 EXPIRED; cero retenciones activas/REVIEW/modos incompatibles.
  Las tres huellas históricas coinciden con el origen aun después de añadir los fixtures.
  Evidencia privada en `definitive-acceptance-20261210.json`, junto a backups/manifiestos.
- Contexto de navegador sin sesión: inspección de la compra retorna 401 y no anuncia éxito.
  La página de reservas solo hizo solicitudes al origen Next; ninguna a Railway/Vercel antiguo.
- **Pendiente:** login manual con cuenta histórica (hash conservado, credenciales no solicitadas),
  observación, ejecución cron programada y alertas, retención/recuperación portable del backup,
  aceptación explícita y autorización separada para retirar legacy. La CI remota sigue sin
  ejecutarse/verificarse: no hubo push. No restaurar el snapshot anterior sobre compras nuevas.
- Legacy y backups se conservan; no se ha eliminado ningún servicio, webhook o proyecto.
- Túnel SSH de migración cerrado al finalizar. Las instancias PostgreSQL locales de prueba y
  recuperación quedaron detenidas; no se tocó el servicio PostgreSQL habitual del equipo.

## Continuación técnica local del 2026-12-03

Este bloque actualiza el estado; las secciones 1–7 inferiores conservan el snapshot
**anterior a la reanudación**, no describen el código local actual.

- El usuario autorizó continuar. HEAD sigue en `d306b12`; se preservaron las 13 modificaciones
  y seis archivos documentales nuevos previos. Cambios de código locales, sin commit ni push.
- Implementado `STRIPE_MODE` explícito, validación de claves/livemode, modo y metadata por
  pedido, cancelación y conciliación protegidas. Producción puede usar sandbox.
- Sexta migración aditiva `20261203180000_stripe_mode`: columna nullable con constraint.
  NULL conserva producción=live/resto=test y metadata original; no hay backfill del historial.
- Aviso de demo ES/EN global, antes de Stripe y dentro del PDF, según modo test validado en
  servidor. CI configurada para PR y push a main; no se verificó ejecución remota.
- Dependencias web: i18next 26.7.2 y cross-spawn 7.1.2; auditoría runtime limpia.
  La auditoría completa conserva cuatro avisos altos en herramientas Prisma 6
  (`prisma`, `@prisma/config`, `deepmerge-ts`, `effect`); sin upgrade mayor ni overrides.
- Pruebas web actuales: 21 unitarios, 32 integración PostgreSQL real local con Stripe
  mockeado, 9 E2E. Lint/build satisfactorios. Suites legacy no repetidas.
- PostgreSQL 18 temporal y aislado en loopback: base `yellow_airline_stripe_mode_test`,
  puerto 55439, datos ficticios. Se probaron las seis migraciones, ninguna remota.
  La instancia se detuvo al terminar. E2E fuerza recursos ficticios y VERCEL=0 para no
  heredar conexiones/configuración remotas. `check:env` y build también probados con
  APP_ENV=production + STRIPE_MODE=test y configuración enteramente ficticia.
- HTTP público comprobado: nueva URL `/api/health` 404; URLs raíz legacy Vercel/Railway 200.
  Un 200 en la raíz legacy no demuestra salud de API, base o pagos.
- Tras autorizar el usuario el uso de CLI, se ejecutaron Vercel 68.5.0 y Railway 5.77.1
  mediante caché npm, sin añadir dependencias al repositorio. Stripe CLI instalada: 1.40.0.
- Vercel CLI reconoce `kikolasdev`. Lectura privada del proyecto del equipo
  `kikolasdevs-projects`: `yellow-airline-next`, ID `prj_3Y50uT31cTxvJUyTSZrz1laJQHJL`,
  root `web`, framework Next.js, Node 22.x, Git `KikolasDEV/yellow-airline`, rama productiva
  `main`. Sin deployments encontrados. Install Command sigue automático, no npm ci explícito.
- `vercel env ls` comprobó únicamente nombres, tipos y scopes: 19 variables Secret en Production,
  incluidas conexiones, APP_ENV/APP_URL, flags y secretos JWT/cron/Stripe. STRIPE_MODE ausente.
  No se leyeron valores ni se comprobó su validez/paridad. Hay variables OTHER_STRIPE_* y
  STORAGE_* cuya pertenencia debe revisarse antes de cualquier retirada; no se eliminaron.
- El usuario completó las autorizaciones CLI de Railway y Stripe en Mozilla.
- Railway: proyecto `yellow-airline`, ID `4e62f89d-cde9-479b-877c-f22bc5595cd4`,
  entorno `production`, ID `1338292d-62ea-4a25-93d7-9ccf44595fe8`.
  Servicio API `yellow-airline`, ID `c713b22d-157f-4e28-9d8a-b855c1e704e6`, Online,
  repositorio `KikolasDEV/yellow-airline`, URL legacy conocida, región EU West.
  Servicio `Postgres`, ID `a8edbf83-0fd8-42c8-8b17-faa463ae1ccc`, Online,
  imagen `ghcr.io/railwayapp-templates/postgres-ssl:18`, región US West, volumen
  `postgres-volume` en `/var/lib/postgresql/data`, 115 MB/500 MB utilizados.
  El tamaño del volumen no es tamaño de datos lógicos ni evidencia de backup.
  Existe otro proyecto ajeno (`gymflow`): fuera de alcance, no inspeccionado.
- La base Railway identificada es todavía **candidata**: no se leyó DATABASE_URL ni variables
  Railway porque sus comandos de listado imprimen valores reales. Falta que el usuario confirme
  privadamente en el panel que la API usa ese Postgres, y el origen/modo Stripe legacy.
- Vercel Marketplace: `yellow-airline-staging` disponible, Prisma Postgres Owned/Free,
  recurso `store_phD1gx237murXczc`, conectado solo a `yellow-airline-next` en Production.
  `yellow-airline-stripe-sandbox` disponible, Linked, recurso `ir_tRIwKCOLgeSqMgoQ`,
  conectado al mismo proyecto/scope. No se creó base definitiva ni se consultaron datos SQL.
- Stripe CLI: cuenta sandbox verificada `acct_1UdX6BQ5CBuWFf2B`.
  Endpoint `we_1Ui133Q5CBuWFf2B8tEPXYFy`, habilitado y livemode=false, URL
  `https://yellow-airline-next.vercel.app/api/payments/webhook`; suscrito a completed,
  expired y async_payment_succeeded. No hay más endpoints en esa lista.
  Esto no verifica entrega, signing secret remoto, sesiones pendientes ni checkout real.
  La cuenta sandbox nueva no demuestra qué cuenta/modo utilizaba el legacy.
- Siguen pendientes P0 privado, backup real, base definitiva, migración remota, candidato,
  aceptación sandbox real, corte, observación y retirada. No se cambió ningún proveedor.

## Snapshot documental previo a la reanudación

Este documento separa inspección del repositorio, resultados de sesiones anteriores y operaciones
externas comunicadas durante la preparación. En esta actualización **solo se ha trabajado en
documentación**: no se han vuelto a consultar proveedores ni a ejecutar pruebas de aplicación.

## 1. Repositorio inspeccionado en esta actualización

- Rama `main`, siguiendo `origin/main`, inicialmente sin cambios locales.
- HEAD `d306b12` (`docs: document Vercel migration cutover and rollback procedures`).
- Tres aplicaciones independientes, sin workspace npm raíz.
- Versiones declaradas: `web` **0.1.0**, `client` **1.4.1**, `server` **1.3.0**.
- `web`: Next.js **16.4.6**, React **19.2.4**, Prisma **6.19.3**; Node.js **22.x**.
- Cinco directorios de migración en `web/prisma/migrations/`.
- CI de calidad solo en PR hacia `main`; no en push directo. Releases sí tienen trigger de
  push a `main` y ejecución manual. No se ha modificado ese comportamiento.

En la sesión anterior se subieron 16 commits a `origin/main`: nueve previos y los siete commits
de consolidación de noviembre, hasta `d306b12`. Esto no demuestra ejecución satisfactoria de CI
ni publicación remota. Esta actualización documental no incluye commit ni push.

## 2. Implementado en web/

- Interfaz integrada con rutas de búsqueda, autenticación, VIP, reservas, éxito y cancelación.
- Sesión JWT en cookie HttpOnly, validación de entradas, origen canónico y límites de peticiones.
- Lectura de vuelos y disponibilidad; pasajeros y selección de asientos persistidos.
- Compra persistida antes de Stripe, precios inmutables en céntimos, idempotencia por pedido,
  bloqueo de fila del vuelo y retenciones de capacidad.
- Webhook firmado, verificación de compra y propiedad, expiración confirmada y estado REVIEW.
- Historial de reservas y PDF/QR; idiomas español/inglés y tema claro/oscuro.
- Scripts de comprobación de entorno, migración aprobada, verificación y conciliación.
- Cron de conciliación definido en `web/vercel.json`; su ejecución remota **no está demostrada**.

La implementación no requiere ejecutar Express ni hacer proxy a Railway.
Ver [arquitectura](arquitectura.md) y [reglas](logica-negocio.md).

## 3. Validaciones previas, no repetidas aquí

Registro de la sesión técnica previa a este relevo; no hay una fecha de ejecución individual
conservada para cada suite ni deben confundirse con resultados nuevos:

| Aplicación | Unitarios | Integración PostgreSQL | E2E |
| --- | ---: | ---: | ---: |
| web | 8 | 17 | 8 |
| client | 4 | — | 4 |
| server | 8 | — | — |
| **Total** | **20** | **17** | **12** |

Total registrado: **49 tests superados**. También se registraron lint/build de las tres
aplicaciones y auditorías runtime satisfactorias. Repetir al cambiar código o preparar el lanzamiento.
Los E2E usan mocks de API; la integración mockea Stripe. No prueban una compra remota.

Un ensayo local de dump/restore **con datos ficticios** preservó huellas y secuencias.
No fue una copia ni un respaldo de la base real antigua.
Detalle y límites: [testing](testing.md).

## 4. Última evidencia externa: preparación del 2026-12-02

Estos datos proceden de la sesión de preparación, **no de comprobaciones remotas realizadas
el 2026-12-03**. Revalidarlos antes de operar.

| Recurso | Evidencia registrada | No demostrado / pendiente |
| --- | --- | --- |
| Vercel | Proyecto `yellow-airline-next`, equipo `kikolasdevs-projects`, raíz `web`, framework Next.js; Node corregido a 22.x | Publicación funcional |
| CLI local | Autenticada y `web/` vinculada al proyecto nuevo; configuración local ignorada por Git | Vigencia de acceso en otra sesión |
| URL objetivo | `https://yellow-airline-next.vercel.app/` | Última consulta sin deployment Production; `/api/health` devolvía 404 |
| PostgreSQL | Prisma Postgres `yellow-airline-staging`, París; conexiones pooled/directa verificadas con lecturas | Base definitiva independiente |
| Migraciones staging | Cinco aplicadas con autorización expresa; `db:verify`: 0 usuarios, 0 vuelos, 0 reservas, sin migraciones fallidas | Catálogo y compra completa |
| Stripe | Credenciales sandbox y destino webhook preparados | Entrega efectiva, reenvío y checkout completo en la URL nueva |
| Variables | Variables remotas creadas como Secret; configuración local preparada | Paridad exacta local/remota y alcance de cada variable |

Migraciones aplicadas a staging:

1. `20260327214800_init`
2. `20260331120415_add_booking_model`
3. `20260331131648_update_booking_logic`
4. `20260402113000_add_payments_and_pricing`
5. `20261117150000_safe_checkout`

La configuración local registrada usa `APP_ENV=staging`, la URL nueva y los tres flags
`WRITES_ENABLED`, `PAYMENTS_ENABLED`, `SETTLEMENTS_ENABLED` en `false`.
No asumir que los flags remotos coinciden: comprobarlos de forma segura.

`web/.env.local` y `web/.vercel/` son configuración local ignorada; pueden no existir en otro clon.
Las conexiones y los secretos Stripe se incorporaron privadamente. Una extracción mediante CLI
devolvió valores `[SENSITIVE]`: eso **no es una credencial utilizable**. JWT y cron locales se
generaron independientemente; no asumir que coinciden con Vercel. No volcar valores para compararlos.

## 5. Decisiones aprobadas, todavía pendientes de ejecución

- Publicar solo la aplicación unificada en el proyecto nuevo y la URL nueva.
- Mantener Stripe sandbox: demo de portfolio, **sin cobros ni billetes reales**.
- Conservar los datos antiguos antes de retirar Railway o el proyecto Vercel legacy.
- Preparar una base definitiva separada de `yellow-airline-staging`.
- Separar entorno de negocio y modo Stripe: objetivo `APP_ENV=production` +
  `STRIPE_MODE=test`.

**Advertencia:** `STRIPE_MODE` todavía no existe en el código ni en el esquema. Actualmente
`web/src/lib/stripe.ts`, `web/scripts/environment.mjs` y las validaciones de sesiones en
`web/src/modules/payments/payments.service.ts` vinculan producción a Stripe live.
Añadir una variable sin modificar y probar esas validaciones no habilita la demo final.
El estado compatible de preparación sigue siendo staging/test; no introducir claves live.

## 6. Bloqueos y trabajo no realizado

- No se ha localizado y respaldado la base real utilizada por el sistema antiguo.
- No se han importado usuarios, vuelos ni reservas históricos a Prisma Postgres.
- No se ha creado/verificado la base definitiva.
- No se ha completado el despliegue ni una compra sandbox de extremo a extremo en la URL nueva.
- No se ha implementado el aviso visible de demo ni la separación `STRIPE_MODE`.
- No se ha activado CI para pushes directos.
- No se ha retirado infraestructura, webhook, credenciales ni código legacy.
- No hay evidencia de backups reales, conciliación final, ejecución del cron ni corte productivo.

Referencias históricas, **sin comprobación de disponibilidad actual**:
`https://yellow-airline.vercel.app` y
`https://yellow-airline-production.up.railway.app`.

## 7. Continuación

Leer [próximos pasos](../proximos-pasos.md). La siguiente tarea técnica es comprobar el estado
y preparar la separación del modo Stripe, sin activar pagos ni tocar datos hasta aprobar sus destinos.
El [runbook](migration-to-vercel.md) contiene las salvaguardas operativas.
