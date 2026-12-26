---
title: 'ADR-0005: Public landing page as entry point'
description: The site root is the academy's public landing page, with a login link for registered users.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/auth-provisioning
- **Log**: L5, L7

## Context

The academy needs a public face and a private management system.

## Decision

- The index (entry point) is the academy's public landing page.
- The navbar, and at least one other visible place, links to the login for registered users.
- The landing page design is produced with **Claude Design** and then implemented in `pwa`.

## Consequences

- The landing page is public and indexable; the management system sits behind authentication.
- SEO and rendering strategy for public pages are decided in a later ADR.
