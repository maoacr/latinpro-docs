---
title: 'ADR-0031: Tokens del sistema de diseño y ajustes'
description: Tokens tomados del sistema de Claude Design, con correcciones WCAG 2.2 AA y alineados con ADRs anteriores.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-27
- **Engram**: latinpro/design
- **Log**: L33, L34, L90, L107

## Contexto

El export de Claude Design (ADR-0030) define tokens de shadcn/ui, tema oscuro, Archivo Black (títulos, itálica) e Inter (texto).
Tres usos de color no cumplen WCAG 2.2 AA (ADR-0026) y dos componentes contradicen decisiones anteriores.

## Decisión

**Tokens** (solo tema oscuro): background `#05070D`, card `#0A0F1E`, secondary `#0A1F6B`, primary `#0066FF` (foreground `#FFFFFF`),
accent y ring `#00E5FF` (foreground `#05070D`), award `#D9A441` (foreground `#05070D`), foreground `#F4F8FF`,
muted y border `#1B2A4A`, muted-foreground `#9FB0CC`, destructive `#C42B3B` (foreground `#FFFFFF`), radius `1rem` (las tarjetas y lo de adentro, según el [ADR-0042](/es/decisions/0042-compact-scale/)).

**Ajustes de accesibilidad**:

| Uso | Diseño | Ajustado | Contraste sobre el fondo |
| --- | --- | --- | --- |
| Azul como texto (links) | `#0066FF` (4.17) | `primary-text` `#4D94FF` | 6.71 (≥ 4.5 también sobre card, muted, secondary) |
| Rojo como texto (errores) | `#C42B3B` (3.6) | `destructive-text` `#FF6B7A` | 7.32 |
| Bordes de campos de formulario | `#1B2A4A` (1.42) | `input` `#4A6494` | 3.40 (≥ 3 sobre card) |

El azul y el rojo de marca no cambian en botones y fondos. Los bordes de tarjetas y separadores mantienen el `#1B2A4A` sutil.

**Alineación con ADRs anteriores**:

- Se quita el interruptor "Recordatorios por WhatsApp"; los recordatorios son solo Web Push (ADR-0010). WhatsApp queda como link de contacto en la landing.
- La PWA no muestra "Torneos" en el menú de la deportista en ningún tamaño hasta que exista; "Documentos" ocupa su lugar, a diferencia de los artboards (log L90, reemplaza el "Próximamente" deshabilitado).
- Los campos de ejemplo siguen ADR-0022 (sin campo de email).

## Consecuencias

- Los colores de badges de estado de pago (éxito, pendiente) son propuestas del diseño; se agregan solo después de pasar el chequeo de contraste.
