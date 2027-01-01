---
title: Architecture
description: The pieces of the LatinPro platform, how they talk to each other and where each rule lives.
sidebar:
  order: 0
---

One Next.js application and one Supabase project per environment. This page is the map; each decision, with its reasons, is in its ADR.

## Pieces

| Piece | What it does | ADR |
| --- | --- | --- |
| **Next.js (App Router) on Vercel** | Landing, login, the private areas of the three roles, server actions and a few route handlers | 0017, 0018 |
| **Supabase Postgres** | All the data, the access rules (RLS), the business functions and the scheduled jobs | 0016, 0028 |
| **Supabase Auth** | Accounts. The username maps to an internal email that nobody sees; public sign-up is off | 0006, 0007, 0015 |
| **Supabase Storage** | Private buckets `receipts`, `profile-photos`, `documents` and `document-inbox`, opened with short-lived signed links | 0014 |
| **Service worker** | Keeps "Sin conexión" and "Asistencia" to read without signal, and shows the notices of the phone | 0027, 0039 |
| **Push services** | Google, Apple, Mozilla and Microsoft take each encrypted notice to its phone | 0039 |

## How a request works

1. The proxy of Next.js refreshes the session and sends each person to where she belongs: login, first login (terms, permission for photos and videos, personal data, plan) or the area of her role (ADR-0022, ADR-0036).
2. The pages are rendered on the server and read with the session of the signed-in person, so **RLS decides what she sees**, not the screen.
3. A change that touches several tables, money or the agenda goes through a function of the database, which checks the role and the rule again and saves everything or nothing.
4. The service role key lives only on the server. It creates accounts, checks the lockout of the login, keeps profile photos, documents and lighter receipts, deletes the expired ones, and sends notices.

## Where each rule lives

- **Database:** who reads and writes what, prices and charges, credits, free hours, closures, who is told of what. The screen can be old or wrong; the database is not.
- **ID document and password:** one function of the database changes both, because they are the same number (ADR-0007, log L86).
- **Settings table:** the business values (ADR-0036).
- **Application:** forms, texts and what is shown. When it repeats a rule to explain it before saving, like the amount of the first month, both run the same test cases.

The tables are in [Data model](/architecture/data-model/).

## Scheduled jobs

They run in the database with pg_cron (ADR-0028). The hours are Bogotá time.

| Job | When | What it does |
| --- | --- | --- |
| `apply-scheduled-level-changes` | Every day at 00:01 | Applies the level changes of that day |
| `create-monthly-charges` | Day 1 at 00:05 | Creates the charges of the month |
| `run-notices` | Every minute | Writes the reminders that are due and, if something waits, calls `/api/avisos` |
| `document-cleanup` | Every hour at minute 23 | Calls `/api/documentos/limpieza`, which deletes the files that no document and no permission uses |
| `receipt-retention` | Every hour at minute 43 | If a receipt expired, calls `/api/pagos/limpieza`, which deletes its file; the payment stays |
| `trim-run-notices-log` | Every day at 00:20 | Deletes the log of `run-notices` older than 7 days |

## Environments

| | Vercel | Supabase |
| --- | --- | --- |
| **Production** | `main`, at <https://somoslatinpro.com> | `latin-prod` |
| **Preview** | Every pull request | `latin-dev`, with invented data |
| **CI** | — | A local Supabase that is born and dies with each run |

Migrations go to `latin-dev` first and to `latin-prod` once they are on `main`, with the "Database migrations" workflow (ADR-0020). CI runs lint, types,
unit tests, database tests (pgTAP) and end-to-end tests with accessibility checks on every pull request (ADR-0025, ADR-0026).

## Security and privacy

- Most athletes are minors. Health data, documents, payments and photos have their own rule of who opens them, and it is in the database (ADR-0014, ADR-0036).
- A coach reads only the athletes of her groups, and never their payments (log L69).
- Health data stays out of the copy kept on the phone, of the browser cache, of the addresses and of the logs (log L82).
- The audit log and the acceptances of the terms only grow: nobody edits or deletes them.
- The risks known today are in [Open topics](/project/open-topics/).
