---
title: 'ADR-0037: Pagos manuales, créditos de personalizados y cobro mensual'
description: El admin puede confirmar un pago sin comprobante con advertencia y auditoría; solo el admin cancela clases y la cancelación devuelve el crédito; el cobro del mes se genera el día 1.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-28
- **Engram**: latinpro/payments
- **Log**: L51, L52, L57

## Decisión

## Resuelto (log L57)

- Precio de personalizados: precio unitario × cantidad, salvo que exista un paquete activo con exactamente esa cantidad (entonces, el precio del paquete).
- Primer plan elegido a mitad de mes: el primer cobro es el día 1 del mes siguiente.
- Las deportistas inactivas o retiradas no reciben cobro el día 1.
- Los créditos de personalizados comprados quedan disponibles solo cuando el pago está Confirmado.
- El pago manual también se permite cuando ya hay un comprobante "Por confirmar".
- Límites de tamaño (configurables por el admin): comprobantes 5 MB, documentos 10 MB.
- Un crédito devuelto por cancelación del admin cuenta desde el mes de la clase cancelada (ese mes o el siguiente).


**Pago manual.** El admin puede registrar un pago sin comprobante (por ejemplo en efectivo). El pago queda marcado como **manual**, la UI muestra
una advertencia visible de que no se recibió el comprobante de la deportista, y la auditoría registra quién lo registró, cuándo y por qué.

**Créditos de personalizados.**

- Solo el **admin** puede cancelar una clase agendada (grupal o personalizada), con **motivo obligatorio** que queda registrado.
- Cancelar devuelve el crédito de cada clase personalizada afectada, y se notifica a cada deportista afectada (Web Push y centro de notificaciones).
- Una clase perdida por inasistencia de la deportista **no** devuelve el crédito.
- Contadores: compradas = agendadas + disponibles; tomadas = clases realizadas con asistencia registrada.

**Cobro mensual.** El día 1 de cada mes el sistema genera el cobro de cada deportista con su plan vigente (paquete + cantidad de personalizados), con el precio congelado (ADR-0009).

- **Arrastre (L52):** un crédito devuelto porque el admin canceló la clase puede reagendarse en el mismo mes o en el mes siguiente (excepción a ADR-0009, que aplica a clases sin usar). Los créditos sin usar por cualquier otro motivo se pierden al cerrar el mes.
