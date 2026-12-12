# Versionado, CI y releases

Inspección documental del **2026-12-03**, base `d306b12`.

## Versiones declaradas

| Aplicación | package.json | Manifest Release Please |
| --- | --- | --- |
| web | 0.1.0 | `.release-please-manifest-web.json` |
| client legacy | 1.4.1 | `.release-please-manifest-client.json` |
| server legacy | 1.3.0 | `.release-please-manifest-server.json` |

No usar el tag de versión más alta como sustituto del estado de `package.json`.
Los tags `client-1.5.0` y `client-1.6.0` permanecen, aunque sus cambios se revirtieron.
Se conserva el historial y los changelogs; no borrar ni mover tags.

`web/` tiene configuración independiente desde `a5f0b6e`. Su 0.1.0 no implica que exista
un deployment verificado. Las versiones de dependencias y aplicación son conceptos distintos.

## Automatización existente

- [CI](../.github/workflows/ci.yml): `pull_request` y `push` contra `main`. Jobs `web`, `client`,
  `server`; Node 22, instalaciones con lockfile y comprobaciones por aplicación.
- [Release Please](../.github/workflows/release-please.yml): push a `main` y
  `workflow_dispatch`, con jobs por componente.
- [Workflows](../.github/workflows/): también contienen revisión de seguridad.
  No confundirla con la ejecución completa de CI.
- Configuraciones `release-please-web-config.json`, `release-please-client-config.json` y
  `release-please-server-config.json`, junto a sus manifests.

La continuación técnica local del 2026-12-03 añadió CI en push y STRIPE_MODE=test al job web.
El YAML se comprobó localmente; no se ha hecho push ni verificado una ejecución remota.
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

Los jobs legacy pueden generar notas en castellano con Gemini si existe `GEMINI_API_KEY`.
No es necesario exponer ni crear ese secreto para documentar o ejecutar localmente la app.
Ver [historial](historial-proyecto.md) para las iteraciones y reversiones.
Changelogs archivados: [client](archive/client-CHANGELOG.md) y [server](archive/server-CHANGELOG.md).

La futura retirada de legacy eliminará solo sus jobs/configuraciones exclusivos tras el corte,
preservando la historia; no se ha ejecutado todavía.
