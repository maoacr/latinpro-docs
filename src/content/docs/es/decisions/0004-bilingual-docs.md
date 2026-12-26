---
title: 'ADR-0004: Documentación bilingüe (inglés y español)'
description: El sitio de docs se publica en inglés (raíz) y en español (/es/).
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/kickoff

## Contexto

Los artefactos técnicos van en inglés por defecto, mientras que el dueño y el equipo de la academia trabajan en español.

## Decisión

Usar i18n de Starlight con inglés como locale raíz y español en `/es/`. Cada página existe en ambos
locales con la misma ruta (`src/content/docs/<ruta>` y `src/content/docs/es/<ruta>`).

## Consecuencias

- Cada cambio actualiza ambos locales en el mismo commit.
- Las citas textuales del registro de requerimientos quedan en el idioma original del dueño en ambos locales.
- Una página que falte en un locale cae al inglés, pero eso se trata como un defecto de sincronización.
