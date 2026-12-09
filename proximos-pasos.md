# Próximos pasos: programación, despliegue y limpieza

**Relevo del 2026-12-03. Base de código: `d306b12`.**

Este es el plan principal pendiente. Integra el último planning de despliegue y la futura
limpieza; **no hace falta crear `LIMPIEZA-README.md`**.
No autoriza a asumir que los proveedores siguen igual.

### Consolidación y limpieza aprobadas (2026-12-10)

Primero: commits organizados y push del corte ya completado. Después: retirar aplicaciones
legacy y automatismos exclusivos, conservar historia/migraciones, volver a validar y publicar
una segunda serie de commits. Antes de recomendar el borrado manual de Railway, verificar
recuperación portable actualizada y detallar los recursos exclusivos. No borrar el proyecto
Railway por el usuario. La compra descargada es la nueva de aceptación, no la histórica.

### Corte en ejecución (2026-12-09/10)

El usuario autorizó el corte único con origen Railway ya confirmado, base definitiva
`yellow-airline-demo` y backup cifrado en `C:\Users\User\.opencode\backups\yellow-airline`.
Backup real restaurado y verificado, pagos antiguos conciliados, legacy pausado,
base definitiva Free/París restaurada y con seis migraciones. Primer deployment nuevo
publicado: health 200. Ocho vuelos futuros añadidos con aprobación explícita, sin tocar históricos.
Aceptación sandbox cerrada: compra real test, webhook/reenvío/expiración 200, reserva única,
PDF/QR y total correctos, cancelación y doble clic. Conciliación remota autenticada sin pendientes.
Falta login histórico manual, observación, cron programado/alertas y recuperación portable del
backup antes de retirar legacy. Recursos conservados; sin commit/push ni borrados.
IDs, respaldo y evidencias: bloque más reciente de `docs/estado-actual.md`.

### Avance local posterior al relevo (2026-12-03)

- **P0 parcial:** Git y HTTP públicos comprobados; health nuevo 404, raíces legacy 200.
  Vercel CLI autenticada: proyecto/root/framework/Node/Git confirmados, sin deployments.
  Variables Production inventariadas solo por nombre/tipo/scope; STRIPE_MODE ausente.
  Railway y Stripe CLI ya autorizadas: Postgres 18 y API legacy Online en el proyecto
  `yellow-airline`/production; sandbox y endpoint test nuevos comprobados.
  Falta confirmar privadamente que DATABASE_URL de la API referencia ese Postgres y el
  modo/cuenta Stripe legacy, sin mostrar valores. Detalles e IDs en `docs/estado-actual.md`.
  No hay respaldo, restauración ni nueva migración remotos.
- **P1 implementado y probado localmente:** modo explícito, pedidos nuevos con modo/metadata,
  protección de cancelación/conciliación e historial NULL conservado. Sexta migración solo local.
- **P2 implementado localmente:** aviso ES/EN y PDF, CI PR+push; falta comprobar CI remota.
- **Calidad web:** 21 unitarios, 32 integración local y 9 E2E; lint/build y auditoría runtime
  satisfactorios. No sustituyen P6 remoto. Detalle en `docs/estado-actual.md`.
- **P3–P8 y limpieza pendientes.** Sin commit/push ni operaciones remotas.

El resto conserva el desglose de trabajo y sus criterios de aceptación; las descripciones
de P1/P2 como pendientes en el snapshot original quedan sustituidas por este avance.

## 1. Leer primero y reconocer el punto de partida

Orden: [AGENTS.md](AGENTS.md) → [README.md](README.md) →
[estado actual](docs/estado-actual.md) → este documento.
Después consultar [arquitectura](docs/arquitectura.md),
[testing](docs/testing.md) y el [runbook técnico](docs/migration-to-vercel.md).
La historia completa está en [historial](docs/historial-proyecto.md).

### Decisiones aprobadas

- Destino final: **https://yellow-airline-next.vercel.app/**.
- Proyecto Vercel **`yellow-airline-next`**, aplicación raíz **`web`**, Node **22.x**.
- Demo pública de portfolio: **Stripe sandbox, sin cobros ni billetes reales**.
- Conservar usuarios, vuelos y reservas antiguos antes de retirar infraestructura.
- Base definitiva separada de **`yellow-airline-staging`** (Prisma Postgres, París).
- Separar entorno de negocio y Stripe: objetivo **`APP_ENV=production` + `STRIPE_MODE=test`**.
  Implementado localmente; pendiente de migración/configuración remota autorizada.
