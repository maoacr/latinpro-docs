---
title: 'ADR-0013: Athlete plan selection and attendance'
description: The athlete picks her monthly package and personalized classes; coaches or the admin mark attendance.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/payments
- **Log**: L13, L14, L57, L67, L68, L70, L73, L74, L93, L94

## Decision

- On first login the athlete sees the packages previously configured by the admin and picks one.
  She can turn on a toggle to add personalized classes and set the quantity; the system shows the total for that month.
- Every month the athlete can change plan and personalized quantity, effective for the next month.
  The selection carries over month to month until changed.
- The admin sees the package she chose, and a change for next month, in her profile ("Plan y nivel"), without changing it (log L73).
- Attendance is marked and corrected by a coach or the admin. It drives classes taken and remaining
  (unused classes are lost at month close, ADR-0009).

## Resolved (log L14)

- (a) The athlete only sees packages of the modality and level the admin assigned her (both modalities' packages if she holds both).
- (b) Personalized pricing, in the owner's words:

  > El administrador previamente va a configurar el valor de cada clase adicional de personalizados, además de crear los diferentes precios por X cantidades o llamados paquetes de clases, para que a la deportista le haga ir más económico.

  The admin sets a unit price per additional personalized class and price tiers for X quantities (bundles) that are cheaper per class.
- (c) Personalized classes bought become credit for the month once the payment is confirmed; the athlete then books their date and hour, and the admin assigns the coach, per ADR-0038 (log L109). Until log L74 the admin scheduled them.
- (d) A quantity that matches no active bundle costs the unit price × quantity; the bundle price applies only to exactly its quantity (log L57, ADR-0037).
- (e) When she chooses, she sees the price of a class and the active bundles, each with what it saves, and picks one with a tap (log L93).
- (f) Her plan keeps the quantity, not the bundle. If the bundle is deactivated or its price changes, her quantity stays and the next charge uses the prices of that day. "Mi plan" and her profile show the new total as soon as it differs from the month already charged (log L93).

## Attendance (log L67)

- Attendance is part of the launch. A coach marks "Asiste" or "No asiste" for the athletes of her own groups; the admin does it for any group.
- A class can be marked from its own day on, never before. A coach has 7 days, the day of the class included (setting `attendance_coach_days`, 1 to 14 in "Configuración", ADR-0036); the admin has no limit.
- The list holds the athletes who were in the group on the day of the class.
- The admin sees who marked or corrected each athlete and when. Deleting a group keeps its attendance.
- In the athlete's profile, "Asistencias del mes" counts only the classes already marked, and "Clases tomadas" the ones she came to out of the ones she pays that month.
- In "Inicio" the athlete sees only the totals of her month: classes taken out of the ones she pays, and how many are left (log L68). Which classes, and who marked them, stay with her coach and the admin.
- A group class she misses uses up one of the classes she pays that month, as a personalized one does (ADR-0037, log L70): "Inicio" subtracts it and says how many she missed. A class nobody has marked uses up nothing until someone marks it.
