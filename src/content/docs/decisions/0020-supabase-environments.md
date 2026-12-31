---
title: 'ADR-0020: Separate Supabase projects for production and development'
description: Two Supabase projects, one for production and one for development.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L21, L62, L85

## Decision

There are two separate Supabase projects:

| Supabase project | Used by |
| --- | --- |
| Production (`latin-prod`) | Vercel Production environment |
| Development (`latin-dev`) | Local development and Vercel Preview deployments |

## Consequences

- Each Vercel environment has its own Supabase URL and keys as environment variables.
- Migrations are applied to development first and promoted to production only after they pass there. One already applied to production is never edited (log L62).
- They are applied with the manual workflow "Database migrations" of the `pwa` repository, so nobody types a database URL (log L85). Each database has its GitHub environment with its own secret, and `latin-prod` takes only what is already on `main`.
- Auth settings, storage buckets, and policies are defined in versioned migrations/config so both projects stay identical.
- Production data (minors' personal data) is never copied to development; development uses synthetic seed data (`pnpm seed:dev-demo`, which refuses any other project).
