---
title: 'ADR-0032: Supabase connections over IPv4'
description: All Supabase connections must work over IPv4; Postgres connections use the Supavisor pooler.
---

- **Status**: Accepted
- **Date**: 2026-12-27
- **Engram**: latinpro/stack
- **Log**: L35

## Context

Communication with Supabase must use IPv4, not IPv6. Supabase's direct database host (`db.<ref>.supabase.co`) resolves only to IPv6.

## Decision

- The app talks to Supabase through its HTTPS APIs (`supabase-js`, Auth, Storage), which work over IPv4.
- Any Postgres connection (Supabase CLI migrations, CI, scripts, server code) uses the **Supavisor pooler**
  (`aws-0-<region>.pooler.supabase.com`): **session mode, port 5432** for migrations and the CLI; **transaction mode, port 6543** for serverless code.
- The direct host `db.<ref>.supabase.co` is never used. The paid IPv4 add-on is not required.

## Consequences

- Environment variables `SUPABASE_DB_URL` (session pooler) and `SUPABASE_DB_POOLER_URL` (transaction pooler) document the pooler URLs.
- Migrations are pushed with `pnpm exec supabase db push --remote="$SUPABASE_DB_URL"`, normally from the "Database migrations" workflow (ADR-0020).
- Transaction mode does not support prepared statements; clients using it must disable them.
