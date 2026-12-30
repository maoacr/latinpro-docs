---
title: 'ADR-0008: Disciplines — artistic gymnastics first, cheerleading later'
description: Discipline is modeled from day one; gymnastics rules are implemented first.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L10, L65

## Context

The academy teaches artistic gymnastics and cheerleading (Porras). Cheerleading is just starting.
Today it is billed as a monthly class fee, and athletes can add personalized-class packages like gymnasts do.

## Decision

- `Discipline` is a first-class entity from day one (artistic gymnastics, cheerleading).
- The first implementation covers artistic gymnastics rules (ADR-0009).
- Cheerleading is planned later; its current known rule is a monthly fee plus optional personalized classes.
- **Cheerleading (L65, owner):** it is a single group, whatever the age, and has no levels. The app asks neither modality nor level for it and shows only "Porras". Its packages and groups are created like the gymnastics ones.

## Consequences

- Packages, groups, and schedules reference a discipline, so adding cheerleading rules needs no data migration.
