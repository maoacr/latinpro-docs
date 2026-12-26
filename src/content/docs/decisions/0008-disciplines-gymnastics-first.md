---
title: 'ADR-0008: Disciplines — artistic gymnastics first, cheerleading later'
description: Discipline is modeled from day one; gymnastics rules are implemented first.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L10

## Context

The academy teaches artistic gymnastics and cheerleading (Porras). Cheerleading is just starting.
Today it is billed as a monthly class fee, and athletes can add personalized-class packages like gymnasts do.

## Decision

- `Discipline` is a first-class entity from day one (artistic gymnastics, cheerleading).
- The first implementation covers artistic gymnastics rules (ADR-0009).
- Cheerleading is planned later; its current known rule is a monthly fee plus optional personalized classes.

## Consequences

- Packages, groups, and schedules reference a discipline, so adding cheerleading rules needs no data migration.
