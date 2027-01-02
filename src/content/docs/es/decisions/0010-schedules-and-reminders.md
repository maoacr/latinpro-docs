---
title: 'ADR-0010: Horarios de grupos y recordatorios de clases'
description: El admin configura los horarios de entrenamiento; la app recuerda las clases programadas.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L10, L11, L63, L65, L74, L76, L80, L84

## Decisión

- Desde el panel de administración, el admin configura qué grupo (disciplina y uno o más niveles) entrena qué días de la semana y a qué horas.
- La app envía recordatorios de las clases programadas, tanto grupales como personalizadas.

- La deportista agenda la fecha y la hora de sus clases personalizadas, o lo hace el admin por ella, y el admin asigna el entrenador; el horario de los grupos cabe en el de la academia (ADR-0038, log L74, L109).
- Los recordatorios llegan como **notificaciones push de la PWA** (Web Push). Qué dicen y cómo se envían está en el ADR-0039.

**Grupos (log L63).** Un grupo tiene un nombre (de 1 a 60 caracteres, no único), un entrenador activo y uno o más
horarios semanales con día (de lunes a domingo), hora de inicio y hora de fin. El grupo y sus horarios se guardan juntos o no se guarda nada.
Los horarios de un mismo grupo no se pueden cruzar. No hay salas (ADR-0036).
Cuando un entrenador se va, el admin elige en el mismo paso quién sigue con cada uno de sus grupos (ADR-0036, log L80).

**Varios niveles en un grupo (log L84, dueño).** El admin agrega todos los niveles que entrenan en ese horario, como etiquetas con una X en un solo campo: Prenivel, 1 a 5 y Recreativo,
en cualquier combinación de una misma disciplina. El horario se crea una sola vez. Porras no tiene niveles, así que no se preguntan.

- Una deportista puede estar en un grupo que tenga su nivel. Si pasa a otro nivel del mismo grupo, sigue en él: sin saltos en su asistencia y sin cobros.
- No se puede quitar un nivel mientras haya en el grupo deportistas activas que lo necesiten. El mensaje dice cuántas son, y el admin las pasa primero.
- Cada modalidad de una deportista entrena en un grupo; si tiene las dos, un mismo grupo puede servir para ambas. Pasarla a otro grupo empieza hoy, termina el anterior ayer y no cobra nada.
- Un entrenador lee los datos de las deportistas de sus grupos, no los de todas las que tienen esos niveles (ADR-0036).
- Varios grupos pueden seguir compartiendo un nivel, como novato y avanzado. Los grupos de antes conservan su nivel, y ninguno se une solo.
- Borrar un grupo borra quién estuvo en él. Una deportista que no ha elegido su primer plan pierde así su fecha de ingreso, que usa su primer cobro (ADR-0037).

**Varios grupos a la misma hora (log L65, dueño).** Es normal que un entrenador tenga varios niveles a la misma hora, así que no hay
advertencia de choque. Los grupos con la misma hora de inicio y de fin se muestran juntos, en una sola tarjeta:

- **Admin, "Grupos y horarios":** cada tarjeta separa sus grupos por entrenador, con el número de deportistas activas de cada uno. El mismo calendario tiene las personalizadas, los cierres y las horas extra de la academia, las clases canceladas y las reposiciones, semana por semana desde la actual (log L76).
- **Entrenador, "Agenda":** el mismo calendario de esta semana, solo con sus clases, sin poder editarlas.
- **Deportista, "Mis clases":** "Lista" o "Semana", con todas sus clases, solo las grupales o solo las personalizadas. Una clase de grupo abre su detalle: día y horas, entrenador y, si no se da, por qué y cuándo se repone.

## Consecuencias

- En iPhone, Web Push solo funciona si la PWA está instalada en la pantalla de inicio (iOS 16.4+).
  El onboarding tiene que guiar a la deportista para instalar la app y dar permiso de notificaciones.
- Quien niegue el permiso o no instale la app no recibe recordatorios; la app muestra las próximas clases adentro como respaldo.
- Los tutores no tienen cuenta (ADR-0006), así que no reciben recordatorios.
