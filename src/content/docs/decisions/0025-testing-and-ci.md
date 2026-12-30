---
title: 'ADR-0025: Testing strategy and CI'
description: Vitest for unit and integration tests, Playwright for end-to-end tests, GitHub Actions for CI.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L28

## Decision

- **Vitest** for unit and integration tests (for example the username generator and collisions, ADR-0006; pricing, ADR-0009 and ADR-0013; payment state transitions, ADR-0012).
- **Playwright** for end-to-end tests of key flows: login, first-login onboarding, plan selection, receipt upload and confirmation, and attendance.
- **GitHub Actions** runs lint, type check, unit tests, and end-to-end tests on every pull request.
- Merging requires green CI.

## Consequences

- End-to-end tests run against the development Supabase project or a local Supabase, never production (ADR-0020).
- CI starts its own local Supabase on every pull request: it applies the migrations, runs the pgTAP database tests, and then the end-to-end tests. It uses no secret and reaches no remote project.
- An end-to-end test that is skipped fails CI, so a green check means every test ran.
- Behavior changes are written test-first.
