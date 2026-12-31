---
title: 'ADR-0014: Almacenamiento, compresión y retención de archivos'
description: Los archivos viven en un bucket privado de Supabase Storage, se comprimen antes de subir y vencen según su tipo.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/file-storage
- **Log**: L15, L16, L45, L46, L57, L66

## Contexto

El sistema guarda comprobantes de pago (casi siempre imágenes) y documentos (PDF). El almacenamiento debe ser
eficiente, y los datos personales se guardan solo el tiempo necesario (Ley 1581, ADR-0011).

## Decisión

**Ubicación.** Los archivos se guardan en un **bucket privado de Supabase Storage**, nunca como blobs en la base de datos.
La base guarda solo metadatos (dueño, tipo, tamaño, checksum, fecha de subida, vencimiento). Los archivos se sirven
con URLs firmadas de corta duración.

**Compresión y conversión.**

- Las imágenes se comprimen en el navegador antes de subirlas: se convierten a WebP, se redimensionan a un tamaño máximo
  y se les quitan los metadatos EXIF (incluida la ubicación GPS).
- Los PDF tienen un tamaño máximo y una optimización liviana del lado del servidor.
- El servidor valida el tipo real y el tamaño del archivo en cada subida.

**Retención.**

| Archivo | Retención |
| --- | --- |
| Imagen de comprobante de pago | Se borra automáticamente tras un periodo configurable por el admin (por defecto 12 meses). |
| Documentos PDF de la deportista | No vencen (log L45). Se conservan mientras esté activa o "Inactiva"; se borran de inmediato cuando pasa a "Retirada" (ADR-0036, log L46). |
| Foto de perfil (log L66) | Se borra de inmediato al reemplazarla o quitarla. |

**Fotos de perfil (log L66).** Tienen su propio bucket y nadie escribe en él desde el navegador: el servidor revisa el contenido real,
rehace el archivo sin metadatos y lo sube. Solo la dueña y los admins activos pueden abrir una foto, con enlaces de 5 minutos.

Borrar el archivo de un comprobante nunca borra el registro del pago (monto, periodo, historial de estados, quién confirmó).

## Consecuencias

- Una tarea programada borra los archivos vencidos y registra cada borrado. **Todavía no está construida**: la app ya guarda cuándo vence cada comprobante, y los primeros vencen 12 meses después de subirlos.
- Una deportista retirada que vuelve tiene que subir sus documentos de nuevo. El módulo de documentos todavía no está construido (ADR-0033).
- Límites de tamaño: comprobantes 5 MB y documentos 10 MB (configuraciones, log L57).
