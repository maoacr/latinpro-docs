---
title: 'ADR-0007: ID document as permanent password'
description: The password is the user's ID document number; risk accepted by the owner, with mandatory mitigations.
---

- **Status**: Accepted (risk accepted by the owner)
- **Date**: 2026-12-26
- **Engram**: latinpro/auth-provisioning
- **Log**: L5, L6, L48, L85

## Context

The owner wants credentials that need no handover beyond the username. ID document numbers are
guessable by anyone who knows the athlete (classmates, coaches, printed lists), and most athletes are minors.

## Decision

The password is the user's ID document number and is permanent; athletes cannot change it for now.

Mandatory mitigations:

- Passwords are stored only as a slow one-way hash (Argon2id or bcrypt); never in plain text, logs, or responses after creation.
- Login rate limiting per username and per IP, with temporary lockout after repeated failures: **5 failures per username** and **30 failures per IP** within **15 minutes** (L48; per-IP is higher because athletes share the academy Wi-Fi).
- Failed and successful logins are audited.

## Own passwords (log L85)

The team proposed that each person creates her own password the first time she signs in, and that the admin gives a temporary one to whoever
forgets it. The owner answered "Todavía no". Nothing changes for now, and it is reviewed before the app opens to the public (see [Open topics](/project/open-topics/)).

## Consequences

- Account takeover by someone who knows the document is an accepted, documented risk.
- An account locked by failed attempts opens again on its own after 15 minutes. The admin screen to unlock it before (ADR-0036) is not built yet.
- Revisit this ADR before adding sensitive self-service features (payments by the athlete, editable personal data).
