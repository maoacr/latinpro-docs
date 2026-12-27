---
title: 'ADR-0026: Accesibilidad: WCAG 2.2 AA'
description: La landing y la app apuntan a WCAG 2.2 nivel AA.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L28

## Decisión

La landing y la app apuntan a **WCAG 2.2 nivel AA**.

## Consecuencias

- Se requiere: contraste de color suficiente, navegación completa con teclado, foco visible, campos de formulario y errores con etiquetas, y soporte para lectores de pantalla.
- Revisiones automáticas (axe mediante Playwright) en la CI, más revisión manual de los flujos clave.
