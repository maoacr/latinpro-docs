---
title: 'ADR-0037: Pagos manuales, créditos de personalizados y cobro mensual'
description: El admin puede confirmar un pago sin comprobante con advertencia y auditoría; solo el admin cancela clases de grupo y una cancelación de la academia devuelve el crédito; el cobro del mes se genera el día 1.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-28
- **Engram**: latinpro/payments
- **Log**: L51, L52, L57, L58, L59, L61, L64, L70, L75, L93, L94, L98

## Decisión

**Pago manual.** El admin puede registrar un pago sin comprobante (por ejemplo en efectivo). El pago queda marcado como **manual**, la UI muestra
una advertencia visible de que no se recibió el comprobante de la deportista, y la auditoría registra quién lo registró, cuándo y por qué. La advertencia dice: "Vas a confirmar este pago sin comprobante de la deportista. Quedará registrado quién lo confirmó y el motivo." (log L61).

**Créditos de personalizados.**

- Solo el **admin** puede cancelar una clase de grupo, con **motivo obligatorio** que queda registrado. Una personalizada la cancela el admin, con un motivo, o la deportista hasta 24 horas antes (ADR-0038, log L75).
- Cuando cancela el admin, vuelve el crédito de cada clase personalizada afectada, y se notifica a cada deportista afectada (Web Push y centro de notificaciones).
- Una clase perdida por inasistencia de la deportista **no** devuelve el crédito. Una clase de grupo a la que falta también gasta una del mes (log L70, ADR-0013).
- Contadores: compradas = agendadas + disponibles; tomadas = clases realizadas con asistencia registrada.

**Cobro mensual.** El día 1 de cada mes el sistema genera el cobro de cada deportista con su plan vigente (paquete + cantidad de personalizados), con el precio congelado (ADR-0009).

- **Arrastre (L52):** un crédito devuelto porque el admin canceló la clase puede reagendarse en el mismo mes o en el mes siguiente (excepción a ADR-0009, que aplica a clases sin usar). Los créditos sin usar por cualquier otro motivo se pierden al cerrar el mes.

## Primer mes (log L58, L59, L64)

- **Primer mes proporcional automático (L59, precisa L58):** para una deportista que entra después de la ventana de pago, el admin define disciplina, modalidad, nivel y **grupo** en el alta. Cuando ella elige su paquete en el primer ingreso, el sistema crea el cobro del primer mes: precio del paquete ÷ clases del paquete por mes × clases que quedan en el horario de su grupo desde su fecha de ingreso hasta fin de mes (con tope en las clases del paquete). Su paquete rige completo desde el mes siguiente. El admin puede ajustar las clases o el valor calculados con motivo obligatorio (auditado).
  - **Fecha de ingreso (L64):** el día en que el admin la pone en un grupo de esa disciplina, modalidad y nivel. Cuenta esa fecha, aunque ella entre a la app días después.
  - **Ingresó en los días de pago y entró a la app después (L64):** paga el paquete completo de ese mes, como dice L58.
  - **Valor (L64):** se redondea una sola vez al peso más cercano. El cobro conserva el precio, las clases y el grupo de ese momento; un cambio de plan posterior no lo toca.
  - **Ajuste (L64):** solo mientras el pago está Pendiente. Cada corrección conserva las clases y el valor de antes y de después, el motivo y quién la hizo; la deportista ve el valor nuevo, no el motivo.
  - **Primer ingreso a la app en un mes posterior (L64, dueño):** el mes en que ingresó se cobra igual: el paquete completo si ingresó en los días de pago; si no, las clases que quedaban. Es un cobro aparte y no reemplaza la regla del mes en curso (L58). Solo se cobra ese mes; los meses completos entre el ingreso y la elección del plan no se cobran. Si ella ya tiene algún cobro, no se agrega nada.
  - **Fecha límite (L64, dueño):** el cobro del primer mes vence 5 días después de crearse, contados en Bogotá, aunque esa fecha caiga en el mes siguiente. Desde ahí aparece como Vencido.
  - **Sin cobro automático (L64):** si no tiene grupo o si no quedaban clases. El admin puede crear a mano el cobro del primer mes (L58) desde la pestaña Pagos de ella, para el mes en curso.
- **Ingreso del día 1 al 5 (L58):** paga el paquete completo de ese mes (el día final es 5 por defecto y el admin lo cambia para los meses que vienen, ADR-0036; cada mes se juzga con el suyo, también si ella ingresa después). Su primer plan aplica al mes en curso y el cobro se genera en el momento.
- **Cobro escrito por el admin (L58):** clases que le quedan, grupo y valor, a mano. Desde L59 es solo para los casos sin cobro automático. La deportista lo ve como pendiente. Desde el mes siguiente todo sigue el flujo normal.

## Resuelto (log L57)

- Precio de personalizados: precio unitario × cantidad, salvo que exista un paquete activo con exactamente esa cantidad (entonces, el precio del paquete). Antes de guardar un precio que cambia lo que alguien paga, el admin ve a cuántas deportistas y de cuánto a cuánto, y confirma (log L93). La app les avisa a esas deportistas (ADR-0039, L98).
- Primer plan elegido a mitad de mes: el paquete rige, y se cobra, desde el día 1 del mes siguiente. L58 y L59 agregaron el cobro del mes en que ingresa (arriba).
- Las deportistas inactivas o retiradas no reciben cobro el día 1.
- Los créditos de personalizados comprados quedan disponibles solo cuando el pago está Confirmado.
- El pago manual también se permite cuando ya hay un comprobante "Por confirmar".
- Límites de tamaño (configurables por el admin): comprobantes 5 MB, documentos 10 MB.
- Un crédito devuelto por cancelación del admin cuenta desde el mes de la clase cancelada (ese mes o el siguiente).
