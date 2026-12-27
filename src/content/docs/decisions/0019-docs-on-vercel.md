---
title: 'ADR-0019: Docs site deployed on Vercel'
description: The Starlight docs site is also deployed on Vercel.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L20

## Decision

The `docs` Starlight site is deployed on **Vercel**, like the application (ADR-0017).

## Consequences

- Each docs pull request gets a preview deployment.
- Once the production URL exists, set Astro's `site` option so the sitemap is generated.
