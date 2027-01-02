---
title: 'ADR-0030: Sistema de diseño desde Claude Design'
description: El sistema de diseño completo (tokens, componentes, pantallas) sale del proyecto del dueño en Claude Design.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/design
- **Log**: L29, L30, L32, L36, L76, L80, L81, L107

## Decisión

- El dueño diseña el **sistema de diseño completo** en Claude Design: colores, tipografía, componentes y pantallas (landing y app).
- El diseño se entrega como **link al proyecto de Claude Design**: <https://claude.ai/artifact/MUMyuKapq1qwzUdhghEBhH#page-dcb81aee8d83> (mobile y desktop).
- El diseño es **mobile-first**: los layouts se construyen primero para mobile y se amplían para pantallas grandes.
- Se implementa en `pwa` con Tailwind CSS y shadcn/ui (ADR-0024): los tokens van una sola vez al tema de Tailwind y los componentes adaptan shadcn/ui.

## Consecuencias

- Claude Design es la fuente de verdad visual. **No se inventa nada (L36):** ninguna pantalla se implementa sin su diseño; si parece faltar una, el agente se la pide al dueño. Cuando el dueño pide algo que no tiene artboard, como los cierres o la baja de un entrenador, se arma con piezas de las pantallas diseñadas y el log lo dice (L76, L80, L81).
- Cualquier diseño que choque con WCAG 2.2 AA (ADR-0026) se señala antes de implementarlo.
- Los tamaños y espacios de los artboards se reemplazan por la escala compacta del [ADR-0042](/es/decisions/0042-compact-scale/) (L107).
