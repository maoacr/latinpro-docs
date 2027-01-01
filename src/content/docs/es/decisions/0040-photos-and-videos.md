---
title: 'ADR-0040: Permiso para publicar fotos y videos'
description: Un sí o un no aparte de los términos, que firma el acudiente de una menor, se puede dejar para después y se puede retirar cuando quiera; sin respuesta es un no, y el admin ve a quién no puede publicar la academia.
---

- **Estado**: Aceptado, construido
- **Fecha**: 2026-12-31
- **Engram**: latinpro/image-use
- **Log**: L95, L102

## Contexto

La academia toma fotos y videos en entrenamientos y torneos, y los publica. La mayoría de las deportistas son menores.
Aceptar los términos no lo autoriza: la Ley 1581 de 2012 y el Decreto 1377 de 2013 piden una autorización previa, expresa e
informada, para cada finalidad, que da el representante legal **después de escuchar la opinión de la menor** (art. 12), y el
silencio nunca es un sí (art. 7).

## Decisión

- El permiso es **un documento legal propio**, con versiones como los términos (ADR-0021), y nunca se acepta junto con ellos. Son dos textos: uno para el acudiente de una menor (`image_use_minor`) y otro para una adulta (`image_use_adult`), así la constancia solo tiene el que se firmó.
- Se pregunta **después de los términos, con un sí y un no del mismo tamaño y ninguno elegido de antes**. Los dos la dejan entrar, y ella entrena igual.
- **Sin respuesta es un no.** También lo es una respuesta a un texto anterior.
- **Una menor:** el sí necesita al acudiente que aceptó los términos, la declaración de ser su representante legal, y que se haya escuchado a la deportista. **Un no no necesita nada.** Una adulta responde y firma por sí misma.
- **El sí se firma** (log L95): dibujando en un espacio blanco con el dedo, un lápiz o el mouse, o con una imagen de la firma. Una opción marcada sin firma no es un sí.
- **Firmar nunca bloquea a nadie.** Quien lo deja para después usa la app, y el permiso espera en "Documentos" hasta que lo firmen o digan que no.
- **Se cambia o se retira cuando quieran** en "Documentos", el único lugar para eso después del primer ingreso. Cada respuesta queda, con su fecha, versión, IP y dispositivo, y cuenta la última.
- **El admin lee y nunca responde por nadie.**

## Cómo se construyó

- **Cuándo se pregunta:** en el primer ingreso, justo después de los términos; y en la siguiente visita, a quien ya usa la app o respondió una versión anterior.
- **"Responder después"** y "Firmar después" siguen sin respuesta, porque el acudiente puede no estar ahí. No se vuelve a preguntar por el mismo texto: desde ahí es un pendiente más en "Documentos", y también cuenta en "Inicio", en "Mi cuenta" y en lo que el admin ve de sus documentos. Es de la app, así que nadie lo edita ni lo quita de la lista.
- **Otro acudiente principal (log L102):** la respuesta del anterior deja de contar cuando el nuevo acepta los términos, aunque el texto sea el mismo, y se le pregunta al nuevo. Mientras no responda es un no: el perfil dice "Fotos: sin permiso". Las respuestas anteriores quedan.
- **Al cumplir 18:** el sí del acudiente deja de contar ese día, por su fecha de nacimiento. Ella responde cuando el admin cambia su marca de menor. Hasta entonces nadie puede decir que sí, porque ella escribe su propia fecha de nacimiento y eso no puede dejar decidir a una menor.
- **Una menor con los términos aceptados sin acudiente** (se registró por error como adulta) no puede tener un sí hasta que un acudiente los acepte.
- **El admin lo ve** como "Fotos: con permiso" o "Fotos: sin permiso" en el encabezado de cada perfil, con cada respuesta en "Términos"; y la lista de deportistas tiene un filtro, donde "Sin permiso" incluye a quien no ha respondido. **"Permiso retirado"** marca un no después de un sí, porque puede haber algo que quitar.
- **El espacio para firmar** va de lado a lado en un celular y hasta 512 px en pantallas más grandes, siempre blanco. La página no se mueve mientras firma, girar el celular conserva los trazos, y se puede borrar. Un punto o una línea corta se rechazan. La imagen es también la forma de firmar para quien no puede dibujar (ADR-0026).
- **La imagen:** JPG, PNG o WebP de hasta 20 MB, también desde un iPhone. El navegador la reduce, y el servidor la revisa, rechaza una vacía y la rehace como WebP sin metadatos (ADR-0014).
- **Qué se guarda con una firma:** la versión del texto, nombre, documento y parentesco de quien firma, nombre y documento de la deportista, fecha y hora, dirección IP, dispositivo, si se dibujó o se cargó, y un SHA-256 de todo eso con la imagen. La pantalla lo dice antes de firmar. Después nadie lo cambia, y un cambio hecho en la base de datos se nota en la constancia.
- **La constancia** es un PDF con el texto, los datos y la firma. La abren la cuenta de la deportista y los admins. Se conserva después de retirar el permiso, con la fecha, y no dice cuánto vale ante la ley.
- **La firma es un archivo de su propio bucket privado** (`image-signatures`), donde solo escribe el servidor. La leen la cuenta que firmó y los admins; los entrenadores no. Firma una sola respuesta y nada más.
- **Los entrenadores no lo ven**, y no se les pregunta por su propia imagen. Los dos son [temas abiertos](/es/project/open-topics/).
- Las reglas viven en la base de datos: `image_authorizations` solo crece, su trigger escribe quién y cuándo, e `image_use_state()` dice qué cuenta.

## Consecuencias

- **La app no puede probar quién responde.** La cuenta es de la deportista y el acudiente no tiene una (ADR-0006), así que la deportista podría firmar por su acudiente. El dueño decidió no añadir un código al correo del acudiente (log L95). Si la firma basta lo dice el abogado.
- **El texto es provisional**, como los términos: publicar el revisado es una versión nueva de cada uno, y todas responden y firman otra vez.
- **Un solo permiso cubre redes sociales, página web y publicidad.** Si el abogado pide uno aparte para la publicidad, es otro documento de la misma clase de tabla.
- **Cuánto se conserva:** las respuestas y sus firmas quedan mientras exista la cuenta, también si ella está retirada, y se van con ella, como las aceptaciones. La tarea de cada hora borra los archivos que sobren (ADR-0028). Qué hay que conservar después como prueba lo dice el abogado.
- La app no sabe qué fotos están publicadas: quitarlas lo hace la academia.
- Ningún artboard lo cubre: reutiliza la hoja de los términos, las opciones de "elegir plan" y las tarjetas de la ficha (ADR-0030).
