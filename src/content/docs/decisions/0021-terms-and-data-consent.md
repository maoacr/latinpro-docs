---
title: 'ADR-0021: Terms and data-processing consent on first login'
description: A blocking modal collects versioned consent, given by the guardian for minors, and records it with evidence.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/consent
- **Log**: L22, L23, L24, L72, L83, L89, L92, L95, L101, L102

## Context

Law 1581 of 2012 and Decree 1377 of 2013 (art. 12) require authorization to process personal data, and for minors
that authorization must come from their legal representative. Guardians have no account (ADR-0006).

## Decision

- On first login, before anything else, a blocking **"Terms and Conditions"** modal is shown. The app cannot be used until it is accepted.
- The modal has **two separate checkboxes**: Terms and Conditions, and the Personal Data Processing Policy.
- **Minor accounts:** the modal collects the guardian's name in four fields (log L72), ID document (CC or TI, log L83), and relationship, and the guardian accepts
  with an explicit declaration of acting as the athlete's legal representative.
- **Adult accounts** (coaches, adult athletes) accept for themselves.
- Each acceptance stores: user, accepted document versions, timestamp (America/Bogota), IP address, user agent, and,
  for minors, the guardian's data.
- Documents are **versioned**; when a new version is published, users must accept it again on their next login.
- Acceptance records are append-only (never updated or deleted while the account exists).

## Consequences

- **Minor by default (L24):** every athlete account is created as a minor unless the admin marks it as an adult at registration.
  The date of birth is asked later, in the personal data form (ADR-0022); the admin may write it at registration if the academy has it (log L92). Coach accounts are adults.
- **The guardian who accepted stays as accepted (log L89):** her name and relationship do not change in "Mi cuenta", only the mobile phone. Another guardian takes her place as below.
- **Who accepts says who she is (log L101):** the sheet lists the guardians the academy registered, and "Otra persona". A registered one only writes her ID document, and can correct her name or relationship. Nobody is chosen and no box is ticked beforehand, and choosing another person clears the boxes. Without registered guardians the sheet asks for everything.
- **Whoever accepts is the main guardian (log L92, L101):** the registered one who was first stays as second, so nobody is lost or repeated. An athlete has at most two guardians: with two registered and another person accepting, she says which of the two stays. The person is known by her record and never by how her name is written.
- **Only what is on the screen is accepted (log L101):** if the documents, the guardians or the mark of minor changed while the sheet was open, nothing is recorded and she reads it again. Accepting twice records it once.
- **A new version after the first login (log L101):** whoever accepts is the evidence, and the registered guardians do not change.
- **Another main guardian after the first login (log L102):**
  - The admin starts it from the record of the athlete: who it will be, the registered second guardian or another person, and who stays as the second one. Nobody is chosen beforehand.
  - **Nothing changes until that person accepts.** The one of now is still the main guardian, the admin sees the change as pending and can cancel it, and it does not expire. There is one at a time.
  - She accepts in the account of the athlete, the next time the app opens: the terms and the data policy in force, with her ID document and the declaration. Nothing is ticked beforehand. "Hacerlo después" lets the athlete in, because the new guardian may not be there; then it waits in "Inicio" and "Mi cuenta".
  - With the acceptance, and in the same step, she becomes the main guardian, and the one before stays as the second one or leaves, as the admin chose. The earlier acceptances never change.
  - While it waits, nobody adds, removes or renames a guardian; their phones can change. If something changed while the sheet was open, or the admin cancelled it, nothing is accepted and the screen says so.
  - Her permission for photos is asked again (ADR-0040). The emergency contact does not change by itself, and the screens say so when it is the person who leaves.
  - It is only for an active minor who finished her first login and has a main guardian. When the admin marks her as an adult, the pending change is closed.
  - A change that was a mistake is undone with another change, which also needs the acceptance.
  - Of a change that is accepted or cancelled only when, who asked and how it ended are kept, without the data of the person.
- **The admin reads the acceptances and never accepts for anyone (log L92):** the profile of the athlete shows each document with its version, the date and who accepted, or that it is pending.
- Age-based tournament categories, if needed, are decided with the tournaments topic.
- The legal texts must be reviewed by a lawyer; this ADR defines the mechanism, not the legal content. The app still holds a placeholder text, and production stays closed to the public until the reviewed one is published (log L62).
- **Photos and videos are not in the terms (log L95):** they have their own permission, with a yes and a no (ADR-0040).
- Publishing a new version has no admin screen yet.
