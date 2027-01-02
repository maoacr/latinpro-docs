---
title: Open topics
description: Architecture topics still to be discussed and decided.
sidebar:
  order: 2
---

Each topic moves out of this list once it has an accepted ADR.

## Decided

- [x] **Identity and accounts**: ADR-0005, 0006, 0007, 0015.
- [x] **Domain (phase 1)**: ADR-0008, 0009, 0010, 0013, 0022, 0023, 0036, 0038.
- [x] **Payments**: ADR-0012, 0013, 0034, 0037.
- [x] **Notices**: ADR-0010, 0039.
- [x] **Files**: ADR-0014, 0033.
- [x] **Backend, framework, deploys, environments**: ADR-0016, 0017, 0018, 0019, 0020, 0032.
- [x] **Privacy and consent**: ADR-0011, 0021, 0022, 0040.
- [x] **UI library and design system**: ADR-0024, 0030, 0031, 0036.
- [x] **Quality**: ADR-0025.
- [x] **Accessibility**: ADR-0026.
- [x] **Offline**: ADR-0027.
- [x] **Speed and cache**: ADR-0041.
- [x] **Scheduled jobs**: ADR-0028.
- [x] **SEO**: ADR-0029.

## Before opening to the public

Production works and stays closed until these are settled (L62).

- [ ] **Legal texts:** a lawyer reviews them, and the app shows the real ones instead of the placeholder, also in the permission for photos and videos (ADR-0021, ADR-0040).
- [ ] **Own passwords:** the owner answered "Todavía no" (L85). Until then the password is the ID document (ADR-0007).
- [ ] **Guardian:** nothing checks that the person who accepts the terms is the guardian; she only declares it (ADR-0021). The lawyer says whether the signature of the permission for photos and videos is enough, and how long it is kept (ADR-0040, L95).
- [ ] **Vercel plan:** the app needs a plan for commercial use before opening (ADR-0017).
- [ ] **Real data of the academy:** the owner will say when to load it (L85).

## Open (phase 1)

