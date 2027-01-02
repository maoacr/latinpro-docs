---
title: ADR index
description: Architecture Decision Records for LatinPro.
sidebar:
  order: 0
---

Every technical decision gets one Architecture Decision Record (ADR).

## Conventions

- File name: `NNNN-short-title.md` (zero-padded, never reused).
- Status: `Proposed`, `Accepted`, `Superseded by ADR-NNNN`, or `Deprecated`.
- An accepted ADR changes only with an entry of the [Requirements log](/log/), named in the ADR next to what changed. A decision that is replaced as a whole gets a new ADR that supersedes the old one.
- What an ADR decides and the app does not do yet is marked "not built yet".
- Each ADR names its Engram topic key so memory and docs stay in sync.
- Each ADR exists in English (`decisions/`) and Spanish (`es/decisions/`), same file name.

## Template

```text
---
title: 'ADR-NNNN: Title'
description: One-line summary.
---

- **Status**: Proposed | Accepted | Superseded by ADR-NNNN
- **Date**: YYYY-MM-DD
- **Engram**: latinpro/<topic>

## Context
## Decision
## Consequences
```

## Records

| ADR | Title | Status |
| --- | --- | --- |
| [0001](/decisions/0001-multi-repo-umbrella/) | Multi-repo umbrella folder | Accepted |
| [0002](/decisions/0002-pnpm/) | pnpm as package manager | Accepted |
| [0003](/decisions/0003-starlight-docs/) | Astro Starlight for documentation | Accepted |
| [0004](/decisions/0004-bilingual-docs/) | Bilingual documentation (English and Spanish) | Accepted |
| [0005](/decisions/0005-public-landing-entry/) | Public landing page as entry point | Accepted |
| [0006](/decisions/0006-admin-provisioned-accounts/) | Admin-provisioned accounts and username format | Accepted |
| [0007](/decisions/0007-document-as-password/) | ID document as permanent password | Accepted (risk accepted) |
| [0008](/decisions/0008-disciplines-gymnastics-first/) | Disciplines — gymnastics first, cheerleading later | Accepted |
| [0009](/decisions/0009-modalities-levels-packages/) | Training modalities, levels, and class packages | Accepted |
| [0010](/decisions/0010-schedules-and-reminders/) | Group schedules and class reminders | Accepted |
| [0011](/decisions/0011-colombia-cop/) | Country and currency — Colombia, COP | Accepted |
| [0012](/decisions/0012-manual-payments-receipts/) | Manual payments by bank transfer and receipt | Accepted |
| [0013](/decisions/0013-plan-selection-and-attendance/) | Athlete plan selection and attendance | Accepted |
| [0014](/decisions/0014-file-storage-retention/) | File storage, compression, and retention | Accepted |
| [0015](/decisions/0015-supabase-auth/) | Supabase Auth with username login | Accepted |
| [0016](/decisions/0016-supabase-postgres/) | Supabase Postgres as the primary database | Accepted |
| [0017](/decisions/0017-vercel-deploy/) | Deploy on Vercel | Accepted |
| [0018](/decisions/0018-nextjs-app-router/) | Next.js App Router for the PWA | Accepted |
| [0019](/decisions/0019-docs-on-vercel/) | Docs site deployed on Vercel | Accepted |
| [0020](/decisions/0020-supabase-environments/) | Separate Supabase projects for production and development | Accepted |
| [0021](/decisions/0021-terms-and-data-consent/) | Terms and data-processing consent on first login | Accepted |
| [0022](/decisions/0022-first-login-onboarding/) | First-login onboarding — consent, then personal data | Accepted |
| [0023](/decisions/0023-phase-1-scope/) | Phase 1 scope | Accepted |
| [0024](/decisions/0024-tailwind-shadcn/) | Tailwind CSS and shadcn/ui | Accepted |
| [0025](/decisions/0025-testing-and-ci/) | Testing strategy and CI | Accepted |
| [0026](/decisions/0026-accessibility-wcag-aa/) | Accessibility: WCAG 2.2 AA | Accepted |
| [0027](/decisions/0027-offline-support/) | Offline support | Accepted |
| [0028](/decisions/0028-scheduled-jobs/) | Scheduled jobs with Supabase pg_cron | Accepted |
| [0029](/decisions/0029-landing-seo/) | Landing page SEO | Accepted |
| [0030](/decisions/0030-claude-design-system/) | Design system from Claude Design | Accepted |
| [0031](/decisions/0031-design-system-adjustments/) | Design system tokens and adjustments | Accepted |
| [0032](/decisions/0032-supabase-ipv4/) | Supabase connections over IPv4 | Accepted |
| [0033](/decisions/0033-athlete-documents/) | Documents module | Accepted |
| [0034](/decisions/0034-bre-b-transfer-key/) | Bre-B transfer key | Accepted |
| [0035](/decisions/0035-my-account-module/) | "My account" module for every role | Accepted |
| [0036](/decisions/0036-design-review-decisions/) | Decisions from the management design review | Accepted |
| [0037](/decisions/0037-manual-payments-credits-charge/) | Manual payments, personalized-class credits and monthly charge | Accepted |
| [0038](/decisions/0038-hours-closures-personalized-booking/) | Academy hours, closures and personalized-class booking | Accepted |
| [0039](/decisions/0039-notices-and-web-push/) | Notices and Web Push | Accepted |
| [0040](/decisions/0040-photos-and-videos/) | Permission to publish photos and videos | Accepted |
| [0041](/decisions/0041-speed/) | Speed, skeletons and what is kept | Accepted |
| [0042](/decisions/0042-compact-scale/) | Compact scale | Accepted |
