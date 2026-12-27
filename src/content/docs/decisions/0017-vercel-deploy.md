---
title: 'ADR-0017: Deploy on Vercel'
description: The application is deployed on Vercel.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L19

## Decision

The `pwa` application is deployed on **Vercel**.

## Consequences

- Server-side code (login endpoint with lockout, admin account creation with the service role) runs as Vercel Functions.
- Vercel Functions and the Supabase project are placed in nearby regions to reduce latency for users in Colombia.
- Secrets (Supabase service role key) are Vercel environment variables, never exposed to the client.
- Every pull request gets a Vercel preview deployment.
