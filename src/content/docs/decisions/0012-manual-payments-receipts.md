---
title: 'ADR-0012: Manual payments by bank transfer and receipt'
description: Athletes pay by bank transfer and upload the receipt; the admin confirms or rejects it.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/payments
- **Log**: L12, L13, L51, L60, L61, L94

## Decision

- No invoicing, no DIAN electronic invoicing, and no payment gateway.
- The athlete pays by bank transfer and uploads the payment receipt in the app; the system notifies the admin.
- Payment status flow:
  - **Pending** → the athlete uploads the receipt → **To confirm** → the admin verifies → **Confirmed**.
  - The admin can **Reject** a receipt with a mandatory reason; the payment goes back to **Pending**, the athlete sees the reason, and reminders resume.
- Payments are due in the first 5 days of each month; the admin can change the last day for the months to come (ADR-0036). From the day after, pending-payment reminders are sent (Web Push, ADR-0010)
  with an admin-configurable frequency in days and hour, until a receipt is uploaded (status **To confirm**).
- Non-payment has no other consequence (no class blocking, no late fee); the admin sees overdue payments in the panel.
- The system stores the date the athlete registered the payment and all related data:
  amount, period, receipt, and status history (who changed it and when). The athlete can add the date of the payment and the reference of the transfer (ADR-0034, log L60).
- The admin can also confirm a payment without a receipt, with a warning and a reason (ADR-0037, log L51, L61).

## Consequences

- Receipts are private files: private storage, short-lived signed URLs, never public.
- Timestamps use the `America/Bogota` time zone (ADR-0011).
- The admin and athlete UIs use this data to show subscription status, upcoming classes, classes bought, taken, and remaining,
  and the subscription term, designed to add value without redundancy or confusion.
