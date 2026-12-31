---
title: 'ADR-0009: Training modalities, levels, and class packages'
description: Competitive and recreational modalities, Prelevel and levels 1-5, monthly packages, and personalized classes.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L9, L10, L65, L84

## Decision

**Modalities.**

| Modality | Levels | Rules |
| --- | --- | --- |
| Competitive (Competitivo) | Prelevel (Prenivel) and 1 to 5 | Yearly level promotions; the admin can change an athlete's level at any time. |
| Recreational (Recreativo) | None | — |

An athlete can hold **both** modalities at the same time.

**Prelevel (L65, owner)** comes before level 1. **Level 1** is split into **novice** (novato) and **advanced** (avanzado), which train at
different times: they are two groups of level 1 (ADR-0010) and share its packages. Moving from novice to advanced is a change of group.

**The level belongs to the athlete, not to her group (L84).** She has one level per modality, and packages are of one level. A group can
have several (ADR-0010), but each athlete still sees and buys only the packages of hers.

**Standard monthly packages.** A package grants X classes per month. There are standard packages for
Recreational and for each Competitive level (Prelevel and 1-5). The admin creates, reads, updates, and deletes them (CRUD).
Unused classes are **lost when the month closes** (no carry-over).

**Personalized classes (Personalizados).** Exclusive one-to-one classes between a coach and an athlete,
with very specific goals, charged on top of the monthly base package.

- An athlete can be billed any number of personalized classes per month.
- Single personalized class price: initial value 45,000, configurable by the admin.
- The admin can CRUD personalized-class bundles; larger bundles may have a better unit price.

**Prices.** The price is frozen on the charge at purchase time. Editing a package or price never changes past charges.

## Open

- ~~Currency assumed to be COP~~ — resolved: COP confirmed (ADR-0011, log L11).
