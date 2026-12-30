---
title: 'ADR-0027: Soporte sin conexión'
description: Los últimos datos vistos se pueden leer sin conexión; entrenadores y admins pueden marcar asistencia sin conexión.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L28, L67

## Decisión

- **Lectura sin conexión**: deportistas y personal pueden leer los últimos datos vistos (próximas clases, estado del plan) desde la caché del service worker.
- **Asistencia sin conexión**: entrenadores y admins pueden marcar asistencia sin conexión. Los registros se encolan en IndexedDB con UUID generados en el cliente y se sincronizan de forma idempotente cuando vuelve la conexión.
- Las demás acciones (pagos, comprobantes, cambios de plan) requieren conexión.

## Consecuencias

- Los conflictos se resuelven con la última escritura por deportista y clase (last-write-wins), y cada cambio queda auditado.
- La UI muestra con claridad el estado de sincronización pendiente.
- La sincronización debe estar cubierta por pruebas end-to-end.

## Construido hasta ahora (log L67)

- La página "Asistencia" de entrenadores y admins abre sin señal en un dispositivo donde ya se abrió con señal, y sus marcas se sincronizan cuando vuelve la conexión, desde cualquier pantalla de su área. Leer las demás páginas sin conexión todavía no está construido.
- La última escritura es la última que se hizo, no la última que llegó: el servidor usa el tiempo que pasó en el dispositivo entre marcar y enviar, así que un reloj mal puesto no cambia el resultado.
- Cuando otra persona marcó después, el entrenador ve el valor final y quién lo puso.
- La copia de la página tiene nombres de deportistas, así que se borra cuando termina la sesión o se abre el login. Las marcas sin enviar se quedan hasta que la misma persona vuelva a ingresar.
