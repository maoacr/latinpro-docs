---
title: 'ADR-0038: Horario de la academia, cierres y reserva de personalizadas'
description: El admin define el horario de la academia y sus cierres, que siguen todos los entrenadores; la deportista agenda el día y la hora de sus personalizadas dentro de ellos cuando su pago está confirmado, y el admin asigna el entrenador.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-30
- **Engram**: latinpro/domain-training-packages
- **Log**: L74, L75, L76, L79, L81, L90, L94, L109

## Contexto

El ADR-0010 y el ADR-0013 decían que el admin agenda todas las clases personalizadas. El dueño de la academia decidió que la deportista
las agende (log L74). Para eso la app tiene que saber cuándo abre la academia, cuándo cierra
y cuándo trabaja cada entrenador. Al principio ella también elegía el entrenador; desde el log L109 escoge el día y la hora, y el
**admin asigna el entrenador**.

## Decisión

### Horario de la academia

- El admin define la semana habitual: cada día tiene ninguna, una o varias franjas. Empieza con 8:00 a 12:00 y 14:00 a 20:00 todos los días.
- Un **cierre** cubre un día, varios días seguidos o algunas horas de ellos, con un motivo que leen las deportistas y los entrenadores. El admin también puede abrir **horas extra** en una fecha.
- La app propone los **festivos** de Colombia (Ley 51 de 1983 y los que se agregaron después) y el admin decide. Nunca cierra sola.
- El horario de un grupo cabe en las horas habituales: si uno queda por fuera, la app dice qué día está mal. Si después cambia el horario, los grupos que quedan por fuera se listan y siguen con su horario hasta que el admin lo cambie.

### Horario de cada entrenador

- **Por defecto un entrenador tiene todo el horario de la academia (log L81)**, desde que se crea y sin que nadie se lo cargue. No es una copia: un cierre, unas horas extra o un cambio de la semana habitual de la academia también son suyos.
- El admin le puede dar **horas propias** cuando solo trabaja algunas. Empiezan con las de la academia y luego se quedan como el admin las deje, aunque solo cuentan las horas en que la academia abre. Puede volver a seguir a la academia cuando quiera.
- El admin también puede decir que un entrenador **no da personalizadas**: la lista de entrenadores lo dice, y se le avisa al admin si le asigna una.
- En los dos primeros casos el admin puede quitar fechas en que no viene. El entrenador no aprueba nada, y las deportistas no leen el motivo de una fecha especial.
- Esas horas son solo para las personalizadas, y le dicen al admin quién puede dar una. No limitan lo que las deportistas pueden agendar (log L109).
- Cada entrenador lee su semana habitual y sus fechas en "Agenda › Mis horas", junto con los cierres y las horas extra de la academia (log L76).

### Agendar

- Una clase personalizada dura **1 hora** (configuración `personalized_class_minutes`). Las horas van una tras otra desde cada apertura de la academia: 8:00, 9:00…, 14:00, 15:00….
- **La deportista escoge el día y la hora (log L109)** en un calendario de este mes y el siguiente, y nunca un entrenador. Primero ve cuántas clases pagó y cuántas le faltan por agendar.
- Una hora se puede agendar cuando la academia abre, ella no tiene otra clase y hay cupo en la academia. La base de datos la calcula y la revisa otra vez al guardar. No importa si hay un entrenador libre: eso lo resuelve la academia.
- **Máximo por hora (log L109):** cuántas personalizadas da la academia a la misma hora, entre todas las deportistas (configuración `personalized_max_per_hour`, 3 al empezar, se cambia en "Configuración"). Una hora completa dice "Lleno" y ella no la puede escoger. Un admin puede pasar el máximo, después de una advertencia. Bajar el máximo no cancela lo que ya está agendado.
- **Las clases de grupo no bloquean una hora.** El calendario dice qué grupos, con sus niveles, entrenan entonces, solo para que lo sepa. Nunca tiene nombres de deportistas ni cuántas clases hay agendadas.
- La deportista necesita una clase del mes de esa fecha: existen cuando el pago está **Confirmado** (ADR-0037).
- **Dos deportistas, el último cupo:** queda la primera. A la otra se le avisa y ve las horas como están ahora.
- **Anticipación:** la deportista agenda, mueve y cancela hasta **24 horas antes** (configuración `personalized_notice_hours`), y se aplica de una vez, sin aprobación. Después solo puede el admin. El admin puede pedir más horas, nunca menos de 24 (log L94): una clase conserva el aviso con el que se agendó, o uno más corto que se ponga después.
- El **admin** puede agendar, mover y cancelar por cualquier deportista sin esa anticipación, y nunca en el pasado.
- **Motivos (L79):** cuando la academia cancela una clase o cierra, el admin elige uno de una lista: Festivo, Mantenimiento del gimnasio, Entrenador no disponible, Evento o competencia, Corte de luz o agua, Clima, Otro motivo. "Otro motivo" permite escribir un detalle, que se lee solo dentro de la app (ADR-0039). El motivo de una fecha especial de un entrenador se sigue escribiendo, porque solo lo leen los admins y el entrenador.
- Si la deportista cancela o mueve su clase, la conserva para su mismo mes. Cuando cancela la **academia**, con un motivo, la puede usar ese mes o el siguiente (ADR-0037).