- [ ] Whether Recreational stays a single group without levels, or is also split into levels 2 to 5 (ADR-0009, L65).
- [ ] Whether the admin can assign a package to an athlete; today only she chooses it, and the admin sees it (ADR-0013, L73).
- [ ] How long to keep the documents of a coach who left; today until an admin deletes them (ADR-0014, ADR-0033, L88).
- [ ] Whether to raise the 10 MB of a document: a scan of several pages in the best quality of a phone can weigh more, and is refused although it would be stored in less than 2 MB (ADR-0014, ADR-0033, L87).
- [ ] Whether level 1 novice and advanced share packages and prices; today they do (ADR-0009, L65).
- [ ] Whether cheerleading launches in phase 1 with its own packages; the app already allows it (ADR-0008, ADR-0023, L65).
- [ ] Coach profile screen for the admin: it has no design yet (ADR-0030, L63).
- [ ] Months between the one she joined and the one she chooses her plan: the app does not charge them, nor the current month if she chooses after the due days; today the admin can only charge the current month by hand (ADR-0037, L64).
- [ ] Closures and the first-month charge: closed days are not subtracted from its classes, so the admin adjusts it (ADR-0037, ADR-0038, L64).
- [ ] Notices: whether the coach also gets class reminders, whether another coach for a group is told, and how long notices are kept (ADR-0039).
- [ ] Whether the app also offers the notices of the phone right after she uploads a receipt, when she is waiting for an answer. Today it offers them at the first login and in "Inicio". The team recommends it (ADR-0039, L108).
- [ ] Whether the admins get a notice when an athlete cancels her personalized class. Today they see it in "Personalizados", and the coach does get it. The team recommends leaving it so: it leaves nothing for them to do (ADR-0038, ADR-0039, L109).
- [ ] Delete from the database the functions of the time when the athlete chose the coach (`bookable_hours()`, `book_personalized_class()`, `move_personalized_class()`), once the version that books by date has been in production for some days (ADR-0038, L109).
- [ ] Personalized classes in a prorated first month: today they start with the full plan, the next month (ADR-0037, L64).
- [ ] Whether the account of an admin can be deleted. Today it is only deactivated, and the audit log keeps her name. The team recommends leaving it so (ADR-0036, L97).
- [ ] Levels of admin, for example one without payments. Today every admin sees and changes everything. The team recommends leaving it so until somebody needs less (ADR-0036, L97).
- [ ] A coach who is also an admin: a document has one account and an account one role, so today she cannot be both (ADR-0006, L97).
- [ ] Whether the family can ask for another main guardian from "Mi cuenta". Today they tell the academy, and only an admin starts the change. The team recommends leaving it so: the academy knows who is asking (ADR-0021, ADR-0035, L102).
- [ ] Whether the admins get a notice when the new main guardian accepts. Today they see it in the record and in "Auditoría". The team recommends leaving it so until somebody needs it (ADR-0021, ADR-0039, L102).
- [ ] Whether the permission for photos of the guardian before keeps counting until the new one answers. Today it stops counting at once, which is the safest. The lawyer should confirm it (ADR-0040, L102).
- [ ] A minor without a main guardian, because she was registered as an adult: the admin cannot ask for the change, and the guardian she writes in "Mi cuenta" has not accepted the terms (ADR-0021, ADR-0035, L102).
- [ ] Athletes with more than two guardians. Today the limit is two (ADR-0021, ADR-0022, L101).
- [ ] Whether the athlete gets a notice when the admin corrects her contact, her guardians or her emergency contact; today she sees it in "Mi cuenta". The team recommends yes: it protects her if somebody asks the academy for a change in her name (ADR-0036, ADR-0039, L96).
- [ ] Whether the admin may write health data at registration, as the design drew it; today nobody does before the terms are accepted (ADR-0021, ADR-0022, L92).
- [ ] Whether an injury that healed long ago still counts as a health alert in the list of the coach; today any injury does. The team recommends keeping it: she decides with the athlete, and the profile says how long ago it was (ADR-0036, L104).
- [ ] Whether the admin can add or remove the photo of an athlete; today only she does (ADR-0035, L66).
- [ ] Whether coaches see the photos of their athletes; the design draws them in the attendance list, and today they do not (ADR-0036, L66).
- [ ] A receipt uploaded but never sent, because the browser closed halfway: nobody uses it, it has no date, and no job deletes it. The team recommends deleting it after a day, like the unfinished documents (ADR-0014, L100).
- [ ] The photo of a retired athlete: delete it at once, like her documents, or keep it; today it is kept (ADR-0014, L66).
- [ ] Days a coach has to mark or correct a class; today 7, and the admin has no limit (ADR-0013, L67).
- [ ] Whether a class nobody marked counts in "Asistencias del mes"; today it does not (ADR-0013, L67).
- [ ] Whether athletes see their attendance class by class; today they see only the totals of their month in "Inicio" (ADR-0013, L67, L68).
- [ ] How long the record of changes is kept: today, always. The lawyer should say it, with the policy (ADR-0021, ADR-0036, L99).
- [ ] The reason of a status stays in the audit log for good, and it can be an injury or free text. So do the reasons of an absence and of a cancelled class. "Auditoría" does not show them. The team recommends that the log stops keeping them: the profile already has the current one (ADR-0036, L99).
- [ ] Whether the record of changes can be downloaded; today it cannot. The team recommends leaving it so until somebody needs it (ADR-0036, L99).
- [ ] Whether coaches may read the document number of the athletes of their groups; today the database allows it, no screen shows it, and it is also the password (ADR-0007, ADR-0036, L69).
- [ ] Whether coaches see which athletes of their groups have no permission for photos; today they do not. The team recommends yes, because they are the ones who film (ADR-0040, L95).
- [ ] Whether coaches are also asked for permission for their own image; today they are not. The team recommends yes, with the text for adults (ADR-0040, L95).
- [ ] Whether the academy gets a notice when a permission for photos is withdrawn, and how soon it takes down what is published; today it sees it in the list of athletes. The team recommends the notice (ADR-0039, ADR-0040, L95).
- [ ] How long a device keeps what it shows without signal. Today 7 days; the team recommends leaving it so (ADR-0027, L103).
- [ ] Whether the names of the athletes may stay on the devices of coaches and admins, in "Asistencia" and in the personalized classes, until they sign out or 7 days pass. The team recommends yes: without them nobody can take attendance without signal (ADR-0027, L103).
- [ ] The server of the app runs in Virginia and the database of production in Oregon, and ADR-0017 asks for nearby regions. Two ways: move the server to Oregon, one setting that can be undone; or make `latin-prod` again in Virginia, which is closer to Colombia, and is easiest before the real data is loaded. Simulated, both take about 50 ms from each view, and the second also opens the app sooner. The team recommends the server now (ADR-0017, ADR-0018, ADR-0041, L106).
- [ ] Whether the address of a photo lasts longer, so it is not downloaded again on each visit. Whoever had it could open the photo for that time. The team recommends leaving it so until the photos weigh on the lists (ADR-0035, ADR-0041, L106).
- [ ] Whether coming back to a view shows what was there while it is read again. It would feel immediate, and for about half a second it could show something old. The team recommends not doing it (ADR-0041, L106).
- [x] **Sizes and spaces**: ADR-0042.
- [ ] Whether the filters of "Deportistas" of the admin stay folded behind a button. The first athlete would start about 155 px higher on a phone. The team recommends doing it (ADR-0042, L107).
- [ ] Whether the lists of the admin show each person in one line on a desktop, in columns (ADR-0042, L107).
- [ ] Whether a wide screen shows the list and the detail side by side. The team recommends leaving it for after opening (ADR-0042, L107).

## Phase 2

- [ ] Tournaments, events, registrations, age categories, cheerleading rules (ADR-0023).
