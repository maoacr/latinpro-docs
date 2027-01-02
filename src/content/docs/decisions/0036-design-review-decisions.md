---
title: 'ADR-0036: Decisions from the management design review'
description: The management system design is the visual guide; business rules come from the ADRs. Answers from the design review.
---

- **Status**: Accepted
- **Date**: 2026-12-27
- **Engram**: latinpro/design
- **Log**: L45, L46, L49, L50, L54, L56, L60, L65, L67, L69, L80, L82, L83, L86, L92, L93, L94, L96, L97, L99, L102, L104

## Context

The owner's Claude Design export for the management system (187 artboards) was reviewed against the ADRs. Owner rule:

> ESTOS DISEÑOS SON UNA GUIA IMPORTANTE PERO LA LOGICA DE NEGOCIO Y FUNCIONAMIENTO DEL SISTEMA ES EL QUE HEMOS PLANTEADO AQUI

## Decision

- **Business rules in the ADRs override the design**; the design is the visual guide. Where the design shows email, "Pronto", "Pagado", a single Bre-B key, 5-year retention, a read-only "Mi cuenta" or plan-change requests, the ADRs apply: username (ADR-0006); "Próximamente" (ADR-0031); "Confirmado" (ADR-0012); multiple keys (ADR-0034); receipt retention in months (ADR-0014); editable "Mi cuenta" (ADR-0035); direct plan change (ADR-0013).
- **No "Elige tu disciplina" in onboarding:** the admin assigns discipline, modality and level. Cheerleading (Porras) stayed in phase 2; since L65 the app allows it, and whether it launches in phase 1 is an [open topic](/project/open-topics/) (ADR-0008, ADR-0023).
- **Athlete registration by the admin** requires only first name, first surname and ID document type and number. ADR-0006 is otherwise unchanged: second name and second surname are optional. If the admin already has other personal data, the admin may register it at creation; the athlete completes the rest in onboarding (ADR-0022). The form offers it in "Datos adicionales", all of it but health (log L92). This supersedes the "No preload" form answer, per the owner's comment.
- **No early-payment discount.** Payment reminders start the day after the last one to pay (ADR-0012).
- **Athlete documents do not expire.** The athlete can delete her own documents, with confirmation (ADR-0033).
- **No rooms in schedules.**
- **Receipt upload** is the image or PDF, with two optional fields since L60: the date of the payment and the reference of the transfer (ADR-0034). It never asks for the amount.
- **Two athlete states besides active:** "Retirada" and "Inactiva", each with a reason; the admin can reactivate. This refines ADR-0014: documents are deleted immediately only on "Retirada", and kept on "Inactiva" (L46, below).
- **The coach sees, for her athletes:** contact and emergency data, health, documents and attendance. Not payments. Her athletes are the ones who are in one of her groups that day, with an active account; sharing the level is not enough (log L69).
- **The admin sees, of every athlete:** contact, guardians, address, emergency contact and date of birth in "Datos"; health in "Salud"; and each accepted version in "Términos", with the date and who accepted. The athlete changes it in "Mi cuenta" (ADR-0035, log L92).
- **The admin corrects, from "Datos" (log L96):** the mobile phone and the address, the emergency contact, the mobile phone of the main guardian, and the second guardian, who can be added, changed and removed. Also of an inactive or retired athlete, who cannot sign in to do it.
  - Never the name or relationship of the guardian who accepted the terms (ADR-0021), the date of birth, health or the acceptances.
  - Another main guardian is a change that she has to accept: "Cambiar acudiente principal", in "Datos" (ADR-0021, log L102). It has no artboard: it uses the form of "Corregir" and the options of "elegir plan". "Auditoría" says who asked for it, who cancelled it and when it happened, without names.
  - Before her first login it is what the academy registered, so the address can be missing, and she reviews it all. From the moment she accepts the terms until she finishes the form, the admin only reads.
  - Every correction is audited with the admin and the fields, without the values. She gets no notice: whether she should is an [open topic](/project/open-topics/).
- **Class reminder 1 hour before** (ADR-0010).
- **Added to phase 1 scope:** notifications center, admin audit log viewer, admin accounts management, sent reminders history, unlock an account locked by failed attempts (ADR-0007), reactivate athlete, and the athlete's personalized-class credits view.
- **Admin-configurable parameters** (owner comment): business values must be settings, not code. All of them are settings in the database, and what the admin can change is in "Configuración", with the limits and the starting date of each one (log L94, below), and the price of a personalized class in "Paquetes" (log L93). At least:
  - payment due window (days 1–5);
  - reminder frequency and hour after the due window;
  - class reminder lead time (default 1 hour);
  - receipt retention in months (default 12);
  - single personalized class price (default 45,000);
  - Bre-B keys;
  - days a coach has to mark a class (default 7, log L67);
  - length of a personalized class (default 60 minutes) and notice for the changes of an athlete (default 24 hours), and how many fit at the same hour (default 3) (ADR-0038).

