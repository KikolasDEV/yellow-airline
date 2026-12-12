# Versionado, CI y releases

Actualización de la limpieza del **2026-12-12**.

## Versiones declaradas

| Aplicación | package.json | Manifest Release Please |
| --- | --- | --- |
| web | 0.1.0 | `.release-please-manifest-web.json` |
| client legacy (retirado) | 1.4.1 histórico | Manifiesto eliminado; changelog archivado |
| server legacy (retirado) | 1.3.0 histórico | Manifiesto eliminado; changelog archivado |

No usar el tag de versión más alta como sustituto del estado de `package.json`.
Los tags `client-1.5.0` y `client-1.6.0` permanecen, aunque sus cambios se revirtieron.
Se conserva el historial y los changelogs; no borrar ni mover tags.

`web/` tiene configuración independiente desde `a5f0b6e`. Su 0.1.0 no implica que exista
un deployment verificado. Las versiones de dependencias y aplicación son conceptos distintos.

## Automatización existente

- [CI](../.github/workflows/ci.yml): `pull_request` y `push` contra `main`. Solo job `web`;
  Node 22, instalación con lockfile, integración PostgreSQL, build, E2E y auditoría runtime.
- [Release Please](../.github/workflows/release-please.yml): push a `main` y
  `workflow_dispatch`, solo para el componente `web`.
- [Production Health](../.github/workflows/production-health.yml): comprobación pública diaria
  y manual; los fallos quedan en Actions, con avisos según las preferencias de notificación.
- [Workflows](../.github/workflows/): también contienen revisión de seguridad.
  No confundirla con la ejecución completa de CI.
- Configuración `release-please-web-config.json` y `.release-please-manifest-web.json`;
  configuraciones y manifests client/server retirados.

La continuación técnica local del 2026-12-03 añadió CI en push y STRIPE_MODE=test al job web.
El primer push hasta `273271f` pasó CI y Release Please remotos; evidencia en estado actual.
Un push también puede disparar releases y despliegues del proveedor.

## Flujo recomendado

1. Implementar en rama y abrir PR a `main`.
2. Exigir CI satisfactoria, en especial el job `web`.
3. Integrar cambios; Release Please evalúa commits liberables.
4. Revisar y fusionar la PR de release para actualizar versión/changelog/tag.
5. Verificar por separado el despliegue, variables, datos y webhook.

Si se opta por push directo, ejecutar validaciones locales y verificar CI remota antes de asumir
protección automática. No hacer push incidental.
Release Please crea PRs de release aunque el flujo de desarrollo no exija siempre una PR.

## Conventional Commits

Usar `feat:`, `fix:`, `docs:`, `refactor:`, `test:`, `ci:` o `chore:` según el cambio.
Ejemplos:

```text
feat(web): separate Stripe mode from application environment
test(web): reject cross-mode checkout events
docs: update deployment handoff
```

Son ejemplos futuros, no cambios ya realizados. Evitar edición manual de versiones salvo
excepción documentada y coherente con lockfile/manifests.

## Notas asistidas e historia

Los jobs legacy de notas con Gemini se retiraron. No crear ni reutilizar GEMINI_API_KEY para
la aplicación unificada. Los secretos del repositorio se revisan aparte sin mostrar valores.
Ver [historial](historial-proyecto.md) para las iteraciones y reversiones.
Changelogs archivados: [client](archive/client-CHANGELOG.md) y [server](archive/server-CHANGELOG.md).

La limpieza eliminó solo aplicaciones y automatismos exclusivos, preservando historia y tags.
