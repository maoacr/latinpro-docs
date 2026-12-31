---
title: 'ADR-0038: Academy hours, closures and personalized-class booking'
description: The admin sets the hours of the academy, and its closures, which every coach follows; the athlete books her own personalized classes inside them once her payment is confirmed.
---

- **Status**: Accepted
- **Date**: 2026-12-30
- **Engram**: latinpro/domain-training-packages
- **Log**: L74, L75, L76, L79, L81, L90, L94

## Context

ADR-0010 and ADR-0013 said that the admin schedules every personalized class. The owner of the academy decided that the athlete
books them herself, with the coach and the hour she prefers. For that the app has to know when the academy opens, when it closes
and when each coach works.

## Decision

### Hours of the academy

- The admin sets the usual week: each day has none, one or several ranges. It starts as 8:00 to 12:00 and 14:00 to 20:00 every day.
- A **closure** covers a day, several days in a row or some hours of them, with a reason that athletes and coaches read. The admin can also open **extra hours** on a date.
- The app offers the Colombian **holidays** (Ley 51 of 1983 and the ones added later) and the admin decides. It never closes on its own.
- The timetable of a group fits inside the usual hours: saving one outside them says which day is wrong. If the hours change later, the groups left outside are listed and keep their timetable until the admin changes it.

### Hours of each coach

- **By default a coach has all the hours of the academy (log L81)**, from the moment she is created and without anybody loading them. They are not a copy: a closure, extra hours or a change of the usual week of the academy are hers too.
- The admin can give a coach **hours of her own** instead, when she works only some of them. They start from the ones of the academy and then stay as the admin leaves them, though only the hours when the academy opens count. She can go back to following the academy at any time.
- The admin can also say that a coach **takes no personalized classes**: she is not offered, and the list of coaches says so.
- In the first two cases the admin can take out dates when she does not come. The coach does not approve anything, and athletes do not read the reason of an exception.
- These hours are only for personalized classes: the classes of her groups are taken out on their own.
- Each coach reads her usual week and her dates in "Agenda › Mis horas", next to the closures and extra hours of the academy (log L76).

### Booking

- A personalized class lasts **1 hour** (setting `personalized_class_minutes`). The hours offered go one after another from each opening of the academy: 8:00, 9:00…, 14:00, 15:00….
- An hour is **free** when the academy is open, the coach works, she has no group class or personalized class then, and the athlete has none either. The database computes it and checks it again when it saves.
- The athlete needs a class of the month of that date: they exist once the payment is **Confirmado** (ADR-0037). She sees this month and the next one.
- **Two athletes, same hour:** the first one gets it. The other one is told and sees the hours that are still free.
- **Notice:** the athlete books, moves and cancels up to **24 hours before** (setting `personalized_notice_hours`), and it applies at once, without approval. Later only the admin can. The admin can ask for more hours, never fewer than 24 (log L94): a class keeps the notice it was booked with, or a shorter one set later.
- The **admin** can book, move and cancel for any athlete without that notice, and never in the past.
- **Reasons (L79):** whenever the academy cancels a class or closes, the admin picks one from a list: Festivo, Mantenimiento del gimnasio, Entrenador no disponible, Evento o competencia, Corte de luz o agua, Clima, Otro motivo. "Otro motivo" allows a written detail, which is read only inside the app (ADR-0039). The reason of a coach's exception is still written, because only the admins and the coach read it.
- An athlete who cancels or moves her class keeps it for its own month. When the **academy** cancels, with a reason, she can use it that month or the next (ADR-0037).

### Group classes that do not happen

- When the admin closes a day or cancels one class of a group, the admin chooses whether it is **made up or not, for all its athletes**.
- **Made up:** a new date and hour for the whole group, as long as the original, inside the hours of the academy. The date can wait: the class shows as "Por reponer". It counts in the month of the original class, also when it is given in the next one.
- **Not made up:** it uses up nothing of the package.

### Changes that affect booked classes

Closing, changing the usual hours, reducing the hours of a coach (or taking her out of the personalized classes), moving a group or setting a make-up over a booked hour first **show the
classes affected** and change nothing until the admin confirms. Then those personalized classes are cancelled and returned. If something
new was booked meanwhile, the app asks again. Deactivating or retiring a coach or an athlete cancels their coming personalized classes.
For a coach the app shows them first, with the ones the new coaches of the groups lose (log L80).

## Edge cases

- Closing the rest of today does not touch the classes that already started.
- Removing a closure brings its group classes back, except on days that already passed. The personalized classes it cancelled stay cancelled, and the athlete books again.
- A closure whose make-up already has attendance cannot be removed.
- A payment confirmed late in the month leaves only the days that remain: classes not used are still lost at month close (ADR-0009).
- Changing the usual hours does not cancel group classes; a closure does.
- If an athlete changes group, a personalized class that now clashes with it stays, and she or the admin moves it.
- All the hours are America/Bogota.

## Consequences

- Marking a personalized class (Asistió / No asistió) needs signal: it is not part of the offline attendance (ADR-0027). The coach has the same 7 days as in ADR-0013.
- Athletes and coaches get a notice of each change (ADR-0039) and read it, with its reason, first in "Inicio", "Mis clases" and "Agenda". The coach also reads the personalized class that the athlete cancelled (log L90).
- The artboard "Planes personalizados" listed plans with a fixed price; plans live in "Mi plan" (ADR-0013), so the admin screen shows classes.
- The notice is changed in "Configuración"; the length has no field there, on purpose (ADR-0036, log L94).