### Quién da la clase

- Una clase nueva dice "Entrenador por asignar", y ella recibe un aviso cuando la academia le asigna uno o se lo cambia.
- El admin recibe un aviso de cada clase por asignar, y otro un día antes si sigue sin nadie. Cuando alguien la da, los avisos que nadie había leído se quitan. "Inicio" y "Personalizados" muestran primero las que no tienen entrenador, con la más próxima arriba.
- Para asignar, el admin ve a cada entrenador activo con lo que tiene a esa hora: libre, con clase de un grupo, o sin trabajar entonces. Son advertencias. Lo único que no se permite es **otra personalizada a la misma hora**.
- Si dos admins asignan al mismo tiempo, al segundo se le avisa y ve a quién se eligió.
- **Al mover una clase**, su entrenador se queda si está libre a la nueva hora: trabaja, y no tiene grupo ni otra personalizada. Si no, la clase vuelve a quedar por asignar y se le avisa al admin.
- **Si llega la hora y nadie fue asignado**, la clase no se cancela. El admin la sigue viendo sin entrenador, y después puede decir quién la dio y marcar la asistencia.

### Clases de grupo que no se dan

- Al cerrar un día o cancelar una clase de un grupo, el admin elige si **se repone o no, para todas sus deportistas**.
- **Se repone:** una nueva fecha y hora para todo el grupo, con la misma duración, dentro del horario de la academia. La fecha puede esperar: la clase aparece "Por reponer". Cuenta en el mes de la clase original, también si se da en el siguiente.
- **No se repone:** no gasta nada del paquete.

### Cambios que afectan clases agendadas

Cerrar, cambiar el horario habitual, reducir las horas de un entrenador (o sacarlo de las personalizadas), mover un grupo o poner una reposición sobre una hora agendada primero
**muestra las clases afectadas** y no cambia nada hasta que el admin confirme. Si mientras tanto se agendó algo nuevo, la app pregunta otra vez. Lo que pasa después depende de lo que pierde la clase:

- **La academia no abre a esa hora**, o la deportista tiene otra clase: la personalizada se cancela y se devuelve.
- **Solo su entrenador no puede**: la clase sigue a su hora y espera otro entrenador (log L109). Antes se cancelaba. Lo mismo pasa cuando un entrenador sale de la academia; en ese caso la app muestra antes las clases, junto con las que pierden quienes reciben sus grupos (log L80).

Un grupo y una personalizada que el admin asignó sabiendo que se cruzan se quedan así: solo se vuelve a preguntar por lo que cambie después.
Desactivar o retirar a una deportista cancela sus próximas personalizadas.

## Casos extremos

- Cerrar lo que queda de hoy no toca las clases que ya empezaron.
- Quitar un cierre devuelve sus clases de grupo, menos las de días que ya pasaron. Las personalizadas que canceló siguen canceladas, y la deportista agenda de nuevo.
- Un cierre cuya reposición ya tiene asistencia no se puede quitar.
- Un pago confirmado a fin de mes deja solo los días que quedan: las clases sin usar se siguen perdiendo al cerrar el mes (ADR-0009).
- Cambiar el horario habitual no cancela clases de grupo; un cierre sí.
- Si una deportista cambia de grupo, una personalizada que ahora se cruza con él se queda, y ella o el admin la mueven.
- Una clase con la asistencia marcada conserva su entrenador: para cambiarlo, primero se quita la marca.
- Todas las horas son de America/Bogota.

## Consecuencias

- Marcar una personalizada (Asistió / No asistió) necesita señal: no hace parte de la asistencia sin conexión (ADR-0027). El entrenador tiene los mismos 7 días del ADR-0013.
- Las deportistas y los entrenadores reciben un aviso de cada cambio (ADR-0039) y lo leen, con su motivo, de primeras en "Inicio", "Mis clases" y "Agenda". El entrenador lee también la personalizada que canceló la deportista (log L90).
- El artboard "Calendario" del admin dibuja el mes; el de la deportista lo sigue. Ningún artboard dibuja la lista de entrenadores para asignar: usa las filas de los otros formularios.
- El artboard "Planes personalizados" listaba planes con precio fijo; los planes viven en "Mi plan" (ADR-0013), así que la pantalla del admin muestra clases.
- El aviso y el máximo por hora se cambian en "Configuración"; la duración no tiene campo allí, a propósito (ADR-0036, log L94).
