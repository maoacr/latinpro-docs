---
title: 'ADR-0001: Multi-repo umbrella folder'
description: Independent repositories under one umbrella folder.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/kickoff

## Context

The project needs an application and a documentation site that evolve and deploy independently.

## Decision

`/latinpro` is a plain umbrella folder (not a Git repository and not a monorepo). It contains
independent repositories, each with its own remote: `pwa` and `docs`. The owner creates the remotes.

## Consequences

- Each repository has its own history, CI, and deploy.
- Shared code, if needed later, requires a separate decision (package, submodule, or monorepo migration).
