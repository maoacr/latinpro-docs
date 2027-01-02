---
title: Temas abiertos
description: Temas de arquitectura que faltan discutir y decidir.
sidebar:
  order: 2
---

Cada tema sale de esta lista cuando tiene un ADR aceptado.

## Decidido

- [x] **Identidad y cuentas**: ADR-0005, 0006, 0007, 0015.
- [x] **Dominio (fase 1)**: ADR-0008, 0009, 0010, 0013, 0022, 0023, 0036, 0038.
- [x] **Pagos**: ADR-0012, 0013, 0034, 0037.
- [x] **Avisos**: ADR-0010, 0039.
- [x] **Archivos**: ADR-0014, 0033.
- [x] **Backend, framework, deploys, entornos**: ADR-0016, 0017, 0018, 0019, 0020, 0032.
- [x] **Privacidad y autorización**: ADR-0011, 0021, 0022, 0040.
- [x] **Librería de UI y sistema de diseño**: ADR-0024, 0030, 0031, 0036.
- [x] **Calidad**: ADR-0025.
- [x] **Accesibilidad**: ADR-0026.
- [x] **Offline**: ADR-0027.
- [x] **Velocidad y caché**: ADR-0041.
- [x] **Tareas programadas**: ADR-0028.
- [x] **SEO**: ADR-0029.

## Antes de abrir al público

Producción funciona y sigue cerrada hasta resolver esto (L62).

- [ ] **Textos legales:** los revisa un abogado, y la app muestra los definitivos en vez del provisional, también en el permiso de fotos y videos (ADR-0021, ADR-0040).
- [ ] **Contraseñas propias:** el dueño respondió "Todavía no" (L85). Hasta entonces la contraseña es el documento (ADR-0007).
- [ ] **Acudiente:** nada comprueba que quien acepta los términos sea el acudiente; solo lo declara (ADR-0021). El abogado dice si basta la firma del permiso de fotos y videos, y cuánto tiempo se conserva (ADR-0040, L95).
- [ ] **Plan de Vercel:** la app necesita un plan para uso comercial antes de abrir (ADR-0017).
- [ ] **Datos reales de la academia:** el dueño dirá cuándo cargarlos (L85).

## Abierto (fase 1)