- La app final no dependerá de Railway ni del proyecto Vercel antiguo. La base gestionada
  y Stripe siguen siendo servicios externos, no procesos alojados dentro de Next.js.

### Estado al detenerse

- Código unificado, herramientas y pruebas existen; últimos resultados registrados: 49 tests.
- Staging tiene cinco migraciones aplicadas y estaba vacío el 2026-12-02.
- Proyecto nuevo preparado; última consulta sin deployment Production, health 404.
- Datos reales antiguos **no respaldados ni importados**; base definitiva no preparada.
- Stripe sandbox y destino webhook preparados, sin compra remota completa verificada.
- `STRIPE_MODE`, aviso visible de demo y CI en push directo estaban pendientes en el relevo;
  ahora implementados localmente según el bloque de avance.
- No se ha retirado ningún recurso legacy.

El usuario autorizó la reanudación técnica local tras revisar el plan. Antes de operar,
confirmar los destinos remotos concretos. No contratar planes de pago sin consulta.
No hacer push incidental: puede disparar releases y despliegues automáticos.

## 2. Condiciones de seguridad

- Nunca leer/imprimir `.env` ni secretos para reconstruir contexto. Verificar nombres,
  alcance y existencia sin exponer valores; introducir credenciales de forma privada.
- Un clon nuevo no contiene `web/.env.local` ni `web/.vercel/`. No recrear recursos duplicados
  solo porque falten esos archivos.
- JWT/cron locales no tienen por qué coincidir con Vercel. `[SENSITIVE]` no sirve como secreto.
- No restaurar un dump encima de staging inicializado ni de una base con datos a conservar.
- No ejecutar dos creadores de checkout sobre el mismo inventario. Drenar pagos legacy antes del corte.
- Mantener snapshots cifrados fuera de Git. No borrar infraestructura para «resolver» acceso.
- Migraciones remotas: destino aprobado, `MIGRATION_APPROVED=true` y, en producción,
  `MIGRATION_BACKUP_CONFIRMED=true`. Los flags son reconocimientos, no prueba de backup.
- Si aparece actividad Stripe live antigua, conciliarla sin generar nuevos cargos.
- Rollback conserva compras recientes; no restaurar un backup viejo sobre la base nueva.

## 3. Plan técnico ordenado

P1/P2 tienen implementación y pruebas locales; los demás bloques y la aceptación remota
siguen pendientes según el avance superior. Las evidencias de preparación anteriores
no deben marcarse como nuevas ejecuciones. Actualizar estado/fecha al terminar cada bloque.

### P0. Revalidar inventario y accesos

- **Dependencia:** confirmación de reanudación técnica y acceso del usuario a proveedores.
- **Trabajo:** comprobar Git y cambios locales; acceso a Vercel, Prisma Postgres, Stripe y Railway;
  identificar la base usada realmente por Express, webhooks y sesiones pendientes. No asumir
  que `server/.env` identifica el origen real.
- **Referencias:** `docs/estado-actual.md`, `web/vercel.json`, paneles y CLI autenticadas.
- **Riesgos:** destino equivocado, acceso caducado, escritores desconocidos, recursos compartidos.
- **Finalización:** inventario fechado con origen/destino inequívocos, permisos y bloqueos;
  identificadores operativos sin secretos ni datos personales.

### P1. Separar entorno de aplicación y modo Stripe

- **Dependencia:** P0; primero código y pruebas locales, no activar pagos remotos.
- **Trabajo:**
  1. Añadir modo Stripe explícito y validado; el despliegue final usará `test`.
  2. Validar claves y `session.livemode` según modo, manteniendo el aislamiento por APP_ENV.
  3. Persistir el modo de cada compra y reflejarlo en metadata/conciliación. Diseñar tratamiento
     compatible de pedidos existentes; no convertir pedidos históricos live en test.
  4. Crear migración **aditiva** en `web/`, preservando las cinco anteriores y sus checksums.
  5. Adaptar comprobadores, ejemplos, tests y documentación al contrato implementado.
