---
title: 'ADR-0027: Offline support'
description: Last-seen data readable offline; coaches and admins can mark attendance offline.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L28, L67, L103, L106

## Decision

- **Read offline**: athletes and staff can read the last-seen data (upcoming classes, plan status) from the service worker cache.
- **Attendance offline**: coaches and admins can mark attendance offline. Records are queued in IndexedDB with client-generated UUIDs and synced idempotently when the connection returns.
- Other actions (payments, receipts, plan changes) require a connection.

## Consequences

- Conflicts are resolved last-write-wins per athlete and class, and every change is audited.
- The UI shows the pending-sync state clearly.
- Sync must be covered by end-to-end tests.

## Built so far (log L67)

- The "Asistencia" page of coaches and admins opens without signal on a device where it was opened before with signal, and its marks sync when the connection returns, from any screen of their area.
- The last write is the last one made, not the last one to arrive: the server uses the time elapsed on the device between marking and sending, so a wrong clock does not change the result.
- When someone else marked later, the coach sees the final value and who set it.
- The copy of the page holds names of athletes, so it is deleted when the session ends or the login page opens. Marks not sent yet stay until the same person signs in again.
## Reading without signal (log L103)

- **One page for each role, not a copy of every screen.** "Sin conexión" holds the classes from today to the Sunday of next week, with their state, and for the athlete also her plan. Coaches and admins keep "Asistencia" as well. Any other screen opened without signal leads there, and it says which one needs a connection.
- **Every copy says its age.** The page says the day and the hour of its data. A screen that was already open says since when there is no signal, and that saving or sending needs it.
- **Nobody reads old data with signal.** The app asks the server first and goes to the copy only when there is no answer: after 5 seconds in "Asistencia" and after 10 on the other screens. When the signal returns, an open screen asks for its data again, and "Sin conexión" goes by itself to the screen she wanted. The copies are made again on each visit with signal.
- **What is never kept:** amounts and payments, documents, receipts, signatures, document numbers, phones, emails and addresses, health, emergency contacts, and the reason of a change or a closure, which can tell about an injury. The list of what is kept is closed: a new piece of data does not enter the copy by itself.
- **What does stay on the device:** the name and user name of who is signed in, never the password; for coaches and admins, the names of the athletes in "Asistencia" and in the personalized classes.
- **When it is deleted:** signing out, also without signal; opening the login; a session that ended; an account that was deactivated, as soon as there is signal; another person signing in; and after 7 days.
- **Nothing is kept before the first login is finished,** so its steps always come from the server.
- **An error does not replace a good copy.** When the server fails halfway, the earlier copy stays.
- A device that keeps nothing shows "Sin conexión" without anybody's data.
- **On iPhone** the installed app and Safari keep separate copies, so each one has to be opened once with signal. Safari can delete what a site keeps after 7 days without using it; the installed app is not affected.
- **Not done on purpose:** sending payments, receipts or changes later. Only attendance waits for the signal.

## When the app changes (log L106)

- A copy brings its own code, so one from an earlier version still opens, and it is replaced whole on the next visit with signal. To stop an earlier one from opening, its version goes up and the others are deleted.
- A mark waiting for signal says its version. The next app reads the earlier ones, and the server keeps taking them as an old copy sends them. One it cannot read stays on the device and does not hold back the others.
- Everything kept on a device is in one list, and a test fails if the app keeps something else (ADR-0041).
