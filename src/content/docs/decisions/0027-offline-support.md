---
title: 'ADR-0027: Offline support'
description: Last-seen data readable offline; coaches and admins can mark attendance offline.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L28, L67

## Decision

- **Read offline**: athletes and staff can read the last-seen data (upcoming classes, plan status) from the service worker cache.
- **Attendance offline**: coaches and admins can mark attendance offline. Records are queued in IndexedDB with client-generated UUIDs and synced idempotently when the connection returns.
- Other actions (payments, receipts, plan changes) require a connection.

## Consequences

- Conflicts are resolved last-write-wins per athlete and class, and every change is audited.
- The UI shows the pending-sync state clearly.
- Sync must be covered by end-to-end tests.

## Built so far (log L67)

- The "Asistencia" page of coaches and admins opens without signal on a device where it was opened before with signal, and its marks sync when the connection returns, from any screen of their area. Reading the other pages offline is not built yet.
- The last write is the last one made, not the last one to arrive: the server uses the time elapsed on the device between marking and sending, so a wrong clock does not change the result.
- When someone else marked later, the coach sees the final value and who set it.
- The copy of the page holds names of athletes, so it is deleted when the session ends or the login page opens. Marks not sent yet stay until the same person signs in again.
