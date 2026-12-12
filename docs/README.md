# Documentación de Yellow Airline

Actualización: **2026-12-12**. Aplicación unificada publicada, código legacy retirado.
La documentación histórica está identificada; no confundir sus snapshots con el estado actual.

## Lectura para retomar el trabajo

1. [AGENTS.md](../AGENTS.md): reglas, comandos y seguridad.
2. [README principal](../README.md): presentación y arranque.
3. [Estado actual](estado-actual.md): hechos y última evidencia disponible.
4. [Próximos pasos](../proximos-pasos.md): plan pendiente y limpieza posterior.

## Índice

| Documento | Finalidad |
| --- | --- |
| [Historial](historial-proyecto.md) | Evolución desde el primer commit y referencias Git |
| [Estado actual](estado-actual.md) | Snapshot de código, validaciones y operaciones externas |
| [Arquitectura](arquitectura.md) | Aplicaciones, módulos, API, persistencia y flujo de compra |
| [PRD](PRD.md) | Producto, alcance, requisitos y límites de la demo |
| [Lógica de negocio](logica-negocio.md) | Reglas implementadas y diferencias con legacy |
| [Testing](testing.md) | Comandos, cobertura, resultados previos y pruebas manuales |
| [Versionado](versionado.md) | Versiones, CI, releases y tags históricos |
| [Migración a Vercel](migration-to-vercel.md) | Runbook técnico: preparación, datos, cambio y recuperación |
| [Staging](vercel-staging-web.md) | Configuración de pruebas y recursos identificados |
| [Checklist de staging](vercel-staging-checklist.md) | Evidencias completadas y verificaciones pendientes |
| [Despliegue legacy](archive/deploy-guide-legacy.md) | Referencia histórica, no receta para reconstruir servicios |
| [Próximos pasos](../proximos-pasos.md) | Orden de ejecución futuro, riesgos y retirada legacy |

Aplicación vigente: [web](../web/README.md). Código legacy retirado; referencia en
[archivo histórico](archive/README.md) y en el snapshot Git `273271f`.
Se conservan los [changelog del cliente](archive/client-CHANGELOG.md) y
[del servidor](archive/server-CHANGELOG.md), sin reescribir releases.

## Cómo mantener esta documentación

- El **estado actual** recoge evidencia fechada; el **historial** explica cómo se llegó aquí.
- **Próximos pasos** fija prioridades; el **runbook** describe operaciones y controles.
- Código, lockfiles, scripts y workflows determinan lo implementado. Los paneles determinan
  el estado remoto. Si difieren de este snapshot, registrar la nueva evidencia.
- Una decisión aprobada no se marca como implementada hasta verificar su cambio.
- No guardar secretos, volcados, conexiones privadas ni datos personales en documentación.
- No hay un `LIMPIEZA-README.md`: su contenido está integrado en `proximos-pasos.md`.
