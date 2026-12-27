---
title: 'ADR-0020: Separate Supabase projects for production and development'
description: Two Supabase projects, one for production and one for development.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L21

## Decision

There are two separate Supabase projects:

| Supabase project | Used by |
| --- | --- |
| Production | Vercel Production environment |
| Development | Local development and Vercel Preview deployments |

## Consequences

- Each Vercel environment has its own Supabase URL and keys as environment variables.
- Migrations are applied to development first and promoted to production only after they pass there.
- Auth settings, storage buckets, and policies are defined in versioned migrations/config so both projects stay identical.
- Production data (minors' personal data) is never copied to development; development uses synthetic seed data.
