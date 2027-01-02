---
title: 'ADR-0041: Speed, skeletons and what is kept'
description: Every tap is answered at once with the shape of what is coming, the data is asked for while the session is checked, no data is cached, and tests keep the skeletons and what a device keeps up to date with each screen.
---

- **Status**: Accepted, built
- **Date**: 2027-01-01
- **Engram**: latinpro/speed
- **Log**: L106, L110

## Context

Changing view felt very slow: nothing answered the tap, and the data took long. The owner asked for the system to be as fast
as possible, and before that (L101) for the data to be "100% sincronizado y actualizado todo el tiempo". The screens will
keep changing, and what goes with each one has to change with it.

Measured, each view checked the session twice and asked for its data after that: 5 to 11 requests in a row. Each link on the
screen did the same only to prepare the next one, up to 122 requests for one tap. Filters, tabs and days answered nothing until
the data arrived, and six views were blank meanwhile.

## Decision

- **The tap is answered at once.** A view opens with its skeleton, which has the shape of the view. A filter, a tab or another day marks what was pressed, with a bar on top of the page.
- **The data is asked for while the session is checked, not after.** The check is the same, and it decides: without a valid session, an active account and the right role, what was read is dropped. The database answers with the permissions of her token in any case (RLS).
- **What a link prepares ahead is the skeleton,** the same for everybody and without data. It no longer goes through the session check, which is what cost the requests. The tap always does.
- **No data is cached on the server or in the browser.** Each view reads again, so what an admin changes shows on the next tap. With the reads in parallel, a cache would save little and could show something old.
- **Long lists come by parts:** "Confirmados" and "Rechazados" of "Pagos", the newest 50 first, with "Ver más", as "Documentos" does. What waits for the admin is never cut.
- **The heavy reads of the database** were rewritten to give the same answer sooner: the credits of every athlete, from 805 to 190 ms, and ten days of attendance, from 123 to 12 ms.

## When a screen changes

What goes with a screen changes in the same piece of work. The rule is in `AGENTS.md` of pwa, and tests fail when somebody forgets:

- **Skeletons** live next to their page, and take their measures from the same styles. A test asks every private page for one, and another compares, in a real browser, the tabs, fields, days and cards of the skeleton with the ones of the page once it has its data. A new page is included by itself.
- **Cache:** a test fails if somebody caches data outside the one file where its tag and who clears it would be.
- **What a device keeps** is in one list, with its version and what to do when it changes. A test fails if the app keeps something that is not there.
- **Pages without signal** (ADR-0027) bring their own code, so an old one still opens well, and are replaced whole on the next visit with signal. Raising their version deletes the earlier ones.
- **Attendance marks waiting for signal are never deleted.** Each one says its version, the next app reads the earlier ones, and one the server cannot read no longer holds back the others.

## How it was measured

The built app in a real WebKit (the engine of Safari), on one computer, with invented data of 160 athletes, and the distance put
back: 120 ms between the phone and the server, and 25 ms ("near") or 130 ms ("far") for each request to Supabase. Nothing was measured in production, which
was then between the two: about 70 ms from Virginia to Oregon, an estimate by the distance.

| What she waits for (31 taps, three roles) | Before, near | Now, near | Before, far | Now, far |
| --- | --- | --- | --- | --- |
| Answer of a filter, a tab or another day | 311 to 541 ms | 6 to 13 ms | 702 to 1,349 ms | 5 to 8 ms |
| Answer of a module | 20 to 116 ms | 4 to 70 ms | 17 to 167 ms | 4 to 54 ms |
| Data of the view, median | 374 ms | 339 ms | 904 ms | 542 ms |
| Data of the slowest view ("Personalizados") | 1,269 ms | 652 ms | 1,681 ms | 823 ms |
| Opening the app | 606 to 719 ms | 543 to 686 ms | 1,139 to 1,417 ms | 664 to 811 ms |
| Requests to Supabase when opening | 166 to 250 | 15 to 34 | 166 to 190 | 15 to 34 |
| Requests in a row, most of a view | 11 | 3 | 9 | 3 |

Near, the data itself arrives almost at the same time as before: most of what is left is the distance to the phone, and React waits 300 ms
before it changes a skeleton, so it does not flash.

## Consequences

- **The server runs next to the database of production**, in Oregon (`pdx1` and `us-west-2`), since L110. Until then it ran in Virginia (`iad1`), and each request crossed the country. Simulated, it takes about 50 ms from each view. Making `latin-prod` again in Virginia, closer to Colombia, would also open the app sooner; it was left out. See [ADR-0017](/decisions/0017-vercel-deploy/).
- Somebody without a session can ask for the skeletons: they are empty boxes, and a test checks that they have no data.
- The week view of "Mis clases" opens with the skeleton of the list when it is opened by its address: the skeleton does not know the address.

## Not done on purpose

- **Trusting the session without asking Supabase.** It now runs at the same time as the reads, so it would save little, and a session closed on another device would stay open for up to an hour.
- **Showing what was seen before while it is read again.** It contradicts the data being always up to date. It is the owner's to decide.
