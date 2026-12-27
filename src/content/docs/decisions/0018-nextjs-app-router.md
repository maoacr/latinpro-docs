---
title: 'ADR-0018: Next.js App Router for the PWA'
description: The pwa repository is a Next.js App Router application.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L20

## Decision

The `pwa` repository is a **Next.js** application using the **App Router**.

## Consequences

- The public landing page (ADR-0005) is statically rendered or server-rendered for SEO.
- The private management area lives in the same project behind authentication.
- Server-only logic (login lockout, admin account creation) uses Route Handlers or Server Actions running as Vercel Functions (ADR-0017).
- PWA features (manifest, service worker, Web Push for ADR-0010) are added on top of Next.js.
