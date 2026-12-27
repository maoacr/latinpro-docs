---
title: 'ADR-0027: Offline support'
description: Last-seen data readable offline; coaches and admins can mark attendance offline.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L28

## Decision

- **Read offline**: athletes and staff can read the last-seen data (upcoming classes, plan status) from the service worker cache.
- **Attendance offline**: coaches and admins can mark attendance offline. Records are queued in IndexedDB with client-generated UUIDs and synced idempotently when the connection returns.
- Other actions (payments, receipts, plan changes) require a connection.

## Consequences

- Conflicts are resolved last-write-wins per athlete and class, and every change is audited.
- The UI shows the pending-sync state clearly.
- Sync must be covered by end-to-end tests.
