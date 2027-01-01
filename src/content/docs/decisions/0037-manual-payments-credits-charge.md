---
title: 'ADR-0037: Manual payments, personalized-class credits and monthly charge'
description: Admin may confirm a payment without a receipt with a warning and audit; only the admin cancels group classes and a cancellation by the academy returns the credit; the monthly charge is created on day 1.
---

- **Status**: Accepted
- **Date**: 2026-12-28
- **Engram**: latinpro/payments
- **Log**: L51, L52, L57, L58, L59, L61, L64, L70, L75, L93, L94, L98

## Decision

**Manual payment.** The admin can register a payment without a receipt (e.g. cash). The payment is marked as **manual**, the UI shows a
visible warning that no receipt was received from the athlete, and the audit log records who registered it, when, and why. The warning says: "Vas a confirmar este pago sin comprobante de la deportista. Quedará registrado quién lo confirmó y el motivo." (log L61).

**Personalized-class credits.**

- Only the **admin** can cancel a group class, with a **required reason** that is recorded. A personalized class is cancelled by the admin, with a reason, or by the athlete up to 24 hours before (ADR-0038, log L75).
- When the admin cancels, the credit of each affected personalized class returns, and every affected athlete is notified (Web Push and notifications center).
- A class lost because the athlete did not attend does **not** return the credit. A missed group class uses up one of the month too (log L70, ADR-0013).
- Counters: bought = scheduled + available; taken = classes held with attendance recorded.

**Monthly charge.** On day 1 of each month the system creates each athlete's charge from her plan in force (package + personalized quantity), with the price frozen (ADR-0009).

- **Carry-over (L52):** a credit returned because the admin cancelled the class can be rescheduled in the same month or the next month (exception to ADR-0009, which applies to unused classes). Credits not used for any other reason are lost at month close.

## First month (log L58, L59, L64)

- **Automatic prorated first month (L59, refines L58):** for an athlete who joins after the due window, the admin sets discipline, modality, level and **group** at registration. When she chooses her package on first login, the system creates the first-month charge: package price ÷ package classes per month × classes left in her group's schedule from her join date to month end (capped at the package's classes). Her package applies in full from the next month. The admin can adjust the computed classes or amount with a required reason (audited).
  - **Join date (L64):** the day the admin puts her in a group of that discipline, modality and level. It counts, even if she logs in days later.
  - **Joined on the due days, first login later (L64):** she pays the full package of that month, as L58 says.
  - **Amount (L64):** rounded once to the nearest whole peso. The charge keeps the package price, classes and group of that moment; a later change of plan does not touch it.
  - **Adjustment (L64):** only while the payment is Pendiente. Every correction keeps classes and amount before and after, the reason and who made it; the athlete sees the new amount, not the reason.
  - **First login in a later month (L64, owner):** the month she joined is still charged: the full package if she joined on the due days, otherwise the classes left. It is a separate charge and does not replace the rule of the current month (L58). Only that month is charged; the full months between joining and choosing a plan are not. If she already has any charge, nothing is added.
  - **Due date (L64, owner):** a first-month charge is due 5 days after it is created, counted in Bogotá, also when that falls in the next month. Then it shows as Vencido.
  - **No automatic charge (L64):** without a group or with no classes left. The admin can create the first-month charge by hand (L58) from her Pagos tab, for the current month.
- **Joining on days 1–5 (L58):** she pays the full package of that month (the end day is 5 by default and the admin changes it for the months to come, ADR-0036; each month is judged by its own, also when she logs in later). Her first plan applies to the current month and its charge is created right away.
- **Charge written by the admin (L58):** classes left, group and amount, typed by hand. Since L59 it is only for the cases without an automatic charge. The athlete sees it as pending. From the next month everything is the normal flow.

## Resolved (log L57)

- Personalized price: unit price × quantity, unless an active bundle exists for exactly that quantity (then the bundle price). Before saving a price that changes what somebody pays, the admin sees how many athletes and from how much to how much, and confirms (log L93). The app tells those athletes (ADR-0039, L98).
- First plan chosen mid-month: the package applies, and is charged, from day 1 of the next month. L58 and L59 added the charge of the month she joins (above).
- Inactive or retired athletes get no charge on day 1.
- Bought personalized credits become available only when the payment is Confirmed.
- Manual payment is also allowed when a receipt is already "Por confirmar".
- File size limits (admin-configurable): receipts 5 MB, documents 10 MB.
- A credit returned by admin cancellation counts from the cancelled class's month (same or next month).
