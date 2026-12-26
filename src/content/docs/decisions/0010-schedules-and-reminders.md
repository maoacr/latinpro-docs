---
title: 'ADR-0010: Group schedules and class reminders'
description: The admin configures training schedules; the app reminds athletes of scheduled classes.
---

- **Status**: Accepted (notification channel pending)
- **Date**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L10

## Decision

- From the admin panel, the admin configures which group (discipline, modality, level) trains on which weekdays and at what times.
- The app sends reminders of scheduled classes, both group classes and personalized classes.

## Open

- Notification channel (web push, WhatsApp, email) — decided with integrations.
- Who schedules personalized classes and how.
