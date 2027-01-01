---
title: 'ADR-0028: Scheduled jobs with Supabase pg_cron'
description: Supabase pg_cron runs hourly jobs that call protected Next.js route handlers via pg_net.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L51, L56, L77, L87, L100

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

## Implementation (L56)

- pg_cron is enabled by migration (`20261228220000_level_history_followups.sql`). First job: `apply-scheduled-level-changes`, schedule `1 5 * * *` UTC (00:01 America/Bogota), executable only by `service_role`. Verified on latin-dev.
- `create-monthly-charges`, schedule `5 5 1 * *` UTC (00:05 of day 1 in Bogotá), creates the charges of the month (ADR-0037, L51).
- The notices use a job of every minute, `run-notices`, instead of an hourly one, because a class reminder has an exact time (ADR-0039). The log of its runs is kept for 7 days, and `trim-run-notices-log` deletes the older ones each day.
- `document-cleanup`, at minute 23 of every hour, deletes the files that no document and no permission uses (ADR-0014, L87). It does nothing in an environment where the shared secret was never saved (below).
- `receipt-retention`, at minute 43 of every hour, deletes the receipts that expired (ADR-0014, L100), up to 200 each time.
- Only the notices (`/api/avisos`), the cleanup (`/api/documentos/limpieza`) and the receipts (`/api/pagos/limpieza`) call the app, with the same shared secret. The other jobs run inside the database.
- **The app saves its address and the secret by itself**, when someone turns on the notices of the phone and, since L100, when an athlete submits a receipt. So there is no receipt to delete without a connected job, even if nobody uses the phone notices. It only needs `CRON_SECRET` in the environment; the previews do not have it, and there nothing is deleted.
