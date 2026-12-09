# Checklist de staging

Procedimiento completo: [migration-to-vercel.md](migration-to-vercel.md).
Snapshot documental **2026-12-03** con evidencia previa del **2026-12-02**.
Las marcas completadas no son comprobaciones nuevas ni prueban despliegue funcional.

**Actualización del 2026-12-10:** la base definitiva `yellow-airline-demo` y la URL nueva
ya pasaron corte/aceptación sandbox. Esta checklist es de **staging**, que no recibió datos
históricos ni la sexta migración. No marcar sus pruebas por haberlas pasado en el destino final.
La aceptación final y la observación constan en `estado-actual.md` y `proximos-pasos.md`.

## Preparación con evidencia registrada

- [x] Proyecto nuevo `yellow-airline-next`, raíz `web`, Next.js y Node 22.
- [x] Prisma Postgres `yellow-airline-staging`, París; conexiones directa/pooled verificadas.
- [x] Configuración local APP_ENV staging y APP_URL nueva HTTPS.
- [x] Flags locales false en la última comprobación.
- [x] Cinco migraciones aplicadas con aprobación; db:verify sin migraciones fallidas,
  0 usuarios, 0 vuelos y 0 reservas.
- [x] Credenciales sandbox y destino webhook preparados (no prueba entrega).

## Validaciones pendientes

- [ ] Revalidar acceso y configuración remota; secretos JWT/cron y alcance Preview correctos.
- [ ] Configurar STRIPE_MODE=test y aplicar la sexta migración solo tras aprobar el destino.
- [ ] Confirmar flags remotos false antes del candidato y activación controlada posterior.
- [ ] Ejecutar comprobador de staging al retomar; no reinicializar ni seedear por duplicado.
- [ ] Despliegue candidato identificado; APP_URL igual al origen usado por el navegador.
- [ ] Webhook accesible, firma validada; completed/expired/async_payment_succeeded.
- [ ] Health 200; login, búsqueda, asientos y compra test correctos.
- [ ] Total/asientos/PDF correctos; reenvío del evento no duplica reservas.
- [ ] Cancelación libera asientos solo tras expirar Stripe.
- [ ] Cron y alertas configurados; conciliación ensayada.
- [ ] Backup **real** y restauración en destino privado autorizados/verificados.
- [ ] Recuperación probada sin perder compras recientes.
- [ ] Comprobar que legacy sigue recuperable antes de cualquier retirada.

El ensayo con fixtures no cubre el backup real. La última consulta de la URL nueva devolvía
health 404 y no mostraba deployment Production. Ver [estado actual](estado-actual.md).
Esto no es la checklist de cierre de producción; el corte y limpieza se detallan en
[proximos-pasos.md](../proximos-pasos.md).
