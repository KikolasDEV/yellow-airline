# Staging de web/ en Vercel

**Estado posterior al corte, 2026-12-10:** la URL nueva usa la base definitiva
`yellow-airline-demo` y producción+Stripe test, con compra/webhook/PDF verificados.
Staging se conserva separado, sin datos históricos ni la sexta migración aplicada.
No reutilizar su configuración antigua para sobrescribir Production.

Actualización documental **2026-12-03**. La última evidencia remota procede del
**2026-12-02**, no de una nueva consulta. La guía operativa es
[migration-to-vercel.md](migration-to-vercel.md), secciones 1–4;
el orden futuro está en [próximos pasos](../proximos-pasos.md).

**Revalidación CLI posterior el 2026-12-03:** proyecto/root/framework/Node confirmados,
sin deployments; Marketplace staging disponible y Free, conectado en Production; sandbox
disponible y webhook habilitado/test con los tres eventos previstos. STRIPE_MODE ausente
en los nombres de variables remotas. No se consultaron valores, datos SQL ni entregas Stripe.
El resto de esta sección de preparación conserva la evidencia anterior; detalle actual en
`estado-actual.md`.

## Preparación registrada

- Proyecto nuevo `yellow-airline-next`, equipo `kikolasdevs-projects`, raíz `web`,
  Next.js, Node 22, `npm ci`, `npm run build`, sin override de Output.
- URL objetivo `https://yellow-airline-next.vercel.app/`: se prepara inicialmente con entorno
  staging, pero será la URL final del proyecto nuevo, no un dominio desechable.
- Prisma Postgres `yellow-airline-staging`, París; conexiones pooled/directa verificadas.
  **No es Neon ni la base definitiva.**
- Cinco migraciones aplicadas con aprobación; `db:verify` registró 0 usuarios/vuelos/reservas.
- Configuración local APP_ENV staging, APP_URL nueva y flags desactivados.
- Credenciales sandbox y destino webhook preparados, sin entrega real comprobada.
- Última consulta sin deployment Production, `/api/health` 404.

## Pendiente antes de aceptar staging

- Revalidar variables remotas, scopes y recursos; no asumir paridad de secretos local/remota.
- Publicar candidato, health 200, catálogo futuro y cuenta de prueba.
- Probar login, asientos y compra sandbox completa con entrega/reenvío del webhook.
- Verificar cancelación/expiración, importes, PDF, cron/alertas y ausencia de llamadas Railway.

Vercel **Production** es el scope del despliegue, no obliga a APP_ENV production ni a Stripe live.
Preview necesita recursos aislados; no hereda variables Production. APP_URL debe coincidir con
el origen del navegador para mutaciones. El signing secret pertenece al endpoint concreto.

La separación APP_ENV production / STRIPE_MODE test está implementada y probada localmente.
Añadir STRIPE_MODE=test explícito tras revisar el destino. La sexta migración aún no se aplicó
remotamente: no promover producción+test sin el código nuevo, migración y aceptación sandbox.
Cuando el proyecto pase a definitivo, mantener staging en recursos/dominio de pruebas separados.
No copiar datos personales históricos ni secretos definitivos a previews.
No seguir instrucciones antiguas sobre Postgres nativo, seeds destructivos o variables solo Preview.
