---
title: 'ADR-0001: Folder paraguas multi-repo'
description: Repositorios independientes bajo un folder paraguas.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/kickoff

## Contexto

El proyecto necesita una aplicación y un sitio de documentación que evolucionen y se desplieguen por separado.

## Decisión

`/latinpro` es un folder paraguas simple (no es un repositorio Git ni un monorepo). Contiene
repositorios independientes, cada uno con su propio remoto: `pwa` y `docs`. Los remotos los crea el dueño.

## Consecuencias

- Cada repositorio tiene su propio historial, CI y deploy.
- Si más adelante hace falta código compartido, requiere una decisión aparte (paquete, submódulo o migración a monorepo).
