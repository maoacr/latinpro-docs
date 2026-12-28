---
title: 'ADR-0034: Bre-B transfer key'
description: Athletes pay by transfer to the academy's Bre-B key, shown in the app and configurable by the admin.
---

- **Status**: Accepted
- **Date**: 2026-12-27
- **Engram**: latinpro/payments
- **Log**: L40, L41, L42

## Decision

- Payments (ADR-0012) are transfers through **Bre-B**, Colombia's instant payments system, to the academy key **`@3232940600`**.
- The payments screen shows the key next to a **copy icon button** (one tap copies it; the icon changes to a check and a "Llave copiada" toast confirms; accessible name "Copiar llave Bre-B"), plus the amount to pay and the due date (day 5).
- **Multiple keys (L42):** the admin can add or delete one or more Bre-B keys at any time (Settings › transfer keys); each key has an optional label. Deleting asks for confirmation, and the last remaining key cannot be deleted so athletes always have a way to pay. `@3232940600` is the initial key.
- The athlete sees every active key, each with its own copy icon.

## Consequences

- No bank account numbers are needed in the app; the receipt flow of ADR-0012 stays the same.
