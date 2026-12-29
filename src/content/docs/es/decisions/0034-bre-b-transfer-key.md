---
title: 'ADR-0034: Llave Bre-B para transferencias'
description: Las deportistas pagan por transferencia a la llave Bre-B de la academia, visible en la app y configurable por el admin.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-27
- **Engram**: latinpro/payments
- **Log**: L40, L41, L42, L60, L61

## Decisión

- Los pagos (ADR-0012) son transferencias por **Bre-B**, el sistema de pagos inmediatos de Colombia, a la llave de la academia **`@3232940600`**.
- La pantalla de pagos muestra la llave junto a un **botón con ícono de copiar** (un toque la copia; el ícono cambia a un check y un toast "Llave copiada" lo confirma; nombre accesible "Copiar llave Bre-B"), además del monto a pagar y la fecha límite (día 5).
- **Varias llaves (L42):** el admin puede agregar o eliminar una o más llaves Bre-B cuando quiera (Configuración › llaves de transferencia); cada llave tiene una etiqueta opcional. Eliminar pide confirmación, y la última llave no se puede eliminar para que las deportistas siempre tengan cómo pagar. `@3232940600` es la llave inicial.
- La deportista ve todas las llaves activas, cada una con su ícono de copiar.
- **Titular (L60):** cada llave tiene un titular opcional que define el admin; si existe, se muestra con su propio botón de copiar.
- **Pantalla de pago (L60):** al subir el comprobante, fecha del pago y referencia de la transferencia son opcionales; "Contactar a la academia" abre el WhatsApp de la academia que usan la landing y el login (L61); un pago pendiente pasado el día de vencimiento se muestra como "Vencido" (solo etiqueta).

## Consecuencias

- La app no necesita números de cuenta bancaria; el flujo de comprobante de ADR-0012 no cambia.
