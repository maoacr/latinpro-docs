---
title: 'ADR-0017: Deploy on Vercel'
description: The application is deployed on Vercel.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L19, L110

## Decision

The `pwa` application is deployed on **Vercel**.

## Consequences

- Server-side code (login endpoint with lockout, admin account creation with the service role) runs as Vercel Functions.
- Vercel Functions and the Supabase project are placed in nearby regions to reduce latency for users in Colombia.
- The functions run in Oregon (`pdx1`), next to the production database (`us-west-2`), since 2027-01-02 (L110). The region is in `vercel.json` of `pwa`; the way back is `iad1`, Virginia, where they ran before. The previews run there too, far from the development database (`us-east-1`), so they are somewhat slower.
- Secrets (Supabase service role key) are Vercel environment variables, never exposed to the client.
- Every pull request gets a Vercel preview deployment.
