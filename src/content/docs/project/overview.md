---
title: Overview
description: What LatinPro is, how the repositories are organized, and the working rules.
sidebar:
  order: 1
---

## Product

A management system for an artistic gymnastics and cheerleading (Porras) academy:
athletes, coaches, groups and schedules, monthly plans and payments, attendance, personalized classes and notices.
Tournaments come in phase 2 (ADR-0023).

## Repositories

`/latinpro` is an umbrella folder. Each child is an independent Git repository with its own remote.

| Repository | Purpose | Remote |
| --- | --- | --- |
| `docs` | This site (Astro Starlight): technical decisions and architecture | `https://github.com/maoacr/latinpro-docs.git` |
| `pwa` | The application | `https://github.com/maoacr/latinpro-pwa.git` |

## Working rules

1. **Architecture first.** The architecture was agreed before the first line of code. A change of architecture goes through an ADR before the code.
2. **Three-way sync.** Engram memory, `docs`, and `pwa` must always agree. Every decision lands in Engram
   and as an ADR here; code in `pwa` follows the ADRs.
3. **Verbatim requirements.** The owner's requirements are recorded word for word in the
   [Requirements log](/log/) before being interpreted.
4. **Remotes are created by the owner.** In `docs`, agents push every commit to `main` (standing approval of the owner). In `pwa`, pushing, merging and
   touching production wait for the owner's OK each time.
5. **Nothing stays loose.** Work that is published reaches production and leaves no branches or worktrees behind (log L85).
6. **Bilingual.** Every page exists in English and Spanish (ADR-0004).

## State of phase 1

Reviewed on 2027-01-02, with the log at L109. Production is <https://somoslatinpro.com>. It is closed to the public until the points of
[Open topics](/project/open-topics/) are settled.

| Area | In production | Not built yet |
| --- | --- | --- |
| Entry | Landing, login with lockout, terms, signed permission for photos and videos, personal data, plan and notices on the first login | Final legal texts; publishing a new version from the app |
| Athletes | Register, edit names, correct the document, level with history, group, status with reasons, photo, her whole record for the admin, who cannot be published in photos and videos, and what the academy already knows of her at registration; the admin corrects her contact, guardians and emergency contact | — |
| Coaches | Register, edit, correct the document, photo, hours, taking out, bringing back and deleting; her "Deportistas" with emergency and health | Profile of the coach (no design) |
| Plans and payments | Monthly packages, price and bundles of personalized classes, plan of the month and of the next one, monthly and first-month charges, Bre-B, receipts, confirming, rejecting, manual payment, deleting the expired receipts | — |
| Schedules | Groups with one or more levels, hours of the academy, closures, make-ups, week of the three roles | — |
| Personalized classes | Booking by date in a calendar, assigning the coach, moving, cancelling and attendance | — |
| Attendance | Coach and admin, also without signal | — |
| Without signal | The classes until the Sunday of next week and the plan of the athlete, with the date of the data | — |
| Notices | Classes, timetables, payments, new prices and requested documents, on the phone and in the notification center; reminders and their history | — |
| Accounts | "Mi cuenta" of the three roles: own data, photo and notices of the phone; admin accounts; unlocking an account; changing the main guardian, who accepts the terms | — |
| Documents | What the admin asks of athletes and coaches, with one PDF or photo for each: each person hers, the admin all, the coach reads the ones of her athletes | — |
| Settings | Rules of the academy (last day to pay, days to mark a class, notice of a personalized class and how many fit at the same hour, months a receipt is kept), reminders and Bre-B keys; "Auditoría", who changed what and when | — |
