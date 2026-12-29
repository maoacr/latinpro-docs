---
title: 'ADR-0010: Group schedules and class reminders'
description: The admin configures training schedules; the app reminds athletes of scheduled classes.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L10, L11, L63

## Decision

- From the admin panel, the admin configures which group (discipline, modality, level) trains on which weekdays and at what times.
- The app sends reminders of scheduled classes, both group classes and personalized classes.

- The admin schedules personalized classes (coach, date, and time).
- Reminders are delivered as **PWA push notifications** (Web Push).

**Groups (log L63).** A group has a name (1 to 60 characters, not unique), an active coach, and one or more
weekly slots with weekday (Monday to Sunday), start time and end time. A group and its slots are saved together or not at all.
The slots of a group cannot overlap. A coach with two classes at the same time gets a clash warning that does not block saving;
there are no rooms (ADR-0036).

## Consequences

- On iPhone, Web Push only works when the PWA is installed on the home screen (iOS 16.4+).
  Onboarding must guide athletes to install the app and grant notification permission.
- Users who deny permission or do not install the app receive no reminders; the app shows upcoming classes in-app as a fallback.
- Guardians have no account (ADR-0006), so they do not receive reminders.
