---
title: 'ADR-0015: Supabase Auth with username login'
description: Authentication uses Supabase Auth; users log in with username and ID document through an internal email mapping.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/auth-provisioning
- **Log**: L17, L97

## Context

Supabase is already used for file storage (ADR-0014). Supabase Auth identifies users by email or phone,
while LatinPro users log in with a generated username (ADR-0006) and their ID document as password (ADR-0007).

## Decision

- Authentication uses **Supabase Auth**.
- Each account gets an internal, never-shown email derived from its username, under a domain reserved for this purpose.
  The login screen asks only for username and password; the app maps the username to the internal email.
- Accounts, also the ones of other admins, are created only by the admin, server-side with the service role (no public sign-up; sign-up disabled in Supabase).
- Roles (admin, coach, athlete) live in the application database and are enforced with Postgres Row Level Security.

## Consequences

- Supabase Auth rate limits are not enough for ADR-0007's per-username lockout; login goes through a server-side
  endpoint that applies the lockout before calling Supabase Auth.
- The internal email domain must never receive mail; email-based flows (password reset, magic links) are disabled.
- The service role key lives only on the server, never in the PWA bundle.
- **Implementation (L47):** internal email domain is `usuarios.somoslatinpro.com` (no mailbox). A guard trigger lets only an active admin change role, username, document, minor flag or status of **another** account; nobody can change those on their own row. Since L86 the document changes only with `correct_document()`, which changes the password with it (ADR-0007). The first admin is created once per environment with `pnpm admin:bootstrap`, which refuses to run when an admin exists; the rest are created in the app. Since L97 the role of an admin never changes, and her status changes only with `retire_admin()` and `reactivate_admin()` (ADR-0036). Document numbers are 6–15 digits.
