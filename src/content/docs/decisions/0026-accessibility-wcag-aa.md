---
title: 'ADR-0026: Accessibility: WCAG 2.2 AA'
description: The landing page and the app target WCAG 2.2 level AA.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L28

## Decision

The landing page and the app target **WCAG 2.2 level AA**.

## Consequences

- Required: sufficient color contrast, full keyboard navigation, visible focus, labeled form fields and errors, and screen reader support.
- Automated checks (axe via Playwright) run in CI, plus manual review of key flows.
