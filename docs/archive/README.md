# Archivo del sistema legacy

Estos changelogs se conservan sin reescribir sus versiones, commits ni tags:

- [Cliente React/Vite](client-CHANGELOG.md), última versión mantenida 1.4.1.
- [API Express](server-CHANGELOG.md), última versión mantenida 1.3.0.
- [Guía histórica de despliegue](deploy-guide-legacy.md), no receta de operación actual.

El código completo y su documentación final pueden recuperarse desde el commit
`273271fafc12c1cc0392f8f8d68ef5b95ceea607`, anterior a la retirada de `client/` y `server/`.
No es necesario duplicar todo ese código en otra carpeta del proyecto.

La aplicación vigente es `web/`, publicada en https://yellow-airline-next.vercel.app/.
Las migraciones históricas siguen conservadas en `web/prisma/migrations/`.
Backups, credenciales y archivos locales privados no forman parte de este archivo ni de Git.
