---
title: 'ADR-0022: First-login onboarding — consent, then personal data'
description: On first login the athlete accepts the terms and then must complete her personal data form, including date of birth.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/consent
- **Log**: L25, L26, L66, L69, L71, L72, L77, L89, L92, L96, L101, L104

## Decision

First login of an athlete follows this mandatory order:

1. Terms and data-processing consent (ADR-0021).
2. **Personal data form.** The athlete must complete it before using the app. It includes the **date of birth**,
   from which the system derives her age.
3. Plan selection (ADR-0013).
4. Notices on her phone. She can skip this step (ADR-0039, log L77).

## Fields (log L26)

| Group | Field | Required |
| --- | --- | --- |
| Identity | Date of birth | Yes |
| Identity | Profile photo | No. She adds it in "Mi cuenta" (ADR-0035, log L66); the form does not ask for it yet |
| Contact | Athlete's mobile phone | No (young athletes may not have one) |
| Contact | Address by parts (L71), neighborhood (barrio), city | Yes |
| Guardian | Guardian's mobile phone | Yes for minors |
| Guardian | Second guardian (name in four fields, relationship, mobile phone) | No |
| Health | Emergency contact (name in four fields and mobile phone) | Yes |
| Health (sensitive) | EPS (health insurer), blood type (RH), allergies, medications | No — sensitive data |
| Health (sensitive) | Injuries, each one with its name and date, and medical conditions (log L104) | No — sensitive data |

## Names and address (log L71, L72)

- A person's name always goes in four fields: first name, second name, first surname and second surname. The first of each is required.
- The address goes by parts: kind of road, number and letter; number and letter of the crossing, and plate; and the home (house, residential complex or building). An address without nomenclature is written whole. The app also keeps it on one line.
- What was saved before in a single field stays as it was.

## What the academy registered before (log L92)

- When the admin registers an athlete, "Datos adicionales" takes her date of birth, her mobile phone, her address, one or two guardians and her emergency contact. All of it is optional; a group that is started must be complete.
- **Health is never registered there:** it is sensitive data and nobody has authorized it yet. She, or her guardian, writes it after accepting the terms.
- On her first login the form opens on its first step with that data written, so she reviews and corrects it. The form is complete only when she finishes it.
- The guardians are the same ones everywhere: the terms, this form, "Mi cuenta" and the profile that the admin reads use one record. Here, who accepted is read-only and only her phone is asked, if it is missing (log L101).
- The admin registers it with the account, and can correct the contact, the phone of the guardian and the emergency contact until she accepts the terms (log L96). While she fills in the form, the admin only reads; after she finishes it, the admin can correct them again (ADR-0036).

## Going back, and sending a step again (log L101)

- Each finished step leaves the history of the browser, so the back button never shows it again. If an old copy of it is sent anyway, from another tab or after losing the connection, it writes nothing and opens the step she is in.
- A step is saved only if its data is still as it was shown, like in "Mi cuenta". Otherwise it says so and offers the current data.
- When the session ended, she signs in again and continues where she was. What she had saved stays.

## Injuries and medical conditions (log L104)

- They are two questions, each with a switch: whether she has or had an injury, and whether she has a medical condition. They replace one open text, "Condiciones o lesiones".
- **Each switch starts off, and the step goes on without touching it.** A switch that is off is not kept as a "no", because nobody may have touched it: who reads it sees "Ninguna reportada".
- **Only a switch that is on asks for the details.** Each injury has a name, a month and a year; the day is optional, and she can say that she does not remember the month. Up to 20, with one or many. No date is in the future nor before she was born.
- **The text she wrote before is never sorted for her.** It stays, and her coach and the admin keep reading it, until she says in the form whether it is an injury or a medical condition, or removes it.
- Turning a switch off over something already written says, before saving, that it will be deleted.

## Consequences

- She changes these fields later in "Mi cuenta" (ADR-0035, log L89), with the same rules on what is required.
- Age is always derived from the date of birth, never stored as a number.
- If the date of birth shows an adult while the account was registered as a minor (or the opposite), the admin is alerted to review it.
- Health fields are sensitive data under Law 1581 (art. 5-6): answering them is optional, the consent (ADR-0021) must state it explicitly,
  and access is restricted to the admin and the coaches of her groups (ADR-0036, log L69).
- The profile photo of a minor is personal data: it is stored privately (ADR-0014) and never shown on public pages.
