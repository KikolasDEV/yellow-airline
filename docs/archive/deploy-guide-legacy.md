# Despliegue legacy — referencia histórica

> Esta página describe el sistema **legacy**. Para el nuevo despliegue y el cambio productivo,
> seguir [migration-to-vercel.md](../migration-to-vercel.md).

Contextualizada el **2026-12-03**. No se han consultado los proveedores para esta actualización.
No es una recomendación de crear/republicar el sistema antiguo. Su retirada y la conservación
de datos se planifican en [proximos-pasos.md](../../proximos-pasos.md).

## Resumen

El diseño histórico separaba el despliegue en dos plataformas:

- `client/` en Vercel
- `server/` en Railway

Nota de transicion:

- la nueva app unificada vive en `web/`
- su guia de staging en Vercel esta en `docs/vercel-staging-web.md`
- esta guía conserva el contexto legacy; su estado remoto debe revalidarse

URLs históricas (disponibilidad actual no comprobada):

- Frontend: `https://yellow-airline.vercel.app`
- Backend: `https://yellow-airline-production.up.railway.app`

## Variables de entorno

### Backend (`server`)

- `DATABASE_URL`
- `JWT_SECRET`
- `CLIENT_URL`
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET`
- `NODE_ENV=production`
- `NPM_CONFIG_PRODUCTION=false`

### Frontend (`client`)

- `VITE_API_URL=https://yellow-airline-production.up.railway.app/api`
- `VITE_STRIPE_PUBLISHABLE_KEY=<pk_test_o_pk_live>`

## Railway: backend

### Configuración histórica documentada

- `Root Directory`: `server`
- `Build Command` histórico: `npm install && npx prisma generate && npm run build`
- `Start Command` histórico: `npm run db:deploy && npm run start`
- `Region`: una región europea cercana
- `Replicas`: `1`

No copiar esta receta al proyecto Next.js. Las instalaciones actuales usan `npm ci` con
lockfile y Node 22. Las migraciones nuevas pertenecen a `web/` y se ejecutan como operación
aprobada fuera del install/build, nunca como efecto de esta guía.
Los comandos reales del servicio deben verificarse en Railway antes de mantenerlo o retirarlo.

### Seeds y mantenimiento

No ejecutar seeds durante el arranque. Los seeds nuevos son no destructivos y requieren
entorno no productivo explícito y ALLOW_DEMO_SEED=true. Para producción se restauran datos,
no se generan fixtures.

Controles nuevos del legacy:
- `LEGACY_WRITES_ENABLED=false` bloquea registro, checkout y CRUD durante el cambio.
- `LEGACY_WEBHOOK_ENABLED=false` pausa confirmaciones legacy con 503 para conservar reintentos Stripe.
- `FLIGHT_ADMIN_TOKEN` (mínimo 32 caracteres) es obligatorio para CRUD de vuelos.
- El webhook legacy ignora compras etiquetadas de Next.js.

Estos flags necesitan redeploy y no reemplazan el drenaje/conciliación de pagos abiertos.

### Dominio público

Generar dominio público en Railway y usar la URL sin añadir `:8080` manualmente.

Ejemplo correcto:

```txt
https://yellow-airline-production.up.railway.app
```

## Stripe webhook

Crear endpoint en Stripe:

```txt
https://yellow-airline-production.up.railway.app/api/payments/webhook
```

Evento mínimo:

```txt
checkout.session.completed
```

Guardar el `Signing secret` como `STRIPE_WEBHOOK_SECRET` en Railway.

## Vercel: frontend

### Configuración histórica documentada

- `Application Preset`: `Vite`
- `Root Directory`: `client`
- `Install Command`: `npm install`
- `Build Command`: `npm run build`
- `Output Directory`: `dist`

El destino nuevo usa raíz `web`, Next.js y ningún override `dist`; no cambiar el proyecto
antiguo para intentar conservar su URL. La URL final acordada es
`https://yellow-airline-next.vercel.app/`, aún pendiente de validación.

### Conexión frontend/backend

Cuando Vercel confirme la URL final del frontend, actualizar en Railway:

```txt
CLIENT_URL=https://yellow-airline.vercel.app
```

Esto afecta a:

- CORS
- `success_url` de Stripe
- `cancel_url` de Stripe

## Problemas ya resueltos

### `tsc: Permission denied` en Railway

Solución aplicada en `server/package.json`:

```json
"build": "node ./node_modules/typescript/bin/tsc"
```

### `spawn tsx EACCES` al seedear

Solución aplicada:

```json
"prisma": {
  "seed": "node ./node_modules/tsx/dist/cli.mjs prisma/seed.ts"
}
```

### Dependencias de desarrollo omitidas en Railway

Solución:

```txt
NPM_CONFIG_PRODUCTION=false
```

### Frontend apuntando a `localhost`

Solución:

- `client/src/lib/api.ts`
- `VITE_API_URL` en producción
- fallback local solo para desarrollo

## Comprobaciones históricas post-deploy

Se conservan como referencia, no como pruebas realizadas en esta actualización.

### Backend

- `GET /`
- `GET /api/flights`

### Frontend

- Home carga correctamente
- registro y login
- búsqueda de vuelos
- apertura de checkout
- `My Bookings`
