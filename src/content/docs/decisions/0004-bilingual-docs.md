---
title: 'ADR-0004: Bilingual documentation (English and Spanish)'
description: The docs site is published in English (root) and Spanish (/es/).
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/kickoff

## Context

Technical artifacts default to English, while the owner and the academy team work in Spanish.

## Decision

Use Starlight i18n with English as the root locale and Spanish under `/es/`. Every page exists in both
locales with the same path (`src/content/docs/<path>` and `src/content/docs/es/<path>`).

## Consequences

- Every change updates both locales in the same commit.
- Verbatim quotes in the requirements log stay in the owner's original language in both locales.
- A page missing in one locale falls back to English, but that is treated as a sync defect.