## Resolved (log L97)

- **Admin accounts** are in "Configuración › Cuentas de admin": list, new account with its credentials card, deactivating with a reason (log L56) and bringing back.
- **The academy always has an active admin.** The database refuses to leave it without one, also when two admins deactivate each other at the same moment: one of the two succeeds and the other reads what happened.
- **Nobody deactivates herself,** nor corrects her own document. Her own row opens "Mi cuenta".
- **A deactivated admin** loses the access at once, her open sessions end and her devices stop receiving notices. What she did stays in the audit log with her name. Brought back, she keeps her username and her password.
- **Another admin corrects the document of an admin,** with the same screen and the same rules as for a coach (ADR-0007). Names, mobile phone and photo are changed only by herself (ADR-0035).
- **There is no "Eliminar" and there are no levels of admin:** every admin sees and changes everything, and the form of a new account says so. Both are [open topics](/project/open-topics/).
- **Unlocking an account** is in ADR-0007.
- **Departures from the artboards:** the design has no way in to either screen and draws "Cuentas bloqueadas" under "Deportistas"; both go in "Configuración", because the locked accounts are of the three roles. Deactivating is a page and not a window, because it asks for a reason, as with a coach. The list has the photo, like "Entrenadores".
- Every one of these changes is audited with the admin who made it. No document number is in the audit log.

## Resolved (log L99)

- **The record of changes** is "Auditoría", and opens from "Configuración" ("Ver los cambios"). It reads the audit log that the app keeps since the first day, so it also shows what happened before the screen existed.
- **Only admins see it.** Coaches and athletes have no way in, and the database refuses them too.
- **Each step of a person is one line** that says who, what, about whom and when, and under it the value before and after: "Precio: $180.000 → $195.000". What the app saves in several rows at once is read together; the marks of a class, per day. Saving again without changing anything does not show.
- **Filters:** person (who did it or whom it is about, by name or username), section of the menu, and from and to a day of Bogotá.
- **It never shows more than the admin already sees.** Of contact, guardians, emergency and health it says which fields changed, never what they say; of a document, that the number changed. No password and no document number are in the audit log.
- **Reasons shown:** the ones of a payment or a charge (ADR-0037) and of a closure of the academy. **Not shown:** the one of a status, because it can be an injury; the one of an absence of a coach; and the one of a cancelled personalized class.
- **What the screen does not know how to name** says "hizo un cambio", without its values, so that a new table never shows something by accident.
- **Nobody edits or deletes it, and it has no expiry date.** It cannot be downloaded: a copy outside the app would be out of its control. How long to keep it is an [open topic](/project/open-topics/).
- **Departures from the artboards:** the design has no way in, three sections and no dates, although its "Sin resultados" speaks of a date. Here are all the sections, and the dates that the design brief asks for.

## Resolved (log L56)

- A daily job at 00:01 (America/Bogota) applies scheduled level changes on their effective date.
- "Aplica desde" cannot be earlier than the athlete's registration date.
- The admin can cancel a "Programado" change from the level history (with confirmation; audited).
- Deactivating coaches and admins also requires a reason from the same list.

## Resolved (log L94)

**"Reglas de la academia" in "Configuración".** No change alters a charge, a booked class or a receipt that already exists. Every change is audited, and the database has the same limits as the screen.

| Rule | Values | From when it counts |
| --- | --- | --- |
| Last day to pay (default 5) | Day 3 to 15 | Day 1 of the next month. The month in course keeps its day, also for who joins in it (ADR-0037) |
| Days of a coach to mark a class (default 7) | 1, 2, 3, 5, 7, 10 or 14, the day of the class included | At once, for the classes of those days. What is marked stays; later only an admin marks (ADR-0013) |
| Notice of an athlete for a personalized class (default 24 hours) | 24, 36, 48 or 72 hours, never less than 24 (log L75) | At once for what is booked from then on. A booked class keeps its notice, or gets the new one if it is shorter (ADR-0038) |
| Personalized classes at the same hour, among all the athletes (default 3, log L109) | 1, 2, 3, 4, 5, 6, 8 or 10 | At once. What is already booked stays (ADR-0038) |
| Months a receipt is kept (default 12) | 6, 12, 18, 24, 36, 48 or 60 | The receipts uploaded from then on; the others keep their date (ADR-0014) |

