# Próximos pasos — aplicación unificada y retirada final

Actualizado tras el corte y limpieza del 2026-12-12. Evidencias: `docs/estado-actual.md`.
El plan completo anterior se conserva en Git, especialmente en el snapshot `273271f`.

## Completado

- Next.js público en https://yellow-airline-next.vercel.app/, sin backend Railway.
- Base definitiva `yellow-airline-demo`, seis migraciones, datos históricos preservados.
- Stripe test en producción; compra, webhook/reenvío, cancelación, PDF/QR y conciliación verificados.
- Ocho vuelos demo futuros añadidos sin modificar los ocho históricos.
- Primer push: cinco commits hasta `273271f`; CI y Release Please remotos satisfactorios.
- Changelogs archivados, aplicaciones `client/` y `server/` retiradas, CI/releases solo de `web`.
- Configuración local legacy trasladada privadamente fuera de Git, sin leerla ni imprimirla.
- Fuentes Git de Railway legacy y Vercel legacy desconectadas para evitar nuevos despliegues.
- Backup actual de la base definitiva cifrado AES-256-GCM, clave separada no ligada a DPAPI,
  restauración local verificada de todas las tablas y secuencias.

## Cierre de esta limpieza

1. Validar web y publicar la segunda serie de commits; comprobar CI y despliegue nuevo.
2. PRs de release client/server #43/#44 ya cerradas; #45/web conservada.
3. Verificar health/cron/ausencia de retenciones y entregar al usuario los IDs exactos a retirar.
4. El usuario descargó la nueva compra; login manual de la cuenta antigua no está acreditado.
   No pedir ni compartir sus credenciales.

## Borrado manual de Railway por el usuario

**Solo este proyecto:** `yellow-airline`, ID `4e62f89d-cde9-479b-877c-f22bc5595cd4`.
Entorno `production`, API `c713b22d-157f-4e28-9d8a-b855c1e704e6`, Postgres
`a8edbf83-0fd8-42c8-8b17-faa463ae1ccc` y su volumen exclusivo.

- Conservar el backup definitivo verificado, su manifiesto, el recuperador y la clave separada.
  Copiar archivo cifrado y clave a almacenamiento seguro externo antes de borrar copias antiguas.
- Webhook legacy ya deshabilitado tras verificar cero sesiones abiertas; no se tocó el nuevo.
  Revisar accesos exclusivos al eliminar recursos, nunca revocar claves potencialmente compartidas.
- No borrar `gymflow`, el workspace/cuenta de Railway ni recursos compartidos.
- No borrar Vercel `yellow-airline-next`, Prisma `yellow-airline-demo`, su sandbox/webhook o cron.
- El proyecto Vercel antiguo `yellow-airline` queda sin Git; su eliminación es una tarea separada.
- Tras retirar recursos, revisar facturación. No contratar planes nuevos para terminar la limpieza.

## Operación posterior

- Vigilar pedidos REVIEW/CREATING, webhooks y saturación de conexiones; conservar un solo escritor.
- Cron Vercel y comprobación diaria de health en GitHub Actions; las notificaciones dependen
  de las preferencias del usuario y no se presume la entrega de un email de alerta.
- Mantener backups recientes y restauraciones ensayadas. No sobrescribir compras posteriores.
- Renovar catálogo futuro con inserciones aprobadas, no cambiando fechas de reservas antiguas.
- Staging sigue separado: preparar su sexta migración/configuración antes de nuevos tests remotos,
  con autorización concreta; nunca copiarle datos definitivos.
- Revisar la PR de release web por separado y las advertencias de herramientas Prisma sin upgrades
  mayores automáticos. Mantener history/tags, no mezclar la limpieza con refactors o nuevos servicios.
