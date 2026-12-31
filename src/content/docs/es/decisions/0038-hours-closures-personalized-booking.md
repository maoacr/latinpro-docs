---
title: 'ADR-0038: Horario de la academia, cierres y reserva de personalizadas'
description: El admin define el horario de la academia y sus cierres, que siguen todos los entrenadores; la deportista agenda sus clases personalizadas dentro de ellos cuando su pago está confirmado.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-30
- **Engram**: latinpro/domain-training-packages
- **Log**: L74, L75, L76, L79, L81, L90, L94

## Contexto

El ADR-0010 y el ADR-0013 decían que el admin agenda todas las clases personalizadas. El dueño de la academia decidió que la deportista
las agende, con el entrenador y la hora que prefiera. Para eso la app tiene que saber cuándo abre la academia, cuándo cierra
y cuándo trabaja cada entrenador.

## Decisión

### Horario de la academia

- El admin define la semana habitual: cada día tiene ninguna, una o varias franjas. Empieza con 8:00 a 12:00 y 14:00 a 20:00 todos los días.
- Un **cierre** cubre un día, varios días seguidos o algunas horas de ellos, con un motivo que leen las deportistas y los entrenadores. El admin también puede abrir **horas extra** en una fecha.
- La app propone los **festivos** de Colombia (Ley 51 de 1983 y los que se agregaron después) y el admin decide. Nunca cierra sola.
- El horario de un grupo cabe en las horas habituales: si uno queda por fuera, la app dice qué día está mal. Si después cambia el horario, los grupos que quedan por fuera se listan y siguen con su horario hasta que el admin lo cambie.

### Horario de cada entrenador

- **Por defecto un entrenador tiene todo el horario de la academia (log L81)**, desde que se crea y sin que nadie se lo cargue. No es una copia: un cierre, unas horas extra o un cambio de la semana habitual de la academia también son suyos.
- El admin le puede dar **horas propias** cuando solo trabaja algunas. Empiezan con las de la academia y luego se quedan como el admin las deje, aunque solo cuentan las horas en que la academia abre. Puede volver a seguir a la academia cuando quiera.
- El admin también puede decir que un entrenador **no da personalizadas**: no se ofrece, y la lista de entrenadores lo dice.
- En los dos primeros casos el admin puede quitar fechas en que no viene. El entrenador no aprueba nada, y las deportistas no leen el motivo de una fecha especial.
- Esas horas son solo para las personalizadas: las clases de sus grupos se descuentan solas.
- Cada entrenador lee su semana habitual y sus fechas en "Agenda › Mis horas", junto con los cierres y las horas extra de la academia (log L76).

### Agendar

- Una clase personalizada dura **1 hora** (configuración `personalized_class_minutes`). Las horas van una tras otra desde cada apertura de la academia: 8:00, 9:00…, 14:00, 15:00….
- Una hora está **libre** cuando la academia abre, el entrenador trabaja y no tiene clase de grupo ni personalizada, y la deportista tampoco. La base de datos la calcula y la revisa otra vez al guardar.
- La deportista necesita una clase del mes de esa fecha: existen cuando el pago está **Confirmado** (ADR-0037). Ve este mes y el siguiente.
- **Dos deportistas, la misma hora:** queda la primera. A la otra se le avisa y ve las horas que siguen libres.
- **Anticipación:** la deportista agenda, mueve y cancela hasta **24 horas antes** (configuración `personalized_notice_hours`), y se aplica de una vez, sin aprobación. Después solo puede el admin. El admin puede pedir más horas, nunca menos de 24 (log L94): una clase conserva el aviso con el que se agendó, o uno más corto que se ponga después.
- El **admin** puede agendar, mover y cancelar por cualquier deportista sin esa anticipación, y nunca en el pasado.
- **Motivos (L79):** cuando la academia cancela una clase o cierra, el admin elige uno de una lista: Festivo, Mantenimiento del gimnasio, Entrenador no disponible, Evento o competencia, Corte de luz o agua, Clima, Otro motivo. "Otro motivo" permite escribir un detalle, que se lee solo dentro de la app (ADR-0039). El motivo de una fecha especial de un entrenador se sigue escribiendo, porque solo lo leen los admins y el entrenador.
- Si la deportista cancela o mueve su clase, la conserva para su mismo mes. Cuando cancela la **academia**, con un motivo, la puede usar ese mes o el siguiente (ADR-0037).

### Clases de grupo que no se dan

- Al cerrar un día o cancelar una clase de un grupo, el admin elige si **se repone o no, para todas sus deportistas**.
- **Se repone:** una nueva fecha y hora para todo el grupo, con la misma duración, dentro del horario de la academia. La fecha puede esperar: la clase aparece "Por reponer". Cuenta en el mes de la clase original, también si se da en el siguiente.
- **No se repone:** no gasta nada del paquete.

### Cambios que afectan clases agendadas

Cerrar, cambiar el horario habitual, reducir las horas de un entrenador (o sacarlo de las personalizadas), mover un grupo o poner una reposición sobre una hora agendada primero
**muestra las clases afectadas** y no cambia nada hasta que el admin confirme. Entonces esas personalizadas se cancelan y se devuelven. Si
mientras tanto se agendó algo nuevo, la app pregunta otra vez. Desactivar o retirar a un entrenador o a una deportista cancela sus próximas personalizadas.
Las de un entrenador se muestran antes, junto con las que pierden quienes reciben sus grupos (log L80).

## Casos extremos

- Cerrar lo que queda de hoy no toca las clases que ya empezaron.
- Quitar un cierre devuelve sus clases de grupo, menos las de días que ya pasaron. Las personalizadas que canceló siguen canceladas, y la deportista agenda de nuevo.
- Un cierre cuya reposición ya tiene asistencia no se puede quitar.
- Un pago confirmado a fin de mes deja solo los días que quedan: las clases sin usar se siguen perdiendo al cerrar el mes (ADR-0009).
- Cambiar el horario habitual no cancela clases de grupo; un cierre sí.
- Si una deportista cambia de grupo, una personalizada que ahora se cruza con él se queda, y ella o el admin la mueven.
- Todas las horas son de America/Bogota.

## Consecuencias

- Marcar una personalizada (Asistió / No asistió) necesita señal: no hace parte de la asistencia sin conexión (ADR-0027). El entrenador tiene los mismos 7 días del ADR-0013.
- Las deportistas y los entrenadores reciben un aviso de cada cambio (ADR-0039) y lo leen, con su motivo, de primeras en "Inicio", "Mis clases" y "Agenda". El entrenador lee también la personalizada que canceló la deportista (log L90).
- El artboard "Planes personalizados" listaba planes con precio fijo; los planes viven en "Mi plan" (ADR-0013), así que la pantalla del admin muestra clases.
- El aviso se cambia en "Configuración"; la duración no tiene campo allí, a propósito (ADR-0036, log L94).
