---
title: Design brief · Phase 1
description: Screens, layouts, components, and every use case (success, error, empty, loading, modals, and forms) that Claude Design must design for phase 1.
sidebar:
  order: 3
---

Brief to paste into Claude Design. Source: phase 1 ADRs (ADR-0023). It describes the whole phase 1; what is already in production and what is missing is in
[Overview](/project/overview/).

## Rules for every screen

- **Mobile-first** in three sizes: **mobile 390**, **tablet 768**, **desktop 1440**.
- Existing system: dark theme, Archivo Black italic + Inter, shadcn/ui components.
- Accessible text colors (ADR-0031): links `#4D94FF`, errors `#FF6B7A`, field borders `#4A6494`. WCAG 2.2 AA contrast everywhere.
- Colombian Spanish, prices in COP (`$45.000`), dates `lunes 12 de enero`, times `4:00 p. m.`.
- Login with **username**, never email. No form asks for an email.
- Reminders only via **app push**; there is no WhatsApp option for reminders.
- "Torneos" (Tournaments) is not in the menu of the app until it exists (L90).

### Required states on every screen

| State | What to show |
| --- | --- |
| Loading | Skeleton shaped like the content; buttons with a spinner and progressive-tense text ("Guardando…" — Saving…) |
| Empty | Illustration or icon, title, explanation, and primary action |
| Load error | Alert with a clear message and a "Reintentar" (Retry) button |
| Offline | Persistent top banner; actions that need the network disabled with an explanation |
| Success | Confirmation toast (and "Deshacer" — Undo — when applicable) or a success screen in long flows |
| No permission | Message "No tienes acceso a esta sección" (You don't have access to this section) with a button to Home |

### Form patterns (apply to all)

- Visible label above each field; helper text below when needed.
- Consistent **required** or **optional** field marker.
- Validation on blur and on submit: border in the error color, message below the field, icon.
- On submit with errors: **error summary** above the form with links to each field, and focus on the first one.
- Primary button disabled only while submitting (with spinner), never because of validation.
- Server error: alert above the form, keeping what was typed.
- **Unsaved changes:** modal "¿Salir sin guardar?" (Leave without saving?) with "Seguir editando" (Keep editing) and "Salir sin guardar" (Leave without saving).

### Modal and notice patterns

- **Confirmation modal:** title, consequence, "Cancelar" (Cancel) + action.
- **Destructive modal:** red button, explicit consequence and, if irreversible, type the name to confirm.
- **Sheet:** side panel on desktop, bottom sheet on mobile, for short forms and details.
- **Toasts:** success, error, info, and warning; with an optional action ("Deshacer", "Ver" — Undo, View).
- **Inline alerts:** info, success, warning, and error.

## 1. Layouts and structure

1. **Signed-in app:** bottom bar on mobile; sidebar + header (name, role, user menu) on tablet and desktop.
2. **Bottom bar by role:**
   - Athlete: Inicio · Mis clases · Pagos · Mi plan · Documentos — Home · My classes · Payments · My plan · Documents. Tournaments comes back when it exists (L90)
   - Coach: Inicio · Asistencia · Deportistas · Agenda · Documentos — Home · Attendance · Athletes · Schedule · Documents (L90)
   - Admin: Inicio · Deportistas · Pagos · Horarios · Más — Home · Athletes · Payments · Timetables · More
3. **"Más" (More; admin, mobile):** Entrenadores, Paquetes, Personalizados, Asistencia, Configuración (Coaches, Packages, Private classes, Attendance, Settings).
4. **User menu:** name, role, "Mi cuenta" (My profile), "Cerrar sesión" (Sign out) → confirmation modal.
5. **System pages:** 404, general error (500), offline, session expired ("Tu sesión terminó, ingresa de nuevo" — Your session ended, sign in again).

## 2. Login (already designed: add states)

- Empty fields on submit → per-field errors.
- "Usuario o contraseña incorrectos." (Incorrect username or password; without saying which).
- Account locked: "Demasiados intentos. Intenta de nuevo en 15 minutos." (Too many attempts. Try again in 15 minutes.) with a countdown.
- Offline: "No pudimos conectar. Revisa tu conexión e inténtalo de nuevo." (We couldn't connect. Check your connection and try again.)
- Loading: button "Ingresando…" (Signing in…).
- Success: redirect (first sign-in → onboarding; otherwise → role Home).
- Deactivated account: "Tu cuenta no está activa. Escríbenos por WhatsApp." (Your account is not active. Message us on WhatsApp.)

## 3. First sign-in (onboarding)

### 3.1 Terms and Conditions modal (blocking)

- **Minor variant:** guardian's first name, second name, first surname and second surname (L72), document type (CC or TI) and number, and relationship (select: Madre, Padre, Tutor legal, Otro — Mother, Father, Legal guardian, Other) + statement "Acepto como representante legal de {nombre}" (I accept as legal representative of {name}).
- **Adult variant:** accepts on her own behalf.
- **New version variant:** "Actualizamos los términos" (We updated the terms) with a summary of changes.
- Two checkboxes: **Términos y condiciones** (Terms and conditions) and **Política de tratamiento de datos** (Data processing policy), each with a "Leer" (Read) link that opens the full text in a scrollable sheet.
- Errors: unchecked box, incomplete guardian data, or invalid document.
- Cannot be closed with X or by tapping outside; "Cerrar sesión" (Sign out) option.
- Success: moves on to the personal data form.

### 3.2 Personal data form (multi-step)

"Paso 2 de 5" (Step 2 of 5) indicator, "Atrás" (Back) and "Siguiente" (Next) buttons, progress saved when advancing.

1. **Identity:** date of birth (required; date picker), profile photo (optional; camera or gallery, circular crop, preview, remove).
2. **Contact:** athlete's mobile (optional), address by parts (L71; ADR-0022), neighborhood, city.
3. **Guardian:** mobile (required if a minor); "Agregar segundo acudiente" (Add second guardian) (name in four fields, relationship, mobile).
4. **Emergency:** name in four fields and mobile (required).
5. **Health (optional, sensitive data):** EPS, blood type (select), allergies, medications; injuries, with a switch and the name and date of each one; medical conditions, with a switch and which (L104). Note: "Es opcional. Solo lo ven la administración y tus entrenadoras." (It's optional. Only the administration and your coaches see it.)
6. **Summary:** all data with "Editar" (Edit) per section and "Confirmar" (Confirm).

Cases: invalid or future date; mobile with invalid format; photo too large or unsupported format; photo upload error with "Reintentar" (Retry); **date of birth indicating adulthood on an account marked as a minor** (informational notice: "La academia revisará tus datos" — The academy will review your data); success → choose plan.

### 3.3 Choose plan

- Package cards for **her modality and level** (for both if she has both): name, classes per month, price; selected / not selected.
- **"Agregar clases personalizadas"** (Add private classes) toggle → quantity selector (+/−) with unit price and highlighted quantity bundles ("Ahorra $X" — Save $X).
- **Monthly summary:** package + private classes = total in COP; note "Pagas del 1 al 5 de cada mes" (You pay from the 1st to the 5th of each month).
- Cases: no packages configured for her level ("La academia aún no configuró tu plan. Escríbenos por WhatsApp" — The academy hasn't set up your plan yet. Message us on WhatsApp); no package chosen; save error; success → install app.

### 3.4 Install the app and enable notifications

- iPhone guide ("Compartir → Agregar a pantalla de inicio" — Share → Add to Home Screen, with illustrative screenshots) and Android ("Instalar app" — Install app).
- Notification permission request with an explanation ("Te avisamos de tus clases y pagos" — We'll notify you about your classes and payments).
- Cases: permission granted (success); **permission denied** (how to enable it from settings); unsupported browser; "Ahora no" (Not now) → discreet reminder on Home.

## 4. Athlete

### 4.1 Home

- Subscription status and current period.
- **Monthly payment card** in each state: Pendiente (Pending, with days left until the 5th), Vencido (Overdue, after the 5th), Por confirmar (Awaiting confirmation), Confirmado (Confirmed), **Rechazado** (Rejected; reason + "Subir de nuevo" — Upload again).
- Classes **purchased, taken, and remaining** with a progress bar.
- Upcoming classes (group and private).
- Purchased private classes not yet booked, with "Agendar clase" (Book a class; ADR-0038).
- **"Cambios en tus clases"** (Changes in your classes): cancelled classes, their reason and their make-up (ADR-0038).
- Empty: no plan, no upcoming classes. Notice if notifications are disabled.

### 4.2 My classes

- List view and week view; filters: group, private.
- Class detail: group or coach, date and time; when a group class does not happen, why and when it is made up (L76). No place (ADR-0036), and attendance is not shown to the athlete yet.
- Empty: "No tienes clases programadas" (You have no scheduled classes).

### 4.3 Payments

- **Current month:** total with breakdown (package + private classes), **active Bre-B keys** (one or several, each with its label and, when it has one, its "Titular" (account holder) with its own copy button, L60) with a **copy icon** next to it (on tap: icon turns into a check and a "Llave copiada" toast; ADR-0034), due date, status.
- **Upload receipt:** camera or file, with "Fecha del pago" (payment date) and "Referencia de la transferencia" (transfer reference) optional (L60) → preview → compression → upload with progress → success "Comprobante enviado. Queda Por confirmar" (Receipt sent. It is now Awaiting confirmation).
  - Errors: unsupported format, file too large, upload failed ("Reintentar" — Retry), offline, a receipt awaiting confirmation already exists.
  - Modal "¿Reemplazar comprobante?" (Replace receipt?) if she uploads another while one is awaiting confirmation.
- **History** by month with status badges; empty "Aún no tienes pagos" (You have no payments yet).
- **Payment detail:** status timeline with date and time, receipt (or "Comprobante eliminado por antigüedad" — Receipt deleted due to age), rejection reason.

### 4.4 My plan

- Current plan for the month.
- **Change plan for next month:** same selector as onboarding; notice "Aplica desde el 1 de {mes}" (Applies from the 1st of {month}).
- Scheduled change visible with a "Cancelar cambio" (Cancel change) option (confirmation modal).
- Success: toast "Tu plan cambia el 1 de {mes}" (Your plan changes on the 1st of {month}).

### 4.5 My account

**"Mi cuenta"** (My account) module (ADR-0035), the same for athlete, coach and admin:

- **View and edit** own personal data by section (identity, contact, guardian and emergency for athletes, optional health), each with its own form, "Guardar" and "Cancelar". What the academy registered is read-only, with "Cargado por el club"; ADR-0035 has who changes what (L89).
- **Profile photo:** change (camera or gallery, crop) and remove (confirmation modal).
- **Username and password:** shown read-only with the note "Tu usuario y contraseña los gestiona la academia" (ADR-0006, ADR-0007).
- **Notifications:** permission status and "Activar".
- Cases: per-field validation, server error, "¿Salir sin guardar?", success toast "Datos actualizados"; if the date of birth changes and no longer matches the minor flag, notice "La academia revisará este cambio".

### 4.6 Documents (ADR-0033)

- **"Mis documentos"**: what the academy asks, "Pendiente" (Pending) or "Entregado" (Delivered), with how many are missing. A pending one has "Subir" (Upload); a delivered one, its file (PDF or photo, size, date) with "Ver" (View), "Reemplazar" (Replace) and "Eliminar" (Delete). One no longer asked keeps its file, with "Ya no se pide" (L88).
- **Upload document:** pick a PDF or photo for that document → compression → progress → success "Documento subido" (Document uploaded).
  - Errors: unsupported format, file too large, upload failed ("Reintentar"), offline.
  - "¿Reemplazar documento?" (Replace document?) modal when that document already has a file.
- **Delete own document** (ADR-0036): confirmation modal ("¿Eliminar documento?" — Delete document?) → success toast "Documento eliminado" (Document deleted); error with "Reintentar".
- Empty: "Nada por entregar" (Nothing to deliver).

## 5. Coach

### 5.1 Home

- Today's classes (time, group, number of athletes) with a "Tomar asistencia" (Take attendance) button.
- Private classes assigned today and upcoming, and the cancelled ones with who cancelled them (ADR-0038, L90).
- Empty: "No tienes clases hoy" (You have no classes today).

### 5.2 Take attendance

- Group list: photo, name, present / absent; "Marcar todas presentes" (Mark all present); counter "12 de 15" (12 of 15).
- **Offline:** banner; each mark stays **"Pendiente de sincronizar"** (Pending sync); when the network returns, "Sincronizando…" (Syncing…) and then "Sincronizado" (Synced).
- **Conflict:** "Otra persona cambió esta asistencia" (Someone else changed this attendance) (shows the final value and who changed it).
- Save: success (toast), error (retry), "¿Salir sin guardar?" (Leave without saving?) modal.
- Empty: group with no athletes.

### 5.3 My athletes

- List with search and level filter, a call to the emergency contact and the mark of a health alert; profile with emergency, health, groups, attendance and contact (ADR-0036, L82).
- Health is visible only to the coach of one of her groups that day; for any other coach the athlete does not exist.

### 5.5 My account

Same module as 4.5, with names, document, mobile phone, photo and notices (L89), and the same card of "Mis documentos" as the athlete (L90). "Mis documentos" is the one of 4.6, with the list of the coaches (L88).

### 5.4 Schedule

- Week with group and private classes, closures, cancelled classes and make-ups.
- **"Mis horas" (My hours, L76):** the hours the admin gave her, read-only.

## 6. Admin

### 6.1 Home

- Indicators: payments awaiting confirmation, overdue payments, active athletes, today's classes.
- Alerts: date of birth that doesn't match the minor flag; athletes without a plan; pending terms acceptances.

### 6.2 Athletes

- **Table/list:** search, filters (modality, level, payment status, active/inactive), sorting, pagination; empty and "no results".
- **Create athlete (form, ADR-0036):** required fields only **first name**, **first surname**, **document type** (select: CC · Cédula de ciudadanía, TI · Tarjeta de identidad, RC · Registro civil) and **document number**; middle name and second surname optional; error if that type + number already exists; **"Es adulta"** (Is an adult) flag (default no), discipline, modality, level and **group** assigned by the admin, all optional (L50, L59); the second modality is added later in the profile.
  - Optional collapsible section **"Datos adicionales (opcional)"** (Additional data, optional) with what the academy already has: date of birth, mobile phone, address, one or two guardians and emergency contact. Not health, which waits for the authorization (L92). The athlete reviews it and completes the rest in onboarding.
  - Errors: required fields, document already registered, document format.
  - **Success: credentials card** with generated username and password, copy button, notice "Entrégalas a la deportista. No se volverán a mostrar." (Give them to the athlete. They won't be shown again.)
- **Athlete profile** with tabs: Datos · Salud · Plan y nivel · Pagos · Asistencia · Personalizados · Documentos · Términos (Data · Health · Plan and level · Payments · Attendance · Private classes · Documents · Terms — version, date, who accepted). Salud and Términos are only read, and with Datos they say when she has not completed them (L92). In Datos, "Corregir" opens the contact, the guardians or the emergency contact (L96).
  - **Change level or modality:** modal with current level → new, confirmation and toast.
  - **Edit data:** form with "¿Salir sin guardar?" (Leave without saving?).
  - **Documents tab:** upload a document for the athlete, view, **delete one** (confirmation modal) and **delete all of the athlete's documents** (destructive modal with typed confirmation); success and error for each action.
- **Change status (ADR-0036):** "Pasar a Inactiva" action (confirmation modal with required reason) and "Retirar" (destructive modal with required reason: "Se borrarán sus documentos de inmediato. Esta acción no se puede deshacer.", typing "RETIRAR" to confirm); success with the new status "Inactiva" or "Retirada". On Inactiva the documents are kept; the admin can delete them from the Documents tab.

### 6.3 Coaches

- List, creation (same name and document fields; always an adult) with credentials card, profile with assigned groups and private classes, deactivate (destructive modal), reactivate, and delete when there is no history (ADR-0036).

### 6.4 Packages

- **Standard packages:** list by modality and level; create/edit in a sheet (name, modality, level (Prelevel, 1–5) or Recreativo — Recreational, classes per month, price); delete with a modal ("Las deportistas con este plan…" — Athletes on this plan…).
- **Private classes:** unit price (starts at $45.000) and quantity bundles (X classes → price, with calculated savings).
- Cases: invalid price, duplicate package for the same level, deleting a package in use (blocked with explanation), success with toast.

### 6.5 Groups and timetables

- Groups by discipline, with one or more levels (ADR-0010, L84); days and times; coach.
- **Weekly view** of all groups and private classes, with closures, cancelled classes and make-ups, week by week (L76).
- Cases: several groups at the same time in a single card, with no clash warning (L65), group without a coach, deleting a group with athletes (modal), success.
- **Academy hours (ADR-0038):** usual week with several ranges per day, closures and extra hours by date, upcoming holidays to close or not, and classes to be made up. Each coach follows these hours by default (L81): her screen shows them, and lets the admin give her hours of her own or take her out of the personalized classes.
- **Changes that affect classes:** dialog with the classes affected and "¿Se reponen?" (Are they made up?) before confirming.

### 6.6 Private classes

- **Book (admin for an athlete, or the athlete herself; ADR-0038):** athlete (only with available credits, shows how many), coach, date and hour, offering only the free ones.
- List of upcoming and past; reschedule and cancel (modal).
- Cases: no credits, an hour somebody else just took, less than 24 hours left (athlete), success.

### 6.7 Payments

- **Inbox** with the tabs "Por confirmar", "Confirmados" and "Rechazados" (Awaiting confirmation, Confirmed, Rejected; L61).
- **Receipt viewer:** image with zoom or PDF, payment data (athlete, month, expected amount, submission date, and the payment date and reference when she wrote them).
- **Confirmar** (Confirm; confirmation modal → toast) and **Rechazar** (Reject; reason required, with quick options: incorrect amount, illegible, transfer not received, other).
- **"Registrar pago manual"** (Register a manual payment; ADR-0037, L61), here and in the profile of the athlete: warning that there is no receipt and a required reason.
- Filters by month and overdue; history of each payment.
- Empty: "No hay pagos por confirmar" (No payments awaiting confirmation).

### 6.8 All athletes' documents

- Two lists, "Deportistas" and "Entrenadores", with **what the academy asks**: add, correct the name, "Dejar de pedir" (Stop asking) and "Volver a pedir" (Ask again), and how many delivered each one (L88).
- Below, every delivered file with a search (person or document) and the date.
- **Delete all documents of all athletes:** destructive modal showing the count ("Se eliminarán 128 documentos de 42 deportistas. No se puede deshacer.") and asking to type "ELIMINAR"; result (all or nothing, ADR-0033).

### 6.9 Attendance

- View and correct by class or by athlete; log of who changed what.

### 6.11 My account

Same module as 4.5, with names, document, mobile phone, photo and notices. The admin corrects her own names (L89).

### 6.10 Settings

Admin-configurable parameters (ADR-0036; business values are settings, not code):

- **Last day to pay:** day of the month (default 5), from the next month on (L94).
- **Payment reminders:** frequency in days and hour, after the due window.
- **Class reminder:** lead time (default 1 hour).
- **Receipt retention:** months (default 12); **size limits:** receipts 5 MB, documents 10 MB (L57).
- **Attendance:** days a coach has to mark a class (default 7, L67).
- **Private classes:** notice for the changes of the athlete (24 to 72 hours, default 24; ADR-0038). The length stays at 60 minutes (L94).
- **Private class price:** single class price (default $45.000; same value as 6.4).
- **Bre-B keys:** list of keys (optional label + key); **add** (form validating format and duplicate key) and **delete** one or several (confirmation modal); the last key cannot be deleted (explanatory message); success and error. Initial `@3232940600`.
- **Terms and policy:** current version, publish new version (modal: "Todas las usuarias deberán aceptarla de nuevo" — All users will have to accept it again).
- Each section with save, success, and error.

## 7. New components

- Dialog, confirmation dialog, and destructive dialog with typed confirmation.
- Sheet (side on desktop, bottom on mobile).
- Step stepper.
- File upload with camera, preview, progress, and error.
- Image viewer (zoom) and PDF viewer.
- Date and time picker.
- Weekly calendar.
- Data table with filters, sorting, and pagination.
- Indicator cards with progress bar.
- Quantity selector (+/−).
- Price summary in COP.
- Payment status badges: Pendiente, Vencido, Por confirmar, Confirmado, Rechazado (Pending, Overdue, Awaiting confirmation, Confirmed, Rejected; success and warning colors with AA contrast).
- Status timeline.
- Avatar with photo and initials.
- Credentials card with copy.
- Offline banner and sync indicator.
- Install-the-app and enable-notifications prompts.
- User menu, tooltip, search box, form error summary.

## 8. Views added to scope (ADR-0036)

- **Notifications center** (all roles; ADR-0039), opened from the bell of the header: list of read and unread notifications, mark as read; empty, loading and error.
- **Audit log viewer** (admin): who changed what and when, with filters by user, entity and date; empty, no results and error.
- **Admin accounts management** (admin): list, create with credentials card, deactivate (confirmation modal); validation errors, success and error.
- **Sent reminders history** (admin): reminders sent by type, athlete and date with how far each one got ("Enviado", "Solo en la app", "No salió"); empty and error.
- **Unlock account** (admin): accounts locked by failed attempts (ADR-0007) with "Desbloquear" (Unlock; confirmation modal); success toast and error.
- **Reactivate athlete** (admin): from "Retirada" or "Inactiva" (with the reason shown), confirmation modal; success toast and error.
- **Private class credits** (athlete): purchased, scheduled, taken and remaining private classes for the month; empty ("no credits") and error.

## To define before designing

- **Uploaded document types**: closed, the admin decides them (ADR-0033, L88). Who uploads them is defined (ADR-0033); the athlete can delete her own (ADR-0036).