- **Archivos previstos:** `web/src/lib/env.ts`, `web/src/lib/stripe.ts`,
  `web/scripts/environment.mjs`, `web/src/modules/payments/payments.service.ts`,
  `web/prisma/schema.prisma`, nueva migración, pruebas y configuración de test/CI.
- **Riesgos:** aceptar evento de otro modo/entorno, liberar capacidad equivocada o romper rollback.
- **Finalización:** producción+test funciona; se rechazan claves/eventos cruzados; tests cubren
  webhook, reintentos, cancelación, propiedad, idempotencia y compatibilidad histórica.

**No configurar remotamente producción+test sin desplegar el código nuevo y aplicar su
migración aprobada.** El contrato anterior no admite esa combinación; nunca usar claves live
para desbloquear la demo.

### P2. Aviso de demo y preparación de calidad

- **Dependencia:** P1 para representar correctamente el modo.
- **Trabajo:** aviso visible español/inglés «demo, sin cargos ni billetes reales»; accesibilidad,
  móvil y reduced motion. Activar CI también en pushes a `main`, conservando PR y los tests legacy
  hasta la retirada. No asumir que los 16 commits ya subidos pasaron CI.
- **Archivos previstos:** componentes/layout e i18n de `web/`, tests E2E,
  `.github/workflows/ci.yml`.
- **Riesgos:** copy engañoso, secretos en artefactos, despliegue antes de validar.
- **Finalización:** aviso visible en flujo de compra y PDF según diseño; CI validada para ambos
  triggers, sin activar cobros reales.

### P3. Respaldar y ensayar la recuperación de los datos antiguos

- **Dependencia:** P0 y aprobación explícita del origen/destino. Puede prepararse en paralelo
  al trabajo local P1/P2, sin modificar datos fuente.
- **Trabajo:** inventariar versión PostgreSQL, tamaño, usuarios/vuelos/reservas y actividad Stripe;
  obtener backup cifrado y restaurarlo en destino privado vacío autorizado. Comparar IDs, hashes,
  conteos, huellas, importes, localizadores, sesiones y secuencias.
- **Referencias:** `web/scripts/verify-database.ts`, runbook secciones 5–6.
- **Riesgos:** copia inconsistente por escritores activos, pérdida de historial, exposición de PII.
- **Finalización:** respaldo real restaurable y comparaciones registradas fuera de Git.
  El ensayo anterior con fixtures **no** satisface este criterio.
- **Bloqueo conocido:** falta localizar/acceder a la base real del sistema antiguo.

### P4. Preparar base definitiva y plan de sincronización

- **Dependencia:** P3; P1 probado para aplicar su futura migración.
- **Trabajo:** crear recurso definitivo privado separado de staging; aprobar nombre/destino antes
  de crearlo; restaurar sobre base vacía, migrar desde `web/` y verificar. Mantener staging y
  previews sin datos personales históricos ni credenciales definitivas.
- **Referencias:** esquema/migraciones, `db:migrate:deploy`, `db:verify`, runbook.
- **Riesgos:** restaurar tras inicializar tablas, asumir paridad por nombres de conexión,
  pérdida de cambios posteriores al ensayo.
- **Finalización:** base candidata consistente y procedimiento probado de snapshot/corte final.
  Si el legacy sigue escribiendo, esta copia es solo un ensayo: no se activa Next sobre ella.

La estrategia del runbook mueve primero la base y permite que legacy use temporalmente el
destino definitivo. Si se elige no reconectar Railway, mantener Next sin escrituras hasta el
dump final con todos los escritores pausados. Elegir y registrar una sola estrategia; nunca
sincronizar bases divergentes mediante sobrescrituras improvisadas.

### P5. Completar Vercel y un despliegue candidato

- **Dependencia:** P1/P2 validados; P4 y destino final aprobados para conectarlo.
- **Trabajo:** revisar proyecto `yellow-airline-next`, raíz `web`, Next.js, Node 22, `npm ci`,
  `npm run build`, sin override `dist`, sin proxy Railway/fallback SPA. Configurar APP_URL exacta,
  conexiones pooled/directa, JWT/cron y secretos sandbox en el scope correcto.
- Mantener Preview aislado; revisar región/plan, cron y Deployment Protection para webhook.
  No ejecutar migraciones ni seeds en build.
- Publicar candidato con operaciones bloqueadas y verificar páginas, logs, health 200 y
  conectividad a la base correcta. Una página que carga no prueba salud de la API.
