---
title: 'ADR-0039: Notices and Web Push'
description: The database writes a notice for each change and reminder; everyone reads hers in the notification center, and the phone shows almost all of it, without opening the app.
---

- **Status**: Accepted
- **Date**: 2026-12-30
- **Engram**: latinpro/notices-web-push
- **Log**: L77, L78, L79, L91, L98, L102, L108

## Context

ADR-0010 chose Web Push for the class reminders, ADR-0012 and ADR-0036 added the payment reminders, the notification center and the
history of what was sent, and ADR-0038 left athletes and coaches reading a cancelled class only inside the app. Many athletes are minors,
and anyone near a phone can read its locked screen.

## Decision

### Who is told of what

| Notice | Who gets it | When |
| --- | --- | --- |
| Class cancelled, brought back or made up | Athletes of the group and its coach | At once |
| Personalized class booked, changed or cancelled | The athlete and the coach | At once |
| Coach of a personalized class assigned or changed (log L109) | The athlete, the new coach and the one who had it | At once |
| Personalized class without a coach, new or because its coach cannot give it (log L109) | The admins | At once, and again a day before if nobody was assigned |
| Personalized class moved to another hour (log L109) | The admins | At once |
| Class reminder | The athlete | 1 hour before (setting `class_reminder_lead_minutes`) |
| Payment pending, with every month she owes | The athlete | From day 6, every 2 days at 9:00, until she uploads the receipt (settings `payment_reminder_every_days` and `payment_reminder_hour`) |
| Payment confirmed, or receipt rejected | The athlete | At once |
| New receipt | The admins | At once |
| A document is requested (ADR-0033) | The athletes, or the coaches, who still have to deliver it | 5 minutes after the last change |
| New days or hours of a group | Who is in the group or enters it later, and its coach | 5 minutes after the last change |
| A new price changes what she pays (ADR-0009) | The athletes whose next total changes | 5 minutes after the last change |
| The academy asks for another main guardian (ADR-0021) | The athlete | 5 minutes later |

- Nobody is told of what she did herself.
- A closure of several days is one notice with all its classes, not one per class.
- **The last four wait 5 minutes** before they go to the phone, because an admin rarely changes one thing (L91, L98, L102). What changes meanwhile goes in the same notice, and what is undone leaves it. The notification center has it at once.
- **A requested document:** correcting its name tells nobody and corrects the notice already written. "Volver a pedir" tells only who has not delivered it, and nobody who was told of it in the last day. Who is registered or comes back later gets no old notice.
- **A timetable:** the name, the levels and the coach of a group do not count, nor does a new group.
- **A new price (L98):** it compares the total of the month, before and after, with her plan of next month, whatever moved it: her monthly package, the price of a personalized class or a bundle. With the same total there is no notice, and back to the old price before it goes out there is none either. If she changes her plan meanwhile, the notice goes, because "Mi plan" shows her the new total as soon as she saves it. Who already has a charge for next month is told the month after. An athlete who is not active is not told, nor later when she comes back.
- **Another main guardian (L102):** the notice opens the screen where the new guardian accepts. It goes away when she accepts or the admin cancels the change, and nobody gets one of how it ended.
- The admin chooses the three times of the reminders in "Configuración".

### What each place says

- **Phone:** enough to know what it is about without opening the app (L78). A group class has its group, day, hour, reason and whether it is made up; a closure of several days, its dates and groups; a personalized class, its day and hour, its reason when the academy cancels it and, for the athlete, the coach; a payment, its month.
- **Reasons on the phone:** only the ones of the list of ADR-0038, the name of a holiday and the ones the app writes itself. Of a reason written by hand, the notice says that it is in the app (L79).
- **A new timetable** has the group, its days and hours, and the ones before (L91).
- **A new price** has from which day, and that the amount is in "Mi plan" (L98). "Notificaciones" has the new total and the one before, and opens "Mi plan".
- **Another main guardian** says that the academy asked for the change and that the new guardian has to accept, and never who (L102).
- **Never on the phone:** the name of a guardian, the name of a requested document, which the admin writes by hand (it says how many there are, L91), the name of an athlete, an amount, or the reason of a rejected receipt.
- Days go with their date, because the notice can be read the day after. Only the reminder of a class of the same day says "hoy".
- **Notification center:** everything, for her alone. The database gives each person only her own notices.
- **History of the admin** ("Configuración › Recordatorios"): only the class and payment reminders, with how far each one got: "Enviado", "Solo en la app" (no phone turned on) or "No salió".

