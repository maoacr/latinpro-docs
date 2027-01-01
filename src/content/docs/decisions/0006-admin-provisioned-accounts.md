---
title: 'ADR-0006: Admin-provisioned accounts and username format'
description: Only the admin creates the accounts of athletes, coaches and other admins; usernames follow a deterministic format.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/auth-provisioning
- **Log**: L5, L6, L8, L50, L59, L66, L83, L86, L97

## Context

There is no self sign-up. The admin onboards athletes and coaches and hands them their credentials.

## Decision

**Registration.** The admin registers a new athlete (and, the same way, a new coach) with:

| Field | Required |
| --- | --- |
| First name | Yes |
| Second name | No |
| First surname | Yes |
| Second surname | No |
| ID document type and number | Yes (it is the password, see ADR-0007). CC or TI; RC only for an athlete (ADR-0036, log L83) |
| Discipline, modality, level and group (athletes) | No, they can be set later in her profile (log L50, L59) |

Another admin is registered with the same names and document, CC or TI (log L97). The database refuses a repeated document, so one person has one account with one role.

The system creates the record and responds with the initial login credentials.

**Username.** `firstname + firstsurname + first letter of second surname`.

Normalization: lowercase, accents removed, `ñ` → `n`, spaces removed.
Example: María José De la Cruz Peña → `mariadelacruzp`.

**Collisions**, in order:

1. Append more letters of the second surname (`mariagomezp` → `mariagomezpe` → … → `mariagomezperez`).
2. When the letters run out, or there is no second surname, append a numeric suffix starting at 2
   (`mariagomezperez2`, `mariagomez2`).

**Changes.** For now athletes cannot change their username or password. The admin can correct the names of an athlete or a
coach; the username, already handed over, does not follow the new name (log L66). The admin also corrects the type or the number of their document,
and the username stays then too (log L86). The number is the password: ADR-0007 says what changes with it. The document of an admin is corrected by another admin, never by herself (log L97).

**Minors.** The athlete uses the account. Guardians have no account.

## Consequences

- The username generator is deterministic and must be covered by tests for every collision step.
- Generation and uniqueness check must be atomic (unique constraint) to avoid races between two admins.
- Guardians get no notices of their own: what they read is what arrives at the phone where the athlete's account is (ADR-0039).
