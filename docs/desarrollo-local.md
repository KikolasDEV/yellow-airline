# Desarrollo local

## Requisitos

- Node.js 22 y npm.
- PostgreSQL local con una base dedicada al proyecto.
- Credenciales propias de Stripe en modo de pruebas y un endpoint de webhook de desarrollo.

La aplicación está en `web/`; no hay instalación npm en la raíz.
El lockfile y la configuración `.npmrc` forman parte de la instalación reproducible.

## 1. Instalar

Desde la raíz del repositorio:

```sh
cd web
npm ci
```

## 2. Configurar el entorno

Crea `.env.local` a partir de `.env.example` si todavía no existe.
Completa los valores de forma privada: este archivo no se versiona.

| Variable | Configuración de desarrollo |
| --- | --- |
| `APP_ENV` | `development` |
| `STRIPE_MODE` | `test` |
| `APP_URL` | `http://localhost:3000` |
| `DATABASE_URL`, `DIRECT_URL` | Conexiones a la misma base PostgreSQL local |
| `JWT_SECRET`, `CRON_SECRET` | Valores propios de al menos 32 caracteres |
| `STRIPE_SECRET_KEY` | Clave de pruebas de tu cuenta de desarrollo |
| `STRIPE_WEBHOOK_SECRET` | Secreto del webhook correspondiente a esa cuenta |
| `WRITES_ENABLED`, `PAYMENTS_ENABLED`, `SETTLEMENTS_ENABLED` | `false` durante la preparación |

```sh
npm run check:env
```

El comprobador valida formato y coherencia de la configuración, no la conectividad
ni la entrega del webhook. No copies credenciales o datos de producción.

## 3. Preparar una base local

Con PostgreSQL iniciado, crea una base vacía dedicada al desarrollo.
Comprueba que ambas conexiones apuntan a ella antes de aplicar el esquema.

En PowerShell, desde `web/`:

```powershell
$env:MIGRATION_APPROVED = 'true'
npm run db:migrate:deploy
Remove-Item Env:MIGRATION_APPROVED
npm run db:verify
```

Esta receta es exclusivamente local. No ejecuta restauraciones ni debe utilizarse
contra una base remota. Las migraciones no se ejecutan durante el build.

### Catálogo opcional de desarrollo

El seed añade rutas con fechas futuras sin borrar el inventario existente. Solo se
permite en entornos no productivos y requiere una habilitación explícita:

```powershell
$env:ALLOW_DEMO_SEED = 'true'
npm run db:seed
Remove-Item Env:ALLOW_DEMO_SEED
```

Puedes crear tu cuenta mediante la interfaz cuando habilites las escrituras locales.
No se necesita una cuenta ni una contraseña compartida para desarrollar.

## 4. Arrancar y probar

```sh
npm run dev
```

Abre `http://localhost:3000`. Para probar registro y compras, configura el webhook
de Stripe hacia `/api/payments/webhook` y habilita deliberadamente los tres flags
en tu entorno local de pruebas. Usa exclusivamente datos ficticios y tarjetas de pruebas.

| Comando | Función |
| --- | --- |
| `npm run dev` | Servidor de desarrollo |
| `npm run build` | Compilación de la aplicación |
| `npm run start` | Servidor de la aplicación compilada |
| `npm run db:generate` | Generación del cliente de persistencia |
| `npm run db:verify` | Comprobación de estructura e integridad; no crea un backup |

## Datos y seguridad

- Conserva las migraciones existentes; los cambios de esquema nuevos deben ser aditivos
  mientras se mantenga compatibilidad con reservas anteriores.
- No uses una base de desarrollo o de pruebas para almacenar datos reales.
- Los backups, claves y conexiones privadas no pertenecen al repositorio.
- `payments:reconcile` no es una consulta de diagnóstico: puede modificar estados después
  de consultar Stripe. No es necesario para arrancar la aplicación.
- El entorno público mantiene pagos de pruebas, sin cargos reales.

Para ejecutar las suites automatizadas, consulta [testing](testing.md).
