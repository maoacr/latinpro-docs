---
title: 'ADR-0033: Módulo de documentos de la deportista'
description: La deportista sube sus PDF desde la sección "Documentos" de su perfil; el admin puede subir o eliminar uno, todos los de una deportista o los de todas, siempre con confirmación.
---

- **Estado**: Aceptado (tipos de documento pendientes)
- **Fecha**: 2026-12-27
- **Engram**: latinpro/file-storage
- **Log**: L39, L45, L46

## Decisión

- Cada perfil de deportista tiene una sección **"Documentos"**. La deportista sube ahí sus documentos.
- Ella puede eliminar los suyos, con confirmación, y los documentos no vencen (log L45).
- El admin puede **subir** documentos a cualquier deportista y **eliminar** un documento, todos los de una deportista o todos los de todas las deportistas.
- **Toda** subida que reemplace y todo borrado pide confirmación; borrar todos los documentos de una deportista o de todas es una acción destructiva que se confirma escribiendo.

## Consecuencias

- Almacenamiento, compresión y retención siguen ADR-0014 (se borran de inmediato cuando pasa a "Retirada"; se conservan mientras está "Inactiva", log L46).
- Cada subida y borrado queda auditado (quién, qué, cuándo); los borrados masivos registran la cantidad.
- RLS: la deportista solo lee, sube y elimina sus propios documentos; el admin gestiona todos.
- El módulo **todavía no está construido**: "Documentos" está en el menú del admin y no abre nada.

## Abierto

- Qué tipos de documento existen (por ejemplo apto médico, copia del documento). La propuesta es documentos con nombre libre, sin lista (ADR-0036).
