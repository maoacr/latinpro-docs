---
title: Overview
description: What LatinPro is, how the repositories are organized, and the working rules.
sidebar:
  order: 1
---

## Product

A management system for an artistic gymnastics and cheerleading (Porras) academy:
athlete management, payments, tournament registration, and further features to be defined.

## Repositories

`/latinpro` is an umbrella folder. Each child is an independent Git repository with its own remote.

| Repository | Purpose | Remote |
| --- | --- | --- |
| `docs` | This site (Astro Starlight): technical decisions and architecture | `https://github.com/maoacr/latinpro-docs.git` |
| `pwa` | The application | `https://github.com/maoacr/latinpro-pwa.git` |

## Working rules

1. **Architecture first.** No application code is written until the architecture conversation is closed.
2. **Three-way sync.** Engram memory, `docs`, and `pwa` must always agree. Every decision lands in Engram
   and as an ADR here; code in `pwa` follows the ADRs.
3. **Verbatim requirements.** The owner's requirements are recorded word for word in the
   [Requirements log](/log/) before being interpreted.
4. **Remotes are created by the owner.** Agents never create or push remotes on their own.
