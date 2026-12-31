---
title: 'ADR-0012: Pagos manuales por transferencia y comprobante'
description: La deportista paga por transferencia y adjunta el comprobante; el admin lo confirma o lo rechaza.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/payments
- **Log**: L12, L13, L51, L60, L61, L94

## Decisión

- No hay facturación, ni facturación electrónica DIAN, ni pasarela de pago.
- La deportista paga por transferencia bancaria y adjunta el comprobante de pago en la app; el sistema notifica al admin.
- Flujo de estados del pago:
  - **Pendiente** → la deportista adjunta el comprobante → **Por confirmar** → el admin verifica → **Confirmado**.
  - El admin puede **Rechazar** un comprobante con un motivo obligatorio; el pago vuelve a **Pendiente**, la deportista ve el motivo y se reanudan los recordatorios.
- Los pagos se hacen en los primeros 5 días de cada mes; el admin puede cambiar el último día para los meses que vienen (ADR-0036). Desde el día siguiente se envían recordatorios de pago pendiente (Web Push, ADR-0010)
  con una frecuencia configurable por el admin en días y hora, hasta que se adjunte un comprobante (estado **Por confirmar**).
- La mora no tiene otra consecuencia (no se bloquean clases, no hay recargo); el admin ve los pagos vencidos en el panel.
- El sistema guarda la fecha en la que la deportista registró el pago y todos los datos relacionados:
  monto, periodo, comprobante e historial de estados (quién lo cambió y cuándo). La deportista puede agregar la fecha del pago y la referencia de la transferencia (ADR-0034, log L60).
- El admin también puede confirmar un pago sin comprobante, con una advertencia y un motivo (ADR-0037, log L51, L61).

## Consecuencias

- Los comprobantes son archivos privados: almacenamiento privado, URLs firmadas de corta duración, nunca públicos.
- Las fechas y horas usan la zona horaria `America/Bogota` (ADR-0011).
- Las UI del admin y de la deportista usan estos datos para mostrar el estado de la suscripción, las próximas clases, las clases compradas, tomadas y restantes,
  y el periodo de la suscripción, diseñadas para aportar valor sin ser redundantes ni confusas.