### Turning them on

- Each device is turned on by its owner, with a press. The browser asks for the permission, and the app never asks for it on its own.
- An athlete is offered it as the last step of her first login, and she can skip it. Everyone can do it later in "Notificaciones"; "Inicio" says so until she does it or hides the note.
- **iPhone and iPad** take notices only from the installed app (iOS 16.4 or later), so the app shows how to install it.
- Signing out stops the notices of that device. They come back only when the same person signs in again, because a phone can be shared.

### How they are sent

- The notice is written in the same transaction as the change: without the change there is no notice, and the other way around.
- A pg_cron job of every minute writes the reminders that are due and, only when something waits, calls the app (`/api/avisos`) with the shared secret (ADR-0028). The app sends them with the Web Push standard and gives the outcome back.
- The app gives the database its address and the secret when a device is turned on or a receipt is submitted (ADR-0028), and Supabase Vault keeps them encrypted. Nobody copies them by hand.
- A busy service is tried again, up to three times. A device that no longer exists is forgotten. A notice older than 12 hours is no longer sent to the phone, and a class reminder never arrives after the class starts.
- The app sends only to the push services of the browsers (Google, Apple, Mozilla and Microsoft). The text travels encrypted to the device.

### With the app open (L108)

- **At once, with the notices of the phone on or off.** When a notice is written, corrected or taken away, the database sends an empty signal to who it is for, and her open app reads the screen again: the bell, the state of the payment, the list. Before, it only did so when the phone showed a notice.
- **A message over any screen** says the last one: the same words as the notification center. It does not go away by itself; it is opened or put away, and then it is read. A screen reader says it, and the focus does not move. With several, "Ver todas" opens the center. In the center there is no message, because the list has it.
- **Coming back to the app**, after ten seconds or more away, always brings the screen again, also for what has no notice, like what another admin did.
- **Opening the app** shows the message of what is unread from the last week, once per device. The reminder of a class that began does not count.
- **One way for the three roles:** the admin when a receipt arrives, the coach when a class changes, and every other notice of the table.

How: **Supabase Realtime, "Broadcast" from the database**, on a private channel per person.

| Option | Why |
| --- | --- |
| **Broadcast, empty and private** (chosen) | Arrives in less than a second (measured with the local stack). It carries no data, so there is nothing to leak; RLS lets each active person listen only to her own channel, and nobody signed in can send. The screen reads the data as always |
| Postgres Changes of Realtime | It sends the row itself and checks RLS for each connected person on each change; Supabase recommends Broadcast |
| Asking every few seconds | Late or costly: each question wakes the radio of the phone, whether or not there is news |
| Only when coming back | Who has the app open, as in the case of the owner, does not find out |
| A connection held by the app on Vercel | It pays for a function during the whole visit |

- **Battery and limits:** it is connected only while the app is in sight, and lets go ten seconds after. The free plan of Supabase has 200 connections at the same time and 2 million messages a month, shared with `latin-dev` if it is in the same organization. Two hundred is people with the app in sight at the same moment.
- **If the connection fails** or the limit is reached, the app looks every minute, and when the phone shows a notice. Nothing depends on the signal: it only makes it faster.
- **A signal never undoes a change.** If Realtime fails, the payment is confirmed all the same.

## Consequences

- What changes without a notice, with the screen open and in sight, is not brought until she changes screen or comes back.
- The app keeps on the device the id of the last person who used it and the moment of the last notice she was told of, so the message does not repeat.

- "Enviado" means that the push service took the notice. No service tells whether the phone showed it or she read it.
- The previews have no keys to send with, so the phone notices work only in production. The notification center works everywhere.
- The coach gets no class reminder: ADR-0010 has them for athletes. An artboard draws one for her.
- Another coach for a group does not send a notice, unless its timetable changes too.
- Notices are not deleted on their own yet.
- Guardians have no account (ADR-0006): what they read is what arrives at the phone where the athlete's account is.
- The bell beside the avatar is not in the artboards, which draw the center and not the way to it.
