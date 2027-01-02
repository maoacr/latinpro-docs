---
title: 'ADR-0031: Design system tokens and adjustments'
description: Tokens taken from the Claude Design system, with WCAG 2.2 AA fixes and alignment with earlier ADRs.
---

- **Status**: Accepted
- **Date**: 2026-12-27
- **Engram**: latinpro/design
- **Log**: L33, L34, L90, L107

## Context

The Claude Design export (ADR-0030) defines shadcn/ui tokens, a dark theme, Archivo Black (display, italic) and Inter (text).
Three color uses fail WCAG 2.2 AA (ADR-0026), and two components contradict earlier decisions.

## Decision

**Tokens** (dark theme only): background `#05070D`, card `#0A0F1E`, secondary `#0A1F6B`, primary `#0066FF` (foreground `#FFFFFF`),
accent and ring `#00E5FF` (foreground `#05070D`), award `#D9A441` (foreground `#05070D`), foreground `#F4F8FF`,
muted and border `#1B2A4A`, muted-foreground `#9FB0CC`, destructive `#C42B3B` (foreground `#FFFFFF`), radius `1rem` (cards and what is inside them, by [ADR-0042](/decisions/0042-compact-scale/)).

**Accessibility adjustments**:

| Use | Design | Adjusted | Contrast on background |
| --- | --- | --- | --- |
| Blue as text (links) | `#0066FF` (4.17) | `primary-text` `#4D94FF` | 6.71 (≥ 4.5 on card, muted, secondary too) |
| Red as text (errors) | `#C42B3B` (3.6) | `destructive-text` `#FF6B7A` | 7.32 |
| Form field borders | `#1B2A4A` (1.42) | `input` `#4A6494` | 3.40 (≥ 3 on card) |

Brand blue and red stay unchanged on buttons and fills. Card and separator borders keep the subtle `#1B2A4A`.

**Alignment with earlier ADRs**:

- The "Recordatorios por WhatsApp" switch is removed; reminders are Web Push only (ADR-0010). WhatsApp stays as a contact link on the landing.
- The PWA does not show "Torneos" in the menu of the athlete in any size until it exists; "Documentos" has its place, unlike the artboards (log L90, replaces the disabled "Próximamente").
- Example form fields follow ADR-0022 (no email field).

## Consequences

- Payment-state badge colors (success, warning) are proposals of the design; they are added only after passing contrast checks.
