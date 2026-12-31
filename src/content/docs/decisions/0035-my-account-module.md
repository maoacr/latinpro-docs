---
title: 'ADR-0035: "My account" module for every role'
description: Athletes, coaches and admins manage their own personal information from a "Mi cuenta" module.
---

- **Status**: Accepted
- **Date**: 2026-12-27
- **Engram**: latinpro/auth-provisioning
- **Log**: L43, L66, L77

## Decision

- Every role (athlete, coach, admin) has a **"Mi cuenta"** module to view and edit its own personal information.
- Athletes edit the fields of ADR-0022 (identity, contact, guardian, emergency, optional health) and their profile photo.
- Username and password stay read-only and managed by the academy (ADR-0006, ADR-0007).

## Consequences

- RLS: each user updates only her own profile row.
- Changing the date of birth re-checks it against the minor flag and alerts the admin on mismatch (ADR-0022).
- Edits are audited (who changed what and when).
- Built so far: the athlete's photo (log L66) and the notices of her phone (log L77). Editing her data, and "Mi cuenta" for coaches and admins, are not built yet. Meanwhile the admin sets the photo of a coach.
