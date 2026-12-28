---
title: 'ADR-0034: Bre-B transfer key'
description: Athletes pay by transfer to the academy's Bre-B key, shown in the app and configurable by the admin.
---

- **Status**: Accepted
- **Date**: 2026-12-27
- **Engram**: latinpro/payments
- **Log**: L40

## Decision

- Payments (ADR-0012) are transfers through **Bre-B**, Colombia's instant payments system, to the academy key **`@3232940600`**.
- The payments screen shows the key with a copy button, the amount to pay, and the due date (day 5).
- The key is a setting the admin can change (Settings › transfer data); `@3232940600` is the initial value.

## Consequences

- No bank account numbers are needed in the app; the receipt flow of ADR-0012 stays the same.
