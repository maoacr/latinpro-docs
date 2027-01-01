---
title: 'ADR-0014: Almacenamiento, compresión y retención de archivos'
description: Los archivos viven en un bucket privado de Supabase Storage, se comprimen antes de subir y vencen según su tipo.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/file-storage
- **Log**: L15, L16, L45, L46, L57, L66, L87, L88, L94, L95, L100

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
- Los PDF tienen un tamaño máximo y una optimización liviana del lado del servidor (abajo).
- El servidor valida el tipo real y el tamaño del archivo en cada subida.

**PDF más livianos (log L87).** Lo que pesa en un PDF son casi siempre las fotos de un escaneo. El servidor reescribe solo esas imágenes: máximo
2200 píxeles en el lado largo (unos 190 puntos por pulgada en una hoja carta) y JPEG de calidad 70. El texto, las fuentes y los dibujos quedan igual.

- Medido con archivos inventados: un escaneo de 3 páginas desde el celular pasa de 11,4 MB a 0,8 MB, uno de escáner de oficina de 1,8 MB a 0,2 MB, y uno de texto digital sigue en unos pocos KB. El texto de 7 puntos se lee igual.
- Se conserva el original cuando no baja al menos 5 %, y cuando tocarlo podría dañarlo: con contraseña, con firma digital, dañado, o con colores para imprenta.
- El mismo paso recibe los **comprobantes en PDF**. Si falla, el comprobante se envía como llegó: el peso nunca impide un pago.
- Las imágenes no se vuelven a convertir en el servidor: llegan en WebP, o en JPEG desde un iPhone.

**Camino de un documento (log L87).** Una función de Vercel recibe menos de lo que puede pesar un documento, así que el navegador deja el archivo en el bucket
privado `document-inbox`, donde nadie lee. El servidor lo toma de ahí, revisa su contenido real, lo aligera y lo guarda en el bucket privado
`documents`, donde ningún navegador escribe. Un archivo se abre solo mientras exista su fila y solo para quien puede leer esa fila, con enlaces de 60 segundos.

**Retención.**

| Archivo | Retención |
| --- | --- |
| Imagen de comprobante de pago | Se borra automáticamente tras un periodo configurable por el admin (de 6 a 60 meses, 12 por defecto). Un cambio cuenta para los comprobantes que se suban desde entonces (log L94). |
| Documentos PDF de la deportista | No vencen (log L45). Se conservan mientras esté activa o "Inactiva"; se borran de inmediato cuando pasa a "Retirada" (ADR-0036, log L46). |
| Documentos de un entrenador | No vencen. Se conservan después de "Dar de baja", solo para los admins; se borran con la cuenta (ADR-0033, log L88). |
| Foto de perfil (log L66) | Se borra de inmediato al reemplazarla o quitarla. |
| Firma del permiso de fotos y videos (ADR-0040, log L95) | Se conserva mientras exista la cuenta, también después de retirar el permiso; se borra con la cuenta. |

**Fotos de perfil (log L66).** Tienen su propio bucket y nadie escribe en él desde el navegador: el servidor revisa el contenido real,
rehace el archivo sin metadatos y lo sube. Solo la dueña y los admins activos pueden abrir una foto, con enlaces de 5 minutos.

Borrar el archivo de un comprobante nunca borra el registro del pago (monto, periodo, historial de estados, quién confirmó).

**Borrado de los comprobantes vencidos (log L100).** La tarea `receipt-retention` busca cada hora los comprobantes cuya fecha ya pasó (ADR-0028).

- Cada envío guarda su propia fecha, así que un comprobante rechazado y reemplazado por otro también se borra, en su día.
- Uno que sigue "Por confirmar" nunca se borra, aunque ya pasara su fecha: espera a que el admin lo confirme o lo rechace.
- Primero se borra el archivo. La base de datos lo anota solo cuando el archivo de verdad ya no está, así que una ejecución que se corta la termina la siguiente, y ejecutarla dos veces no cambia nada.
- La deportista y el admin leen "Comprobante eliminado por antigüedad" donde estaba el comprobante. El mes, el monto, las fechas, la referencia y el historial quedan iguales. "Auditoría" dice que lo borró el sistema.
- Un comprobante borrado no se puede recuperar desde la app.

## Consecuencias

- Una tarea programada borra los comprobantes vencidos y registra cada borrado. Ninguno vence antes de 6 meses, el menor tiempo que el admin puede elegir.
- Un comprobante rechazado y reemplazado antes de que existiera esta tarea no tenía fecha propia. Se conserva 60 meses, el mayor tiempo que hay, para no borrar nada antes de tiempo.
- Una deportista retirada que vuelve tiene que subir sus documentos de nuevo (ADR-0033).
- La tarea de cada hora `document-cleanup` borra los archivos que ningún documento ni permiso usa: una subida que quedó a medias, o un borrado que no alcanzó el archivo (ADR-0028).
- Límites de tamaño: comprobantes 5 MB y documentos 10 MB (configuraciones, log L57). Cuentan antes de la optimización, porque el archivo tiene que viajar.