- **Referencias:** `web/vercel.json`, variables del proyecto y runbook secciones 2–4 y 7.
- **Riesgos:** auto-publicación de un push, host distinto de APP_URL, webhook protegido,
  `[SENSITIVE]` usado literalmente o claves pertenecientes a otro sandbox.
- **Finalización:** deployment identificado, health 200 y ausencia de llamadas a Railway,
  sin escrituras habilitadas sobre una copia desactualizada.

### P6. Validación técnica y aceptación sandbox

- **Dependencia:** P1/P2; para remoto, P5 y entorno/datos de prueba seguros.
- **Trabajo:** lint/build/unitarios de las apps afectadas, integración local PostgreSQL,
  E2E después de build y `npm audit --omit=dev`. Auditar en fecha real de publicación.
- Probar en staging aislado el registro/login, búsqueda, pasajeros, asientos, doble clic,
  pago sandbox, entrega/reenvío webhook, una sola reserva, importes y PDF/QR, cancelación
  y expiración. Las compras de prueba sobre la base definitiva se hacen solo tras P7.
- Comprobar cron/alertas y falta de dependencia de `client/`/`server/`.
- Crear vuelos futuros solo con operación aprobada no destructiva; no cambiar fechas de
  vuelos históricos reservados ni seedear la base definitiva en producción.
- **Referencias:** `docs/testing.md`, tests, scripts, panel Stripe y logs sin PII.
- **Riesgos:** confundir mocks con liquidación, restaurar backup después de crear nuevas compras.
- **Finalización:** evidencias locales y sandbox remotas; no quedan REVIEW ni eventos sin resolver.

### P7. Corte final y comprobación en la URL definitiva

- **Dependencia:** P3–P6 satisfactorios, backup restaurable, plan de recuperación y ventana aprobados.
- **Trabajo:** guardar deployment/SHA/configuración recuperables; pausar escrituras legacy,
  drenar/expirar y conciliar sus pagos. Pausar webhook y demás escritores para snapshot final.
  Ejecutar la estrategia P4, migrar y verificar la base definitiva; no mezclar copias antiguas.
- Publicar/promover el candidato nuevo en la **URL nueva**, no reconvertir el proyecto Vite antiguo.
  Validar webhook sandbox firmado; activar settlements y después escrituras/compras conscientemente.
- Verificar health, login con cuenta antigua autorizada, compra sandbox completa, reserva única,
  total, asientos y PDF. Confirmar entrega de webhook y revisar ambos endpoints.
- Mantener legacy sin nuevas escrituras ni confirmaciones una vez drenado, pero conservar recursos
  para el periodo de observación. Desactivar sus despliegues automáticos de forma controlada.
- **Riesgos:** eventos tardíos, pestañas antiguas, auto-deploy que reabra flags, rollback con pérdida.
- **Finalización:** URL nueva operativa, datos conservados verificados, sandbox completo y ninguna
  dependencia operativa de Railway/proyecto Vercel antiguo.

### P8. Observación y entrega

**Fase activa desde el corte del 2026-12-09/10.** La demo ya está publicada.
Prioridad inmediata: aceptación del usuario con su cuenta antigua, comprobar la ejecución
programada del cron/alertas y conservar un respaldo recuperable fuera del perfil Windows antes
de retirar la infraestructura. Acordar observación y limpieza, no repetir la migración.

- **Dependencia:** P7.
- **Trabajo:** acordar periodo de observación (orientativamente 1–2 semanas), revisar logs,
  salud, conexiones, cron y eventos pendientes; actualizar estado, README y este checklist con
  fecha/evidencia. Conservar backup y acceso de recuperación con retención aprobada.
- **Riesgos:** declarar éxito solo por un deployment verde o retirar recursos demasiado pronto.
- **Finalización:** aceptación explícita del corte, incidencias cerradas y autorización de limpieza.

## 4. Limpieza posterior integrada

### Qué es y qué queda

Yellow Airline es una demo de reservas de vuelos con búsqueda, autenticación, selección de
pasajeros/asientos, checkout sandbox, reservas y PDF/QR. Tras el corte se conserva:

