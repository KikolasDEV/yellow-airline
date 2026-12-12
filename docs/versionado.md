# Versionado y automatización

## Aplicación

La versión de Yellow Airline está definida en
[`web/package.json`](../web/package.json), con seguimiento en
[`.release-please-manifest-web.json`](../.release-please-manifest-web.json).
Las versiones de dependencias se fijan mediante el lockfile de `web/`.

## Workflows

| Workflow | Responsabilidad |
| --- | --- |
| [CI](../.github/workflows/ci.yml) | Lint, unitarios, integración PostgreSQL, build, E2E y auditoría runtime |
| [Release Please](../.github/workflows/release-please.yml) | Preparación de PRs de release para la aplicación |
| [Production Health](../.github/workflows/production-health.yml) | Comprobación pública de salud diaria y manual |
| [Security Review](../.github/workflows/security.yml) | Revisión de seguridad de los cambios en las PR |

La CI se ejecuta en PR y push a `main`. La integración Git del despliegue utiliza
`web/` como raíz de la aplicación.
Una ejecución correcta de CI y una publicación correcta son comprobaciones distintas.

## Commits y releases

Los cambios utilizan Conventional Commits para distinguir funcionalidades,
correcciones, documentación, pruebas y mantenimiento:

```text
feat(web): add destination cards
fix(payments): handle duplicated events
test(web): cover keyboard navigation
docs: describe the booking architecture
```

Release Please prepara la propuesta de versión a partir del historial de commits.
La revisión de esa propuesta es independiente de la publicación de la aplicación.

Los [changelogs históricos](archive/README.md) del cliente y servidor anteriores
se conservan como referencia de la evolución, no como componentes ejecutables actuales.
