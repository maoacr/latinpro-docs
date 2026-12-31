---
title: 'ADR-0007: ID document as permanent password'
description: The password is the user's ID document number; risk accepted by the owner, with mandatory mitigations.
---

- **Status**: Accepted (risk accepted by the owner)
- **Date**: 2026-12-26
- **Engram**: latinpro/auth-provisioning
- **Log**: L5, L6, L48, L85, L86

## Context

The owner wants credentials that need no handover beyond the username. ID document numbers are
guessable by anyone who knows the athlete (classmates, coaches, printed lists), and most athletes are minors.

## Decision

The password is the user's ID document number and is permanent; athletes cannot change it for now.

Mandatory mitigations:

- Passwords are stored only as a slow one-way hash (Argon2id or bcrypt); never in plain text, logs, or responses after creation.
- Login rate limiting per username and per IP, with temporary lockout after repeated failures: **5 failures per username** and **30 failures per IP** within **15 minutes** (L48; per-IP is higher because athletes share the academy Wi-Fi).
- Failed and successful logins are audited.

## Correcting the document (log L86)

Only the admin does it, from the page of the athlete or the coach, and confirms it after reading what changes:

| | New number | Only the type (RC to TI) |
| --- | --- | --- |
| Password | The new number | The same |
| Open sessions | They end | They stay |
| Failed attempts | They stop counting, so a locked account opens | They keep counting |
| Username | The same | The same |

- **All or nothing.** The number is in `profiles` and its hash is in `auth.users`. One database function, `correct_document()`, writes both in one transaction, so no failure leaves one number in the profile and another as the password.
  The Auth API was the alternative: it would be two writes that can fail apart, with a repair for each failure.
- The function writes the hash as Supabase Auth does (bcrypt, cost 10). It is the only place of the app that writes a password without the Auth API; a change of hash in Supabase would have to be followed there.
- Nobody changes the document in any other way: the database also refuses it to an admin who writes straight to the table.
- The failed attempts are marked, not deleted, so the audit of the logins stays whole.
- The audit log keeps who, when, the types and whether the number changed. No number, old or new, is in the audit log or in the server logs.
- The app asks Supabase Auth in every request, so an open session ends with the next tap. A token taken out of the app would still read its own data through the API until it expires, one hour at most.

## Own passwords (log L85)

The team proposed that each person creates her own password the first time she signs in, and that the admin gives a temporary one to whoever
forgets it. The owner answered "Todavía no". Nothing changes for now, and it is reviewed before the app opens to the public (see [Open topics](/project/open-topics/)).

## Consequences

- Account takeover by someone who knows the document is an accepted, documented risk.
- An account locked by failed attempts opens again on its own after 15 minutes. Correcting the number also opens it (log L86). The admin screen to unlock it without changing anything (ADR-0036) is not built yet.
- Revisit this ADR before adding sensitive self-service features (payments by the athlete, editable personal data).
