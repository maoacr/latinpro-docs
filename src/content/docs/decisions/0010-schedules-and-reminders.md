---
title: 'ADR-0010: Group schedules and class reminders'
description: The admin configures training schedules; the app reminds athletes of scheduled classes.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L10, L11, L63, L65, L74, L76, L80, L84

## Decision

- From the admin panel, the admin configures which group (discipline and one or more levels) trains on which weekdays and at what times.
- The app sends reminders of scheduled classes, both group classes and personalized classes.

- The athlete books the date and hour of her personalized classes, or the admin does it for her, and the admin assigns the coach; the timetable of the groups fits inside the hours of the academy (ADR-0038, log L74, L109).
- Reminders are delivered as **PWA push notifications** (Web Push). What they say and how they are sent is in ADR-0039.

**Groups (log L63).** A group has a name (1 to 60 characters, not unique), an active coach, and one or more
weekly slots with weekday (Monday to Sunday), start time and end time. A group and its slots are saved together or not at all.
The slots of a group cannot overlap. There are no rooms (ADR-0036).
When a coach leaves, the admin chooses who takes each of her groups in the same step (ADR-0036, log L80).

**Several levels in one group (log L84, owner).** The admin adds every level that trains at those hours, as tags with an X in one field: Prelevel, 1 to 5 and Recreational,
in any mix of one discipline. The timetable is created once. Porras (Cheer) has no levels, so none are asked.

- An athlete can be in a group that has her level. If her level changes to another one of the group, she stays: no gap in her attendance and no charge.
- Taking a level away is refused while active athletes who need it are in the group. The message says how many, and the admin moves them first.
- Each modality of an athlete trains in one group; if she has both, one group can serve both. Moving her to another group starts today, ends the previous one yesterday and charges nothing.
- A coach reads the data of the athletes of her groups, not of everyone with those levels (ADR-0036).
- Several groups can still share a level, as novice and advanced do. Groups created before keep their level, and none are merged automatically.
- Deleting a group deletes who was in it. An athlete who has not chosen her first plan loses her join date with it, which her first charge uses (ADR-0037).

**Several groups at the same time (log L65, owner).** It is normal for a coach to have several levels at the same time, so there is no
clash warning. Groups with the same start and end time are shown together, in a single card:

- **Admin, "Grupos y horarios":** each card separates its groups by coach, with the number of active athletes in each one. The same calendar has the personalized classes, the closures and extra hours of the academy, the cancelled classes and the make-ups, week by week from this one (log L76).
- **Coach, "Agenda":** the same calendar for this week with only her classes, read-only.
- **Athlete, "Mis clases":** "Lista" or "Semana", with all her classes, only the ones of her groups or only the personalized ones. A group class opens its detail: day and hours, coach and, if it does not happen, why and when it is made up.

## Consequences

- On iPhone, Web Push only works when the PWA is installed on the home screen (iOS 16.4+).
  Onboarding must guide athletes to install the app and grant notification permission.
- Users who deny permission or do not install the app receive no reminders; the app shows upcoming classes in-app as a fallback.
- Guardians have no account (ADR-0006), so they do not receive reminders.
