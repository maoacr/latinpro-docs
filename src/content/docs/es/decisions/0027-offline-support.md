---
title: 'ADR-0027: Soporte sin conexión'
description: Los últimos datos vistos se pueden leer sin conexión; entrenadores y admins pueden marcar asistencia sin conexión.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L28

## Decisión

- **Lectura sin conexión**: deportistas y personal pueden leer los últimos datos vistos (próximas clases, estado del plan) desde la caché del service worker.
- **Asistencia sin conexión**: entrenadores y admins pueden marcar asistencia sin conexión. Los registros se encolan en IndexedDB con UUID generados en el cliente y se sincronizan de forma idempotente cuando vuelve la conexión.
- Las demás acciones (pagos, comprobantes, cambios de plan) requieren conexión.

## Consecuencias

- Los conflictos se resuelven con la última escritura por deportista y clase (last-write-wins), y cada cambio queda auditado.
- La UI muestra con claridad el estado de sincronización pendiente.
- La sincronización debe estar cubierta por pruebas end-to-end.
