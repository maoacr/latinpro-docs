---
title: 'ADR-0033: Módulo de documentos de la deportista'
description: La deportista sube sus PDF y fotos, con el nombre que quiera, desde la sección "Documentos" de su perfil; el admin puede subir o eliminar uno, todos los de una deportista o los de todas, siempre con confirmación.
---

- **Estado**: Aceptado, construido
- **Fecha**: 2026-12-27
- **Engram**: latinpro/file-storage
- **Log**: L39, L45, L46, L69, L87

## Decisión

- Cada perfil de deportista tiene una sección **"Documentos"**. La deportista sube ahí sus documentos.
- Ella puede eliminar los suyos, con confirmación, y los documentos no vencen (log L45).
- Un documento tiene **nombre libre**, escrito por quien lo sube. No hay lista de tipos (log L87).
- La entrenadora **lee** los documentos de las deportistas de sus grupos y no cambia ninguno (ADR-0036, log L69).
- El admin puede **subir** documentos a cualquier deportista y **eliminar** un documento, todos los de una deportista o todos los de todas las deportistas.
- **Toda** subida que reemplace y todo borrado pide confirmación; borrar todos los documentos de una deportista o de todas es una acción destructiva que se confirma escribiendo.

## Consecuencias

- Almacenamiento, compresión y retención siguen ADR-0014 (se borran de inmediato cuando pasa a "Retirada"; se conservan mientras está "Inactiva", log L46).
- Cada subida y borrado queda auditado (quién, qué, cuándo); los borrados masivos registran la cantidad.
- RLS: la deportista solo lee, sube y elimina sus propios documentos; el admin gestiona todos; la entrenadora lee los de sus deportistas activas.

## Cómo quedó construido (log L87)

- **Dónde:** la deportista entra desde "Mi cuenta"; el admin, desde la pestaña "Documentos" de la ficha, o desde "Documentos" en el menú, que lista los de todas y busca por deportista, nombre y fecha; la entrenadora, desde "Resumen" de su deportista.
- **PDF o foto,** de hasta 10 MB antes de que el servidor lo aligere (ADR-0014).
- **Dos documentos de una deportista nunca comparten nombre,** sin mirar mayúsculas. Subir uno con un nombre ya usado pregunta primero, y entonces lo reemplaza.
- **"Subido por la academia"** marca lo que subió un admin. La deportista también puede eliminarlo, como cualquier documento suyo.
- **Borrar muchos es todo o nada,** y dice cuántos antes de la palabra "ELIMINAR". Si la cantidad cambió mientras tanto, no se borra nada. Por eso no se usa el artboard con una parte por reintentar.
- **Retirar a una deportista** borra sus documentos en la misma transacción. No recibe nuevos hasta que se reactive.
- **La auditoría** registra subir, reemplazar y eliminar uno con su nombre, y eliminar muchos solo con la cantidad.
- No se usan los artboards con documentos que vencen o que esperan una firma: ADR-0036 dejó ambos por fuera.
