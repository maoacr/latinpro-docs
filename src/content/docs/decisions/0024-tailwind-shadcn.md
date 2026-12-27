---
title: 'ADR-0024: Tailwind CSS and shadcn/ui'
description: The pwa UI uses Tailwind CSS with shadcn/ui components.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L28

## Decision

The `pwa` UI uses **Tailwind CSS** with **shadcn/ui** components, which are built on Radix primitives and copied into the repository.

## Consequences

- Accessible primitives support the accessibility target (ADR-0026).
- The landing page designed in Claude Design (ADR-0005) is implemented with Tailwind tokens.
- Design tokens (colors, typography, spacing) are defined once in the Tailwind theme.
