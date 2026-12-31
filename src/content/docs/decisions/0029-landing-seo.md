---
title: 'ADR-0029: Landing page SEO'
description: Statically rendered landing with metadata, Open Graph, sitemap, robots.txt, and JSON-LD; private area noindex.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: — (technical decision)

## Decision

- The landing page is statically rendered and uses the Next.js Metadata API (title, description, canonical).
- Open Graph and social images.
- `sitemap.xml` and `robots.txt`.
- JSON-LD structured data for the academy (`SportsActivityLocation` / `LocalBusiness`).
- Spanish (`es-CO`) content.
- The private area is `noindex` and disallowed in `robots.txt`.

## Consequences

- Core Web Vitals are monitored (Vercel Speed Insights).

## Not built yet

- The image for social networks, and Speed Insights. The rest is in production.