- **There is no artboard** with these fields: the card follows the one of the reminders, and each field says what it does and from when.
- The admin saves only what she changed, all or nothing. If the month changes while the form is open, nothing is saved and the form asks to look again.
- **Out of the screen, on purpose:**
  - The **length of a personalized class** stays at 1 hour (log L74). Another length moves every hour that is offered, a class already booked would change its length when it is moved, and the price is for one hour.
  - The **first day to pay**: the charge exists since day 1, and nothing uses another one.
  - The **5 days** of a first-month charge (ADR-0037, log L64) are a fixed rule, not a setting.
  - The **file sizes** are a technical limit (ADR-0014).
  - The **login lockout** is account security (ADR-0007): the admin does not see it.
  - The **price** of personalized classes goes with the packages.

## Resolved (log L83)

- **"Registro civil" (RC)** is the third ID document type: a child has no "Tarjeta de identidad" before she is 7. It adds to the two types of L46 and follows the same rules: digits only, 6 to 15, unique by type + number.
- Only an **athlete** can have it. Coaches, admins and guardians are adults, so they keep CC and TI. The database refuses it too.

## Resolved (log L86)

- The admin **corrects the document** of an athlete or a coach, its type or its number, from her page. A girl who turns 7 goes from RC to TI in the same account.
- There is no artboard: the screen has the two fields of the registration, a confirmation with the document before and after, and, with a new number, the credentials card of the registration.
- A repeated type + number gets the same message as at registration. What happens with the password is in ADR-0007.

## Resolved (log L82)

- **"Deportistas" of the coach** is made for an accident: from the list, one tap calls the emergency contact, and a mark says that there is a health alert. The list never says which one; the profile does.
- **An alert** is any injury (log L104), or an allergy, a condition or a medication that says something other than "ninguna" or similar. In doubt, it alerts. An athlete who left the health step empty shows that she did not answer, not that she has nothing.
- **Each injury** shows its name, its date and how long ago it was, the most recent first, for the coach and the admin: "octubre de 2026 · hace unos 3 meses". It is never more exact than what the athlete remembers (log L104).
- **The profile** has the emergency contact first, then health (with the insurer and the blood type), her groups with that coach, the attendance of the month and her contact data.
- **Attendance**: a coach reads only the classes of the groups she leads, and never how many classes the athlete pays. She corrects them in "Asistencia", within her days (ADR-0013).
- **Another coach's athlete** gives the same "Página no encontrada" as one that does not exist. The artboard "salud restringida", with "Solicitar acceso", is not used: a coach without permission is not her coach.
- **Health data stays out** of the copy that opens without signal (ADR-0027), of the browser cache, of the addresses and of the logs. Without signal, the emergency contact cannot be read.
- Not shown, still open: her photo and her document number. Her documents are read in "Resumen" (ADR-0033, log L87).

## Resolved (log L80)

- **A coach who leaves** ("Dar de baja") loses the access, her devices stop receiving notices and she leaves the list and every picker. Her history stays, with the documents she delivered (log L88). The admin can bring her back: she keeps her username and her hours, and returns without groups.
- **Her groups** go to another active coach in the same step (ADR-0010).
- **Deleting a coach** ("Eliminar") is only for an account without history: no personalized class, also a cancelled one, no attendance she marked, and no groups. It deletes her sign-in, personal data, photo, documents, hours and notices; the audit log keeps her name and username.
- Every one of these changes is audited with the admin who made it.

## Resolved (log L54)

- Status reasons (Inactiva and Retirada) are a fixed list: Lesión, Cambio de ciudad, Motivos económicos, Cambio de academia, Otro. "Otro" opens a required free-text field.
- Level changes keep a history; the admin sets the effective date ("Aplica desde"). The current level is the latest entry whose effective date is on or before today.

## Resolved (log L50)

- Discipline, modality and level are optional at registration (admin assigns them later).
- One modality per registration; the second is added later from the athlete profile.
- List search: name or username only (not document).
- Document number: digits only, 6 to 15.
- The form shows a username preview, noting it may change if it already exists.
- Admin tablet/desktop keeps the current admin structure; the side rail is one component in collapsed (tablet) and expanded (desktop) states.

## Resolved (log L49)

- Several groups may share the same discipline and level (different coaches or days), and a group can have several levels (ADR-0010, L84); everything is configurable by the admin.
- Payment reminder defaults: every 2 days at 9:00 from day 6 (admin-configurable).

## Resolved (log L46)

- **ID document type** is required at registration, with two values: **CC** (Cédula de ciudadanía) and **TI** (Tarjeta de identidad); L83 adds **RC** (Registro civil) for athletes. Uniqueness is by type + number.
- **"Inactiva"** keeps the athlete's documents until the admin deletes them or the athlete is retired ("Retirada"), which deletes them immediately (ADR-0014).

## Open

- Types of the documents an athlete uploads: closed by log L88, the admin decides them (ADR-0033).
