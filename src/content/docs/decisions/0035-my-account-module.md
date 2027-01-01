---
title: 'ADR-0035: "My account" module for every role'
description: Athletes, coaches and admins manage their own personal information from a "Mi cuenta" module.
---

- **Status**: Accepted
- **Date**: 2026-12-27
- **Engram**: latinpro/auth-provisioning
- **Log**: L43, L66, L77, L89, L90, L92, L96, L102, L104

## Decision

- Every role (athlete, coach, admin) has a **"Mi cuenta"** module to view and edit its own personal information.
- Athletes edit the fields of ADR-0022 (identity, contact, guardian, emergency, optional health) and their profile photo.
- Username and password stay read-only and managed by the academy (ADR-0006, ADR-0007).

## Consequences

- RLS: each user updates only her own profile row.
- Changing the date of birth re-checks it against the minor flag and alerts the admin on mismatch (ADR-0022).
- Edits are audited (who changed what and when).
- The admin can still set the photo of a coach; the photo of an athlete, only she does (log L66).

## Who changes what (log L89)

| Data | Athlete | Coach | Admin |
| --- | --- | --- | --- |
| Own names | Reads them. Adds a missing second name or second surname | Same as the athlete | Corrects them |
| ID document, username and password | Reads the document and the username | Same | Same |
| Date of birth, contact, address, emergency contact | Changes them. What is required cannot be left empty | — | — |
| Mobile phone | Changes it, optional | Changes it, optional | Changes it, optional |
| Main guardian, the one who accepted the terms | Changes only the mobile phone | — | — |
| Second guardian | Adds, changes and removes | — | — |
| Health | Changes and empties it, always optional. Adds a new injury whenever it happens (log L104) | — | — |
| Photo and notices of her phone | Changes them | Changes them | Changes them |

- **The coach has the same as the athlete (log L90):** her photo, her documents with how many are missing, the discipline she leads under her name, and the notices of her phone. The rows with "—" are the only difference: nothing in the app uses that data of a coach or an admin.
- **The admin reads what the others wrote (log L92):** the data, health and acceptances of an athlete in her profile, and the mobile phone of a coach in "Editar entrenador". Health, the date of birth and the acceptances are only to read.
- **The admin corrects part of it (log L96):** the contact, the address, the emergency contact, the mobile phone of the main guardian and the second guardian, with the same forms (ADR-0036). The athlete keeps changing them, and "Mi cuenta" shows what was corrected.
- **Another main guardian is not chosen here (log L102):** the family asks the academy, and the admin starts the change (ADR-0021). While the new guardian has not accepted, "Mi cuenta" has a row that opens it, and the form of the guardians only changes their phones.
- **Nobody overwrites without knowing:** a form of that data is saved only if it is still as it was when the form opened. If somebody saved it in the meantime, nothing is written, the form says so and offers to load the current data. It holds for the athlete and for the admin, in `save_athlete_contact()`.
- An admin has no "Mis documentos": the academy asks documents only of athletes and coaches (ADR-0033).
- The database enforces the table, not only the screens: a request made outside the app is refused too.
- **Audit:** it keeps who, when and which fields changed. It never keeps the values of contact, guardians or health. Of an own name it keeps the old and the new one.
- **Date of birth:** when it does not match the minor flag, she reads "La academia revisará este cambio" and the admin sees it in "Inicio". The flag does not change by itself.
