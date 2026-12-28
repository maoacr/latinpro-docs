---
title: 'ADR-0034: Llave Bre-B para transferencias'
description: Las deportistas pagan por transferencia a la llave Bre-B de la academia, visible en la app y configurable por el admin.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-27
- **Engram**: latinpro/payments
- **Log**: L40

## Decisión

- Los pagos (ADR-0012) son transferencias por **Bre-B**, el sistema de pagos inmediatos de Colombia, a la llave de la academia **`@3232940600`**.
- La pantalla de pagos muestra la llave con botón de copiar, el monto a pagar y la fecha límite (día 5).
- La llave es una configuración que el admin puede cambiar (Configuración › datos para la transferencia); `@3232940600` es el valor inicial.

## Consecuencias

- La app no necesita números de cuenta bancaria; el flujo de comprobante de ADR-0012 no cambia.
