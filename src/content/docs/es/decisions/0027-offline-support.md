---
title: 'ADR-0027: Soporte sin conexión'
description: Los últimos datos vistos se pueden leer sin conexión; entrenadores y admins pueden marcar asistencia sin conexión.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L28, L67, L103, L106

## Decisión

- **Lectura sin conexión**: deportistas y personal pueden leer los últimos datos vistos (próximas clases, estado del plan) desde la caché del service worker.
- **Asistencia sin conexión**: entrenadores y admins pueden marcar asistencia sin conexión. Los registros se encolan en IndexedDB con UUID generados en el cliente y se sincronizan de forma idempotente cuando vuelve la conexión.
- Las demás acciones (pagos, comprobantes, cambios de plan) requieren conexión.

## Consecuencias

- Los conflictos se resuelven con la última escritura por deportista y clase (last-write-wins), y cada cambio queda auditado.
- La UI muestra con claridad el estado de sincronización pendiente.
- La sincronización debe estar cubierta por pruebas end-to-end.

## Construido hasta ahora (log L67)

- La página "Asistencia" de entrenadores y admins abre sin señal en un dispositivo donde ya se abrió con señal, y sus marcas se sincronizan cuando vuelve la conexión, desde cualquier pantalla de su área.
- La última escritura es la última que se hizo, no la última que llegó: el servidor usa el tiempo que pasó en el dispositivo entre marcar y enviar, así que un reloj mal puesto no cambia el resultado.
- Cuando otra persona marcó después, el entrenador ve el valor final y quién lo puso.
- La copia de la página tiene nombres de deportistas, así que se borra cuando termina la sesión o se abre el login. Las marcas sin enviar se quedan hasta que la misma persona vuelva a ingresar.
## Leer sin señal (log L103)

- **Una página por rol, no una copia de cada pantalla.** "Sin conexión" tiene las clases desde hoy hasta el domingo de la semana siguiente, con su estado, y para la deportista también su plan. Entrenadores y admins guardan además "Asistencia". Cualquier otra pantalla que se abra sin señal lleva allí, y dice cuál necesita conexión.
- **Cada copia dice de cuándo es.** La página dice el día y la hora de sus datos. Una pantalla que ya estaba abierta dice desde cuándo no hay señal, y que para guardar o enviar se necesita.
- **Con señal nadie lee datos viejos.** La app primero le pregunta al servidor y solo va a la copia cuando no hay respuesta: a los 5 segundos en "Asistencia" y a los 10 en las demás pantallas. Cuando vuelve la señal, una pantalla abierta pide sus datos de nuevo, y "Sin conexión" va sola a la pantalla que quería. Las copias se hacen de nuevo en cada visita con señal.
- **Lo que nunca se guarda:** valores y pagos, documentos, comprobantes, firmas, números de documento, celulares, correos y direcciones, salud, contactos de emergencia, y el motivo de un cambio o de un cierre, que puede contar una lesión. La lista de lo que se guarda es cerrada: un dato nuevo no entra solo a la copia.
- **Lo que sí queda en el dispositivo:** el nombre y el usuario de quien ingresó, nunca la contraseña; para entrenadores y admins, los nombres de las deportistas en "Asistencia" y en las personalizadas.
- **Cuándo se borra:** al cerrar sesión, también sin señal; al abrir el login; con una sesión que terminó; con una cuenta desactivada, apenas hay señal; cuando ingresa otra persona; y a los 7 días.
- **No se guarda nada antes de terminar el primer ingreso,** así que sus pasos siempre vienen del servidor.
- **Un error no reemplaza una copia buena.** Si el servidor falla a mitad de camino, queda la copia anterior.
- Un dispositivo que no tiene nada guardado muestra "Sin conexión" sin datos de nadie.
- **En iPhone** la app instalada y Safari guardan copias separadas, así que cada una se tiene que abrir una vez con señal. Safari puede borrar lo que guarda un sitio después de 7 días sin usarlo; a la app instalada no le pasa.
- **No se hace, a propósito:** enviar después pagos, comprobantes o cambios. Solo la asistencia espera la señal.

## Cuando cambia la app (log L106)

- Una copia trae su propio código, así que una de una versión anterior sigue abriendo, y se reemplaza completa en la siguiente visita con señal. Para que una anterior no abra más, sube su versión y las otras se borran.
- Una marca que espera señal dice su versión. La app siguiente lee las anteriores, y el servidor las sigue recibiendo como las envía una copia vieja. Una que no puede leer se queda en el equipo y no frena a las demás.
- Todo lo que se guarda en un equipo está en una sola lista, y una prueba falla si la app guarda algo más (ADR-0041).
