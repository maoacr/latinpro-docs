---
title: 'ADR-0009: Training modalities, levels, and class packages'
description: Competitive and recreational modalities, Prelevel and levels 1-5, monthly packages, and personalized classes.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L9, L10, L52, L57, L65, L84, L93, L98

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
Unused classes are **lost when the month closes** (no carry-over). The one exception is a personalized class that the academy cancels (ADR-0037, log L52).
Today the app deactivates a package instead of deleting it: it is no longer offered, and who already has it keeps it.

**Personalized classes (Personalizados).** Exclusive one-to-one classes between a coach and an athlete,
with very specific goals, charged on top of the monthly base package.

- An athlete can be billed any number of personalized classes per month.
- Single personalized class price: initial value 45,000, configurable by the admin.
- The admin can CRUD personalized-class bundles; larger bundles may have a better unit price. A quantity with no bundle of exactly that size costs the unit price × quantity (ADR-0037, log L57).
- **"Paquetes" has both (log L93):** the monthly packages and, below, the price of a class and its bundles. The admin changes the price and creates, edits, activates and deactivates bundles; none is deleted, as with the monthly ones.
- **An active bundle always costs less than its classes one by one (L93).** A price that breaks this is refused, on the bundle and on the price of a class. A bundle has 2 to 99 classes, which is what an athlete can choose, and a class costs up to 1,000,000.
- **From when a new price counts (L93):** the charges created after saving it. The next monthly ones are created on day 1 (ADR-0037). The athletes who will pay another total are told (ADR-0039, L98).

**Prices.** The price is frozen on the charge at purchase time. Editing a package or price never changes past charges.

The currency is COP (ADR-0011, log L11).
