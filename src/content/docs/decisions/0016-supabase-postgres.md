---
title: 'ADR-0016: Supabase Postgres as the primary database'
description: All application data lives in the Supabase-managed Postgres database.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L18

## Context

Supabase Auth (ADR-0015) and Supabase Storage (ADR-0014) are already chosen; Auth users live in Supabase's Postgres.

## Decision

The primary database is the **Postgres managed by Supabase**. All application data (athletes, packages, payments,
schedules, attendance, file metadata) lives there.

## Consequences

- Authorization is enforced in the database with Row Level Security on every table exposed to clients.
- Schema changes are versioned migrations in the `pwa` repository (Supabase CLI), never manual edits in the dashboard.
- Scheduled jobs use Supabase's pg_cron (ADR-0028).
- The tables and who reads and writes each one are in [Data model](/architecture/data-model/).