- Proyecto Vercel `yellow-airline-next`, URL definitiva y aplicación `web/`.
- Base definitiva de Prisma Postgres, staging aislado mientras sea necesario y backups autorizados.
- Sandbox Stripe, webhook Next y cron/alertas nuevos.
- Repositorio, historia Git, tags, changelogs y documentación de evolución.

### Checklist de retirada — todo pendiente

| Tarea | Dependencia y comprobación de finalización | Riesgo |
| --- | --- | --- |
| Inventariar recursos exclusivos y compartidos | P8; lista aprobada antes de borrar | Eliminar algo usado por otro proyecto |
| Archivar evidencia de datos y recuperación | Backup real verificado, retención y responsable definidos | Pérdida irreversible o retención innecesaria de PII |
| Retirar webhook Stripe legacy | Sesiones y reintentos conciliados, Next recibe sus eventos | Perder pagos tardíos; no borrarlo como forma de drenar |
| Revocar acceso/credenciales legacy | Ningún recurso nuevo depende de ellas; probar con secretos nuevos | Romper base o webhook por secreto compartido |
| Apagar/eliminar backend Railway | Nueva app independiente, datos preservados y aceptación explícita | Apagar también la única base conservada |
| Retirar base/volúmenes/backups Railway | Restauración comprobada y borrado exacto autorizado | Borrar el único respaldo o recursos de otro servicio |
| Retirar proyecto Vercel antiguo | URL nueva aceptada; revisar dominios, integraciones y enlaces | Eliminar el proyecto nuevo o integraciones compartidas |
| Retirar variables VITE y automatismos antiguos | No quedan consumidores, sin mostrar valores en logs | Reactivar servicios legacy en un push |
| Eliminar/archivar `client/` y `server/` | Cambio separado aprobado, pruebas `web` verdes | Borrar trabajo ajeno o referencias aún usadas |
| Simplificar CI/releases | Retirar solo jobs/configs/manifests legacy y scripts exclusivos | Dejar workflows apuntando a carpetas inexistentes |
| Actualizar enlaces de portfolio y documentación | Todo apunta a la URL nueva; historia marcada como histórica | Presentar URLs retiradas como demo actual |
| Cerrar observación y costes | Facturación/recursos revisados en paneles, sin contratar planes | Recursos huérfanos o borrado excesivo |

Archivos a revisar durante la futura limpieza de código:
`.github/workflows/`, `release-please-client-config.json`, `release-please-server-config.json`,
`.release-please-manifest-client.json`, `.release-please-manifest-server.json`,
scripts de notas y referencias a rutas legacy. **No se eliminan ahora.**
Preservar changelogs antes de retirar directorios; no borrar sus tags.

No eliminar el equipo Vercel, la cuenta Stripe, un sandbox compartido ni una integración/base
por pertenecer aparentemente al sistema antiguo. Confirmar pertenencia y dependencias.
Eliminar un deployment no retira por sí solo sus variables, dominios, acceso DB o webhook.

## 5. Criterio global de terminado

- [ ] Demo pública en la URL nueva, con aviso claro y solo Stripe test.
- [ ] Datos históricos conservados y verificados; backup real restaurable.
- [ ] Health y compra sandbox completos, webhook idempotente, reservas/PDF correctos.
- [ ] Ninguna llamada ni dependencia operativa de Railway o el proyecto antiguo.
- [ ] Cron/alertas comprobados y recuperación que preserve compras recientes.
- [ ] Recursos legacy retirados solo tras autorización y observación.
- [ ] Documentación actualizada con evidencias, sin secretos, código pendiente ni claims sin prueba.

## 6. Guion de reanudación para otra sesión

1. Leer los cuatro documentos de entrada y respetar `web/AGENTS.md`.
2. Ejecutar `git status --short --branch`; no descartar cambios ni asumir el mismo HEAD.
3. Confirmar alcance técnico y destinos; revalidar proveedores mediante lecturas seguras.
4. Empezar por P0/P1. No repetir migraciones ya aplicadas manualmente ni tocar sus checksums;
   el deploy de migraciones aplica únicamente las pendientes tras aprobación.
5. Si faltan accesos a la base antigua, registrar el bloqueo y continuar solo tareas locales
   independientes. No retirar infraestructura ni declarar datos conservados.
6. Tras cada bloque, anotar fecha, evidencia, pruebas y siguiente tarea en el estado/relevo,
   sin copiar credenciales ni información personal.
