---
title: 'ADR-0003: Astro Starlight for documentation'
description: The docs repository is an Astro Starlight site recording all technical decisions.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/kickoff

## Context

Technical decisions must survive agent context compaction and be easy to consult by humans and agents.

## Decision

The `docs` repository is an Astro Starlight site. It records every decision as an ADR and the owner's
requirements verbatim. Engram memory mirrors it; the `pwa` code follows it.

## Consequences

- A decision is not final until it exists both in Engram and as an ADR here.
- Agents consult this site to recover anything missing from memory.
