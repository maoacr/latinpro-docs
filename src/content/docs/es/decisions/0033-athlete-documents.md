---
title: 'ADR-0033: Módulo de documentos'
description: El admin decide qué documentos pide la academia a las deportistas y a los entrenadores; cada persona ve cuáles tiene pendientes y entrega un archivo por cada uno; el admin puede subir o eliminar cualquiera, siempre con confirmación.
---

- **Estado**: Aceptado, construido
- **Fecha**: 2026-12-27
- **Engram**: latinpro/file-storage
- **Log**: L39, L45, L46, L69, L87, L88, L90, L91, L95

## Decisión

- El admin lleva **la lista de documentos solicitados**, una para las deportistas y otra para los entrenadores. Nadie escribe el nombre de un documento ni sube algo fuera de la lista (log L88, reemplaza los nombres libres de L87).
- Cada deportista y cada entrenador ve **lo que pide la academia, pendiente o entregado**, y lo entrega ahí.
- **Nunca hay más de un archivo** para el mismo documento de una persona. Uno nuevo reemplaza al anterior.
- Ella puede eliminar los suyos, con confirmación, y los documentos no vencen (log L45).
- La entrenadora **lee** los documentos de las deportistas de sus grupos y no cambia ninguno (ADR-0036, log L69). **Los suyos son solo para ella y los admins** (log L88).
- El admin puede **subir** un documento solicitado a cualquier deportista o entrenador y **eliminar** un documento, todos los de una persona, o todos los de todas las deportistas o de todos los entrenadores.
- **Toda** subida que reemplace y todo borrado pide confirmación; borrar todos los documentos de una persona o de todas es una acción destructiva que se confirma escribiendo.

## Consecuencias

- Almacenamiento, compresión y retención siguen ADR-0014 (se borran de inmediato cuando pasa a "Retirada"; se conservan mientras está "Inactiva", log L46).
- Cada subida y borrado queda auditado (quién, qué, cuándo); los borrados masivos registran la cantidad.
- RLS: cada persona solo lee, sube y elimina sus propios documentos; el admin gestiona todos; la entrenadora también lee los de sus deportistas activas.

## Cómo quedó construido (logs L87 y L88)

- **Dónde:** la deportista y el entrenador entran desde "Documentos" en el menú principal en todos los tamaños, y desde "Mis documentos" en el menú de usuario y en "Mi cuenta", que dice cuántos faltan (log L90); el admin, desde la ficha de la persona, o desde "Documentos" en el menú, que tiene las dos listas y todos los archivos entregados, con búsqueda por persona, documento y fecha; la entrenadora lee los de su deportista en "Resumen".
- **El permiso de fotos y videos** va primero en la lista de una deportista, pendiente hasta que lo firmen o digan que no. Cuenta con los demás, es de la app y no se edita, ni se borra, ni se quita (ADR-0040, log L95).
- **El "Inicio" de la deportista** dice cuántos faltan, solo mientras falte alguno (log L95).
- **Un archivo por documento es una regla de la base de datos** (`documents_one_per_request`), así que dos subidas a la vez no pueden dejar dos. La segunda pregunta si reemplaza.
- **Reemplazar nunca pierde el archivo anterior:** se borra solo después de guardar el nuevo.
- **Un nombre no se repite** en una lista, sin mirar mayúsculas. Corregirlo lo cambia para todos.
- **"Dejar de pedir"** saca un documento de los pendientes. Los archivos ya entregados se conservan, visibles para su dueña y el admin con la marca "Ya no se pide", y se pueden eliminar pero no reemplazar. "Volver a pedir" lo trae de vuelta con sus archivos. Un documento solicitado nunca se borra.
- **Hay dos estados,** "Pendiente" y "Entregado". Nadie aprueba un documento: si un admin no acepta un archivo, lo elimina y vuelve a quedar pendiente.
- **El admin ve "Entregado por 12 de 40 deportistas"** en cada documento de la lista, y lo que le falta a una persona en su ficha. Solo cuentan las personas activas.
- **A quien le falta entregar un documento se le avisa** cuando se pide, en el celular y en "Notificaciones" (ADR-0039, L91).
- **PDF o foto,** de hasta 10 MB antes de que el servidor lo aligere (ADR-0014). Un documento de dos caras va en un solo PDF, o como dos documentos de la lista.
- **"Subido por la academia"** marca lo que subió un admin. Su dueña también puede eliminarlo, como cualquier documento suyo.
- **Borrar muchos es todo o nada,** y dice cuántos antes de la palabra "ELIMINAR". Si la cantidad cambió mientras tanto, no se borra nada. Por eso no se usa el artboard con una parte por reintentar.
- **Retirar a una deportista** borra sus documentos en la misma transacción. No recibe nuevos hasta que se reactive.
- **"Dar de baja" conserva los documentos de un entrenador,** como el resto de su historial (ADR-0036). Solo los admins los ven, y los pueden eliminar. Eliminar su cuenta los borra.
- **La auditoría** registra los cambios de las listas, subir, reemplazar y eliminar uno con su nombre, y eliminar muchos solo con la cantidad.
- No se usan los artboards con documentos que vencen o que esperan una firma: ADR-0036 dejó ambos por fuera. Las listas del admin no tienen artboard: usan las filas y el formulario de las llaves Bre-B.
