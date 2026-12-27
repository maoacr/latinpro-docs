---
title: 'ADR-0030: Design system from Claude Design'
description: The full design system (tokens, components, screens) comes from the owner's Claude Design project.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/design
- **Log**: L29, L30, L32

## Decision

- The owner designs the **complete design system** in Claude Design: colors, typography, components, and screens (landing and app).
- The design is handed off as a **link to the Claude Design project**: <https://claude.ai/artifact/MUMyuKapq1qwzUdhghEBhH#page-dcb81aee8d83> (mobile and desktop).
- The design is **mobile-first**: layouts are built for mobile first and enhanced for larger screens.
- It is implemented in `pwa` with Tailwind CSS and shadcn/ui (ADR-0024): tokens go into the Tailwind theme once, components adapt shadcn/ui.

## Consequences

- Claude Design is the visual source of truth; when a screen is missing, the agent proposes it following the system and the owner validates it.
- Any design that conflicts with WCAG 2.2 AA (ADR-0026) is flagged before implementation.
