---
title: Open topics
description: Architecture topics still to be discussed and decided.
sidebar:
  order: 2
---

Each topic moves out of this list once it has an accepted ADR.

## Decided

- [x] **Identity and accounts**: ADR-0005, 0006, 0007, 0015.
- [x] **Domain (phase 1)**: ADR-0008, 0009, 0010, 0013, 0022, 0023.
- [x] **Payments**: ADR-0012, 0013.
- [x] **Files**: ADR-0014.
- [x] **Backend, framework, deploys, environments**: ADR-0016, 0017, 0018, 0019, 0020.
- [x] **Privacy and consent**: ADR-0011, 0021, 0022.
- [x] **UI library and design system**: ADR-0024.
- [x] **Quality**: ADR-0025.
- [x] **Accessibility**: ADR-0026.
- [x] **Offline**: ADR-0027.
- [x] **Scheduled jobs**: ADR-0028.
- [x] **SEO**: ADR-0029.

## Open (phase 1)

- [x] `pwa` repository remote: `https://github.com/maoacr/latinpro-pwa.git`.
- [ ] Pricing of a personalized quantity that matches no bundle (ADR-0013).
- [ ] Deactivating a coach who still has groups: block it until they are reassigned, or let the admin reassign them in the same step (L63).
- [ ] Whether a schedule clash should block saving a group; today it only warns (ADR-0010, L63).
- [ ] Coach profile screen for the admin: it has no design yet (ADR-0030, L63).
- [ ] First login after the month she joined: the classes of that first month are not charged automatically; today the admin charges them by hand, and only for the current month (ADR-0037, L64).
- [ ] Due date of a first-month charge: it has none in the ADRs; today it shows as Vencido only once its month ends (ADR-0037, L64).
- [ ] Holidays: the schedule does not know them, so the first-month charge counts those classes and the admin adjusts it (ADR-0010, ADR-0037, L64).
- [ ] Personalized classes in a prorated first month: today they start with the full plan, the next month (ADR-0037, L64).

## Phase 2

- [ ] Tournaments, events, registrations, age categories, cheerleading rules (ADR-0023).
