---
title: 'ADR-0028: Scheduled jobs with Supabase pg_cron'
description: Supabase pg_cron runs hourly jobs that call protected Next.js route handlers via pg_net.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: — (technical decision)

## Context

- Payment reminders need admin-configurable days and hour (ADR-0012).
- File retention needs periodic deletion (ADR-0014).
- Vercel Hobby cron runs at most once a day.

## Decision

**Supabase pg_cron** schedules jobs hourly and uses **pg_net** to call protected Next.js route handlers (shared secret) that send Web Push reminders and delete expired files.

## Consequences

- Job logic lives in one codebase.
- Jobs are idempotent.
- Each run is logged.
