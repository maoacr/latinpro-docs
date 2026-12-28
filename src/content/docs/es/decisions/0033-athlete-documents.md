---
title: 'ADR-0033: Módulo de documentos de la deportista'
description: La deportista sube sus PDF desde la sección "Documentos" de su perfil; el admin puede subir o eliminar uno, todos los de una deportista o los de todas, siempre con confirmación.
---

- **Estado**: Aceptado (tipos de documento pendientes)
- **Fecha**: 2026-12-27
- **Engram**: latinpro/file-storage
- **Log**: L39

## Decisión

- Cada perfil de deportista tiene una sección **"Documentos"**. La deportista sube ahí sus documentos.
- El admin puede **subir** documentos a cualquier deportista y **eliminar** un documento, todos los de una deportista o todos los de todas las deportistas.
- **Toda** subida que reemplace y todo borrado pide confirmación; borrar todos los documentos de una deportista o de todas es una acción destructiva que se confirma escribiendo.

## Consecuencias

- Almacenamiento, compresión y retención siguen ADR-0014 (se borran de inmediato al dar de baja a la deportista).
- Cada subida y borrado queda auditado (quién, qué, cuándo); los borrados masivos registran la cantidad.
- RLS: la deportista solo lee y sube sus propios documentos; el admin gestiona todos.

## Abierto

- Qué tipos de documento existen (por ejemplo apto médico, copia del documento) y si la deportista puede borrar los suyos.
