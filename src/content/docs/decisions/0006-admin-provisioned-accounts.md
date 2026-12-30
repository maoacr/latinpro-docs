---
title: 'ADR-0006: Admin-provisioned accounts and username format'
description: Only the admin creates athlete and coach accounts; usernames follow a deterministic format.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/auth-provisioning
- **Log**: L5, L6, L8, L66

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
| ID document type and number | Yes (it is the password, see ADR-0007) |

The system creates the record and responds with the initial login credentials.

**Username.** `firstname + firstsurname + first letter of second surname`.

Normalization: lowercase, accents removed, `ñ` → `n`, spaces removed.
Example: María José De la Cruz Peña → `mariadelacruzp`.

**Collisions**, in order:

1. Append more letters of the second surname (`mariagomezp` → `mariagomezpe` → … → `mariagomezperez`).
2. When the letters run out, or there is no second surname, append a numeric suffix starting at 2
   (`mariagomezperez2`, `mariagomez2`).

**Changes.** For now athletes cannot change their username or password. The admin can correct the names of an athlete or a
coach; the username, already handed over, does not follow the new name (log L66).

**Minors.** The athlete uses the account. Guardians have no account.

## Consequences

- The username generator is deterministic and must be covered by tests for every collision step.
- Generation and uniqueness check must be atomic (unique constraint) to avoid races between two admins.
- Guardian notifications need a channel outside the app (to be decided with integrations).
