---
title: 'ADR-0024: Tailwind CSS y shadcn/ui'
description: La UI de la pwa usa Tailwind CSS con componentes de shadcn/ui.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L28

## Decisión

La UI de `pwa` usa **Tailwind CSS** con componentes de **shadcn/ui**, construidos sobre primitivas de Radix y copiados dentro del repositorio.

## Consecuencias

- Las primitivas accesibles apoyan el objetivo de accesibilidad (ADR-0026).
- La landing diseñada en Claude Design (ADR-0005) se implementa con los tokens de Tailwind.
- Los tokens de diseño (colores, tipografía, espaciado) se definen una sola vez en el tema de Tailwind.