- [ ] Si Recreativo sigue como un solo grupo sin niveles, o también se divide en niveles 2 a 5 (ADR-0009, L65).
- [ ] Si el admin puede asignarle un paquete a una deportista; hoy solo lo elige ella, y el admin lo ve (ADR-0013, L73).
- [ ] Cuánto tiempo se conservan los documentos de un entrenador que se fue; hoy, hasta que un admin los borre (ADR-0014, ADR-0033, L88).
- [ ] Si se suben los 10 MB de un documento: un escaneo de varias páginas en la mejor calidad de un celular puede pesar más, y se rechaza aunque quedaría guardado en menos de 2 MB (ADR-0014, ADR-0033, L87).
- [ ] Si nivel 1 novato y avanzado comparten paquetes y precios; hoy sí (ADR-0009, L65).
- [ ] Si porras sale en la fase 1 con sus propios paquetes; la app ya lo permite (ADR-0008, ADR-0023, L65).
- [ ] Ficha del entrenador para el admin: todavía no tiene diseño (ADR-0030, L63).
- [ ] Meses entre el ingreso y la elección del plan: la app no los cobra, ni el mes en curso si ella elige después de los días de pago; hoy el admin solo puede cobrar a mano el mes en curso (ADR-0037, L64).
- [ ] Los cierres y el cobro del primer mes: los días cerrados no se restan de sus clases, así que el admin lo ajusta (ADR-0037, ADR-0038, L64).
- [ ] Avisos: si el entrenador también recibe recordatorios de clase, si se avisa que un grupo cambia de entrenador, y cuánto tiempo se guardan (ADR-0039).
- [ ] Si la app también ofrece los avisos del celular justo después de subir un comprobante, cuando ella espera una respuesta. Hoy los ofrece en el primer ingreso y en "Inicio". El equipo lo recomienda (ADR-0039, L108).
- [ ] Si los admins reciben un aviso cuando una deportista cancela su personalizada. Hoy la ven en "Personalizados", y al entrenador sí le llega. El equipo recomienda dejarlo así: no les queda nada por hacer (ADR-0038, ADR-0039, L109).
- [ ] Borrar de la base de datos las funciones de cuando la deportista elegía el entrenador (`bookable_hours()`, `book_personalized_class()`, `move_personalized_class()`), cuando la versión que agenda por fecha lleve unos días en producción (ADR-0038, L109).
- [ ] Clases personalizadas en un primer mes proporcional: hoy empiezan con el plan completo, el mes siguiente (ADR-0037, L64).
- [ ] Si se puede eliminar la cuenta de un admin. Hoy solo se da de baja, y la auditoría conserva su nombre. El equipo recomienda dejarlo así (ADR-0036, L97).
- [ ] Niveles de admin, por ejemplo uno sin pagos. Hoy todos los admins ven y cambian todo. El equipo recomienda dejarlo así hasta que alguien necesite menos (ADR-0036, L97).
- [ ] Un entrenador que también es admin: un documento tiene una sola cuenta y una cuenta un solo rol, así que hoy no puede ser las dos cosas (ADR-0006, L97).
- [ ] Si la familia puede pedir otro acudiente principal desde "Mi cuenta". Hoy se lo dice a la academia, y solo un admin inicia el cambio. El equipo recomienda dejarlo así: la academia sabe quién lo está pidiendo (ADR-0021, ADR-0035, L102).
- [ ] Si a los admins les llega un aviso cuando el nuevo acudiente principal acepta. Hoy lo ven en la ficha y en "Auditoría". El equipo recomienda dejarlo así hasta que alguien lo necesite (ADR-0021, ADR-0039, L102).
- [ ] Si el permiso de fotos del acudiente anterior sigue contando hasta que responda el nuevo. Hoy deja de contar de inmediato, que es lo más seguro. Lo debería confirmar el abogado (ADR-0040, L102).
- [ ] Una menor sin acudiente principal, porque se registró como adulta: el admin no puede pedir el cambio, y el acudiente que ella escriba en "Mi cuenta" no ha aceptado los términos (ADR-0021, ADR-0035, L102).
- [ ] Deportistas con más de dos acudientes. Hoy el límite es dos (ADR-0021, ADR-0022, L101).
- [ ] Si a la deportista le llega un aviso cuando el admin corrige su contacto, sus acudientes o su contacto de emergencia; hoy lo ve en "Mi cuenta". El equipo recomienda que sí: la protege si alguien le pide a la academia un cambio en su nombre (ADR-0036, ADR-0039, L96).
- [ ] Si el admin puede escribir datos de salud en el alta, como lo dibujó el diseño; hoy nadie lo hace antes de aceptar los términos (ADR-0021, ADR-0022, L92).
- [ ] Si una lesión que sanó hace mucho sigue contando como alerta de salud en la lista del entrenador; hoy cuenta cualquiera. El equipo recomienda dejarlo así: lo evalúa con la deportista, y la ficha dice hace cuánto fue (ADR-0036, L104).
- [ ] Si el admin puede agregar o quitar la foto de una deportista; hoy solo lo hace ella (ADR-0035, L66).
- [ ] Si las entrenadoras ven las fotos de sus deportistas; el diseño las dibuja en la lista de asistencia, y hoy no las ven (ADR-0036, L66).
- [ ] Un comprobante subido pero nunca enviado, porque el navegador se cerró a mitad: nadie lo usa, no tiene fecha y ninguna tarea lo borra. El equipo recomienda borrarlo después de un día, como los documentos sin terminar (ADR-0014, L100).
- [ ] La foto de una deportista retirada: borrarla de inmediato, como sus documentos, o conservarla; hoy se conserva (ADR-0014, L66).
- [ ] Días que tiene un entrenador para marcar o corregir una clase; hoy son 7, y el admin no tiene límite (ADR-0013, L67).
- [ ] Si una clase que nadie marcó cuenta en "Asistencias del mes"; hoy no cuenta (ADR-0013, L67).
- [ ] Si las deportistas ven su asistencia clase por clase; hoy ven solo los totales de su mes en "Inicio" (ADR-0013, L67, L68).
- [ ] Cuánto tiempo se guarda el registro de cambios: hoy, siempre. Lo debe decir quien revise los textos legales, junto con la política (ADR-0021, ADR-0036, L99).
- [ ] El motivo de un estado queda para siempre en la auditoría, y puede ser una lesión o un texto libre. También los motivos de una ausencia y de una clase cancelada. "Auditoría" no los muestra. El equipo recomienda que la auditoría deje de guardarlos: la ficha ya tiene el actual (ADR-0036, L99).
- [ ] Si el registro de cambios se puede descargar; hoy no. El equipo recomienda dejarlo así hasta que alguien lo necesite (ADR-0036, L99).
- [ ] Si los entrenadores pueden leer el número de documento de las deportistas de sus grupos; hoy la base de datos lo permite, ninguna pantalla lo muestra y también es la contraseña (ADR-0007, ADR-0036, L69).
- [ ] Si los entrenadores ven qué deportistas de sus grupos no tienen permiso de fotos; hoy no. El equipo recomienda que sí, porque son quienes graban (ADR-0040, L95).
- [ ] Si a los entrenadores también se les pide permiso por su propia imagen; hoy no. El equipo recomienda que sí, con el texto para adultos (ADR-0040, L95).
- [ ] Si la academia recibe un aviso cuando retiran un permiso de fotos, y en cuánto tiempo quita lo publicado; hoy lo ve en la lista de deportistas. El equipo recomienda el aviso (ADR-0039, ADR-0040, L95).
- [ ] Cuánto tiempo guarda un dispositivo lo que muestra sin señal. Hoy son 7 días; el equipo recomienda dejarlo así (ADR-0027, L103).
- [ ] Si los nombres de las deportistas pueden quedar en los dispositivos de entrenadores y admins, en "Asistencia" y en las personalizadas, hasta cerrar sesión o hasta que pasen 7 días. El equipo recomienda que sí: sin ellos nadie puede pasar asistencia sin señal (ADR-0027, L103).
- [ ] El servidor de la app corre en Virginia y la base de datos de producción en Oregón, y el ADR-0017 pide regiones cercanas. Hay dos caminos: pasar el servidor a Oregón, un ajuste que se puede deshacer; o crear `latin-prod` de nuevo en Virginia, que está más cerca de Colombia y es más fácil antes de cargar los datos reales. Simulado, los dos le quitan unos 50 ms a cada vista, y el segundo además abre la app antes. El equipo recomienda el servidor por ahora (ADR-0017, ADR-0018, ADR-0041, L106).
- [ ] Si la dirección de una foto dura más, para no descargarla otra vez en cada visita. Quien la tuviera podría abrir la foto durante ese tiempo. El equipo recomienda dejarlo así hasta que las fotos pesen en las listas (ADR-0035, ADR-0041, L106).
- [ ] Si volver a una vista muestra lo que había mientras se lee de nuevo. Se sentiría inmediato, y durante medio segundo podría mostrar algo viejo. El equipo recomienda no hacerlo (ADR-0041, L106).
- [x] **Tamaños y espacios**: ADR-0042.
- [ ] Si los filtros de "Deportistas" del admin quedan plegados detrás de un botón. La primera deportista empezaría unos 155 px más arriba en un celular. El equipo recomienda hacerlo (ADR-0042, L107).
- [ ] Si las listas del admin muestran cada persona en una línea en el computador, en columnas (ADR-0042, L107).
- [ ] Si una pantalla ancha muestra la lista y el detalle lado a lado. El equipo recomienda dejarlo para después de abrir (ADR-0042, L107).

## Fase 2

- [ ] Torneos, eventos, inscripciones, categorías por edad, reglas de porras (ADR-0023).
