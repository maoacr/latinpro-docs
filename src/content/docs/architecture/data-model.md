---
title: Data model
description: The tables of LatinPro, what each one keeps and who can read it.
sidebar:
  order: 1
---

The 34 tables of the database, by area. The migrations of `pwa` (`supabase/migrations/`) are the source; this page is the summary.

"Admins" means admins with an active account, and "the coaches of her groups" the ones who lead a group where the athlete is that day (log L69).

## People and accounts

| Table | What it keeps | Who reads it | ADR |
| --- | --- | --- | --- |
| `profiles` | Name in four fields, role, ID document, username, status with its reason and "adult" mark | Herself, admins, and the coaches of her groups | 0006, 0036 |
| `personal_data`, `health_data` | Birth date, contact, address by parts, emergency contact, photo; health apart | Herself, admins, and the coaches of her groups | 0022, 0036 |
| `guardians` | The guardians of an athlete | Herself and admins | 0022 |
| `guardian_changes` | Another main guardian that an admin asked for, until she accepts or it is cancelled; then only when and how it ended (log L102) | Herself and admins | 0021 |
| `legal_documents`, `consents` | Versions of the terms and the policy, and each acceptance as evidence | The published version, everyone signed in; the acceptances, herself and admins | 0021 |
| `image_authorizations` | Each answer about publishing the photos and videos of an athlete; the last one counts; a yes keeps who signed, how, and its code | Herself and admins | 0040 |
| `image_question_postponed` | Athletes who left that question for later, and for which text | Only the server | 0040 |
| `requested_documents` | What the academy asks of the athletes and of the coaches, and whether it still asks it | Whoever is signed in | 0033 |
| `documents` | File, size and date of what a person delivered for each requested document, and who uploaded it | Herself and admins; the ones of an athlete, also the coaches of her groups. Retiring an athlete deletes them | 0033 |
| `login_attempts` | Attempts to sign in, for the lockout; the failures before a corrected document or an unlocked account are marked and stop counting for that account, not for its network | Only the server; the admins, with functions that say who is locked and until when | 0007 |

## Training

| Table | What it keeps | Who reads it | ADR |
| --- | --- | --- | --- |
| `disciplines` | Artistic gymnastics and Porras; the second has no levels | Everyone signed in | 0008 |
| `enrollments`, `enrollment_level_history` | Discipline, modality and level of an athlete, and every change with the date it applies from | Herself, admins, and the coaches of her groups | 0009, 0036 |
| `groups`, `schedules` | A group with its levels and its coach, and its weekly classes | Admins, its coach, and the athletes of any of its levels | 0010 |
| `athlete_group_memberships` | In which group each athlete is, from when and until when | Herself, admins and the coach of the group | 0037 |

## Plans and payments

| Table | What it keeps | Who reads it | ADR |
| --- | --- | --- | --- |
| `packages`, `personalized_tiers` | What the academy sells: monthly packages, and bundles of personalized classes | Admins; an athlete, the active ones of her level | 0009 |
| `plan_selections` | What each athlete chose and from which month | Herself and admins | 0013 |
| `monthly_charges`, `charge_adjustments` | The charge of a month with its price frozen, and the corrections of a first month | Herself and admins; the corrections, only admins | 0037 |
| `payments`, `payment_events` | The payment of a charge, its receipt, and everything that happened to it | Herself and admins | 0012 |
| `personalized_credit_entries` | Ledger of the personalized classes: bought, booked, released, returned, lost | Herself and admins | 0037 |
| `breb_keys` | The keys to pay to | The active ones, everyone signed in; all, admins | 0034 |

## Hours and classes

| Table | What it keeps | Who reads it | ADR |
| --- | --- | --- | --- |
| `weekly_hours` | The usual week of the academy (no coach) and the own hours of a coach | The ones of the academy, everyone signed in; the ones of a coach, herself and admins | 0038 |
| `hours_exceptions` | Closures and extra hours by date, of the academy or of a coach | Same as the usual week | 0038 |
| `coaches_without_personalized` | Coaches who take no personalized classes | Herself and admins | 0038 |
| `cancelled_group_classes` | A group class that does not happen, why, and when it is made up | Admins and its coach; the athletes, through a function with only theirs | 0038 |
| `personalized_classes` | Each booked class, its state and its attendance; its coach is empty until an admin assigns her | Its athlete, its coach and admins | 0038 |
| `attendance` | Who came to each group class, who marked it and which month it counts in | Admins and the coach of the group; the athlete, only her totals | 0013 |

## Notices and control

| Table | What it keeps | Who reads it | ADR |
| --- | --- | --- | --- |
| `notices` | One row per person and event, with whether it was read and how far the push got | Only her own; an admin sees the reminders sent through a function | 0039 |
| `push_subscriptions` | The phones that take notices | Only the server | 0039 |
| `settings` | Business values | The public ones, everyone signed in; all, admins | 0036 |
| `payment_due_days` | Last day to pay from each month on; before the first row, the setting | Everyone signed in | 0036 |
| `audit_log` | Who changed what and when; it only grows | Admins; the screen reads it with `audit_entries()`, which puts the rows of one step together (log L99) | 0036 |

## How they are written

- **Through a function**, which checks the role and the rule and saves everything or nothing: plans, charges, payments, credits, groups with their timetable, hours, closures, personalized classes, attendance, documents, the leaving of a coach or an admin, unlocking an account, what the academy registers of an athlete with her account (`register_athlete_data()`, log L92), her contact, guardians and emergency contact when she or an admin changes them (`save_athlete_contact()`, log L96), the acceptance of the terms with its guardian (`accept_terms()`, log L101), and another main guardian: asking for it, cancelling it, leaving it for later and accepting it (`accept_guardian_change()`, log L102).
- **By its owner or an admin**, with RLS: packages, enrollments, Bre-B keys and settings. The first-login form, health and acceptances, only by her; the screens of the admin read them.
- **With a guard on top of RLS:** triggers keep each person to her own editable fields, by role: names, personal data and the main guardian (ADR-0035, log L89).
- **By the database itself:** the notices and most of the audit log are written by triggers, in the same transaction as the change.
- Prices and names are copied where history matters: a charge keeps its price, and attendance keeps the name of a deleted group.

## Rules the tables enforce

- One account per type and number of document, and one per username (ADR-0006). RC only for athletes (log L83). The document changes only with its password (log L86).
- At least one active admin, always. A lock makes two admins who deactivate each other wait for one another (log L97).
- One active package per discipline, modality, level and number of classes.
- A personalized class never overlaps another one of the same coach or of the same athlete, even if two people book at the same second (ADR-0038).
- No more personalized classes at the same hour than the limit of the academy, except the ones an admin adds on purpose (`book_personalized_hour()`, under the lock of the agenda; ADR-0038).
- One mark per athlete and class (ADR-0013), and one notice per person and event (ADR-0039).
- One file per person and requested document, and no repeated name in a list (ADR-0033).
- At least one active Bre-B key (ADR-0034).
- One pending change of the main guardian per athlete. While it waits, a trigger keeps the guardians as they are, except their phones (ADR-0021, log L102).
- The acceptances, the answers about photos and videos, the payment events, the credit ledger, the corrections of a charge and the audit log only grow.

## Not in the database yet

- Everything of phase 2.
