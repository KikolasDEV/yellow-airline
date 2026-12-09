# Yellow Airline Client — legacy

Frontend de Yellow Airline construido con React 19, Vite y TypeScript.

Versión **1.4.1**, Node **22.x**. Se conserva durante la transición para referencia y recuperación;
el desarrollo principal y despliegue objetivo están en [`web/`](../web/README.md).
No borrarlo ni desconectar su API antes de preservar datos y verificar el corte.
Referencia histórica de alojamiento: `https://yellow-airline.vercel.app`, no comprobada aquí.

Actualización documental: **2026-12-03**. Leer [estado actual](../docs/estado-actual.md) y
[próximos pasos](../proximos-pasos.md); no se ha completado la retirada.

## Local

Dentro de `client/`, ejecutar `npm ci` con Node 22. Configurar de forma privada `VITE_API_URL`
hacia una API legacy local aislada; no conectar pruebas a recursos productivos.
Ejecutar el backend en otra terminal si se necesita la API real. Vite usa normalmente 5173.
Las variables VITE son públicas en el navegador: nunca incluir secretos.

## Scripts

```bash
npm run dev
npm run lint
npm run build
npm run preview
npm run test:unit
npm run test:e2e
npm run test
```

## Responsabilidades principales

- búsqueda de vuelos y calendario interactivo
- autenticación y experiencia VIP
- selección de pasajeros y asientos
- checkout con Stripe
- panel `My Bookings`
- i18n y tema claro/oscuro

## Testing

- `Vitest` para lógica y helpers
- `Playwright` para flujos E2E del navegador

Los E2E mockean peticiones: no prueban pagos Stripe reales.
Conservar [CHANGELOG.md](CHANGELOG.md) y tags incluso tras la futura retirada.
Consulta el [README raíz](../README.md), [testing](../docs/testing.md) y
la [guía histórica de despliegue](../docs/deploy-guide.md).
