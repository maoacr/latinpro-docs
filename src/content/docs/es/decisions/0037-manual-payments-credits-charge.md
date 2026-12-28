---
title: 'ADR-0037: Pagos manuales, créditos de personalizados y cobro mensual'
description: El admin puede confirmar un pago sin comprobante con advertencia y auditoría; solo el admin cancela clases y la cancelación devuelve el crédito; el cobro del mes se genera el día 1.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-28
- **Engram**: latinpro/payments
- **Log**: L51

## Decisión

**Pago manual.** El admin puede registrar un pago sin comprobante (por ejemplo en efectivo). El pago queda marcado como **manual**, la UI muestra
una advertencia visible de que no se recibió el comprobante de la deportista, y la auditoría registra quién lo registró, cuándo y por qué.

**Créditos de personalizados.**

- Solo el **admin** puede cancelar una clase agendada (grupal o personalizada), con **motivo obligatorio** que queda registrado.
- Cancelar devuelve el crédito de cada clase personalizada afectada, y se notifica a cada deportista afectada (Web Push y centro de notificaciones).
- Una clase perdida por inasistencia de la deportista **no** devuelve el crédito.
- Contadores: compradas = agendadas + disponibles; tomadas = clases realizadas con asistencia registrada.

**Cobro mensual.** El día 1 de cada mes el sistema genera el cobro de cada deportista con su plan vigente (paquete + cantidad de personalizados), con el precio congelado (ADR-0009).

## Abierto

- Si un crédito devuelto cerca del cierre del mes pasa al mes siguiente o se pierde con el mes (ADR-0009 dice que las clases sin usar se pierden).
