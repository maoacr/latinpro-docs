---
title: Requirements log
description: The owner's requirements and corrections, quoted verbatim and in order.
---

Entries are appended, never edited. Quotes keep the owner's original language and wording.

## L1 — 2026-12-26 — Kickoff

> En este folder vamos a construir un sistema de gestion de deportistas, pagos, inscripcion a torneos y otra serie de features para una academia de Gimasia artistica y Porras, pero antes de escribir una sola linea de codigo quiero que tengas muy clara la arquitectura con la que vamos a  trabajar , datos, servicios, integraciones, frameworksy  librerias , deploys, seguridad, acesibilidad, diseño, SEO, etc.. por lo que primero vamos a charlar tu y yo y te voy a contar todo lo que tengo en mente para que luego puedas escribir el codigo, este folder /latinpro es un folder paraguas para diferentes repositorios cada uno con su remoto independiente,
>
> -pwa
> -docs
>
> En el repo de /docs vas a inicializar un proyecto de Astra llamado Startlighht que es un template para documentacion y alli lo limpiaras y empezaras a organizar y estandarizar todas las desiciones tecnicas del proyecto que vayamos tomando y de la misma manera lo puedes usar para consultarlo o asegurarte de que no se te pase algo que no hallas guardado en engram por alguna razon y todo siempre debe estar sync engram, docs y pwa

## L2 — 2026-12-26 — Remotes and package manager

> yo los creo en mi github y te comparto los remotos, te dije que antes de hacer cualquier cosa vamos es a charlar porque necesito que entiendas a la perfeccion todo lo que estamos buscando hacer

Package manager chosen: **pnpm**.

## L3 — 2026-12-26 — Initialize docs now

> inicializa el proyecto de docs de una vez para que no se piereda nada de la data en alguna compactacion

## L4 — 2026-12-26 — Commit and docs language

Owner chose: initial commit in `docs` now (local only), and **bilingual documentation (i18n)**.

## L5 — 2026-12-26 — Landing, account provisioning, credentials

> el index o punto de entrada en efecto es una landing de la academia y seguramente en el Navbar y algun oto lugar estara el link para ingresar o haecer login en el sistema como usuario registrado, es importante aclarar que El admin, registra una nueva deportista y con los datos basicos, Primer nombre obligtorio, segundo nombre opcional, primer apellido, segundo apellido y esto sera suficiente para crea el registro en el sistema que a su vez retornara o respondera con los datos iniciales con los que se podra loguear la deportista y de la misma manera el registro de los entrenadores, el nombre de usuario cumplira con una estructura definida pimernombre+primerapellido+primeraLetraDelSegundoApellido y de esta manera evitar que existan usuarios duplicados y la contraseña sera el documento de identidad de la niña. por ahora los usuarios deportistas no podran realizar cambios en esta configuracion.


## L6 — 2026-12-26 — Answers on account provisioning

- Username collision: add more letters of the second surname.
- Normalization: lowercase, no accents, ñ→n, no spaces.
- Password: the ID document, permanent (as originally stated).
- Minor accounts: the athlete uses the account; guardians have no account.

## L7 — 2026-12-26 — Landing design tool

> El diseño del index lo trabajaremos con Claude Design

## L8 — 2026-12-26 — Username collision fallback

When second-surname letters run out, or there is no second surname: numeric suffix starting at 2 (owner chose the recommended option).

## L9 — 2026-12-26 — Training modalities, levels, packages, personalized classes

> Existen dos modalidades de entrenamiento, Competitivo y Recreativo, para cada una hay diferentes condiciones o reglas de negocio, Competitivo es NIvel de 1 a 5 donde la academia elebra promomciones de nivel cada año pero el Admin podria modificarlo claramente en cualquier momento, Luego la cademia vender paquetes de x cantidad de clases por mes y ademas vendes algo que llaman "Personalozados" que basicamente son clases exclusivas entre el entenador y la deportista enfocadas y dirigidas con objetivos super especificos y tienen un valor adicional al paquete base del mes. cada deportista podra facturar la cantidad de clases personalizadas que quiera de manera mensual. el valor de cada clase personalizada tiene un costo inicial de 45.000 pero es otro dato mas que es configurable desde el Admin, ademas de que existen tambien paquetes de clases que podran ser creadas y configuradas desde el admin y entre mas clases compre, el precio podria ser mas avorable para el deportista, paquetes podran ser creados y administrados CRUD por el admin al igual que los paquetes de clases estandar de tipo Recreativoy de tipo Competitivo por cada nivel 1 - 5

## L10 — 2026-12-26 — Disciplines, schedules, reminders, answers

> Por ahora podriamos trabajar sobre las dinamicas de la gimnasia y luego planeamos la implementacion d las Porras que es un proceso que hasta ahora esta comenzando en la academia pero basicamente hay un cobro por la mensualidad de las clases de Porras y ya la niña que quiera mejorar en sus condiciones fisicas y deportivas paga un paquete de personalizados al igual que lo hace una gimnasta.
>
> La app tamien deberia servir para enviar notificaciones de recordatorio de sus clases programadas tanto grupales como personalizados ademas de que el admin puede configurar todo esto desde el panel administrador decir que grupo/ diciplina y niveles entrenan que dias de la semana y a que horas.

- Recreativo has no levels: a single group.
- An athlete can hold both modalities at the same time.
- Unused classes of a monthly package are lost when the month closes.

## L11 — 2026-12-26 — Country, personalized scheduling, reminder channel

- Country and currency: Colombia, COP.
- Personalized classes are scheduled by the admin.
- Class reminders: PWA push notifications.

## L12 — 2026-12-26 — Payments by transfer and receipt

> No hay facturacion ni nada que tenga que ver con Dian, simplemente el deportista transfiere y adjunt el comprobante de  pago, el sistema notifica al Admin para que verifique o confirme los pagos y los pase a estado "Confirmado" , Todos los pagos se deben realizar los primeros 5 dias de cada mes, de ahi en adelante , el sistema enviara recordatoris de que esta pediente realizar el proceso de pago con una frecuencia configurable en dias y hora , y la persona recibira la notificacion hasta que adjunte el comprobante de pago y su esta sea "Por confirmar" o algo por el estilo porque quiere deir que ya adjunto y envio o registro un pago.
>
> Por el lado del admin, el sistema si guarda y relaciona la fecha en la que el deportista realiza el registro del pago, y todos los datos relacionados con la misma para desde la UI tanto del admin como del deportista poder usar esta data para informar el estado de su suscripcion , proximas clases, cantidad de clases compradas, cantidad de clases tomadas, restante de clases, periodo lectivo de la suscripcion y poder mostrar desde la UI y el diseño de la mejor manera posible la data que aporte valorsin ser redudante o confusa

## L13 — 2026-12-26 — Receipt rejection, attendance, plan selection, non-payment

- Receipt rejection: admin rejects with a reason (recommended option).
- Attendance: coach or admin.
- Non-payment: nothing else, only reminders.

> La primera vez que la deportista ingresa al sistema, podrá ver los paquetes disponibles configurados previamente por el administrador, además de poder activar el toggle de agregar clases personalizadas y configurar la cantidad para que el mismo sistema le indique cuánto es el total de ese mes. En todos los meses, el usuario podrá cambiar de plan si así lo quiere y modificar la cantidad de clases personalizadas para el siguiente mes.

## L14 — 2026-12-26 — Package eligibility, personalized pricing, scheduling

- Packages: the athlete only sees those of her modality/level.
- Personalized classes are scheduled by the admin afterwards.
- Personalized pricing:

> El administrador previamente va a configurar el valor de cada clase adicional de personalizados, además de crear los diferentes precios por X cantidades o llamados paquetes de clases, para que a la deportista le haga ir más económico.

## L15 — 2026-12-26 — File compression, conversion, and retention

> creo que como se van a almacenar archivo en la DB, seria muy interesante poder tener un sistema efectivo y eficiente de compresion y conversion para los documentos .pdf e imagenes que se van a guardar en la base de datos para que sea mas eficiente el almacenamiento de los archivos ademas de que va a ser neceario guardar por ejemplo las imagenes de los comprobantes de las transferncias por muchisimo tiempo, podriamos evaluar si guardarlas por 6 mese o un año y luego borrarlas de la base de dafortma auomatica, PDF: sí, puede que necesitemos que sean más persistentes o guardarlos más tiempo, por lo menos hasta que la deportista sea dada de baja del sistema por el administrador.

## L16 — 2026-12-26 — File storage answers

- Storage: Supabase bucket.
- Receipt image retention: configurable by the admin, default 12 months.
- Athlete PDFs: deleted immediately when the admin deactivates the athlete.

## L17 — 2026-12-26 — Supabase Auth and docs remote

> tambien usaremos el modulo de Auth de Supabase, este es el remoto de /docs: git remote add origin https://github.com/maoacr/latinpro-docs.git

## L18 — 2026-12-26 — Database

> Si, es el Postgres de Supabase

## L19 — 2026-12-26 — Deploy

> el despliegue lo vamos a hacer en vercel

## L20 — 2026-12-26 — Framework and docs hosting

- PWA framework: Next.js (App Router).
- Docs site: Vercel too.

## L21 — 2026-12-26 — Supabase environments

> en Supabase tendremos dos proyectos separados, uno para produccion y otro para apuntar en entorno de desarrollo

## L22 — 2026-12-26 — Terms and conditions on first login

> Creo que, para solucionar el punto número 4, cuando identifiquemos que el usuario está haciendo el primer login apenas entra y se registra, lo primero que va a haber después de hacer login es un pop-up o modal que se llame "Términos y Condiciones", donde tenga que hacerle el check y aceptar, para que, de esta manera, en la base de datos quede registrado con fecha y hora el momento en el que la persona encargada de esa cuenta haya aceptado todos estos términos.

## L23 — 2026-12-26 — Consent answers

- Minors: guardian data + legal-representative declaration.
- Two separate checkboxes: Terms and Data Processing Policy.
- New terms version: accept again on next login.

## L24 — 2026-12-26 — Minor by default

> La academia es para niñas, principalmente menores de edad, por lo que creo que lo mejor es que, por defecto, el sistema entienda que son menores de edad cualquier persona que se inscriba en el sistema (a menos que el administrador lo que va a registrar es el caso contrario, en caso de que la persona que está creando sea un adulto).

## L25 — 2026-12-26 — Personal data form after consent

> No quiere decir que no necesitemos el dato de la fecha de nacimiento. Lo que pasa es que, en el primer login del deportista, luego de aceptar los términos y condiciones, lo primero que debe hacer es completar el formulario de todos los datos personales. En este caso, no hemos definido qué campos son los que vamos a solicitar, pero claramente está la fecha de nacimiento para que el sistema deduzca la edad de la deportista.

## L26 — 2026-12-26 — Personal data fields

Owner selected: date of birth, profile photo; athlete's mobile, address, neighborhood, city; guardian's mobile, second guardian; EPS, blood type (RH), allergies, medical conditions or injuries, medications, emergency contact (name + mobile). Not selected: place of birth, nationality, email, guardian email, school, grade, uniform size, referral source.

## L27 — 2026-12-26 — Events to phase 2

> creo que esto de los eventos lo podriamos dejjar para una segunda fase y nos concentramos en hacer de manera optimizada este alcance que llevamos

## L28 — 2026-12-26 — Phase 1 technical choices

- UI: Tailwind CSS + shadcn/ui.
- Quality: Vitest + Playwright + GitHub Actions.
- Accessibility: WCAG 2.2 AA.
- Offline: also mark attendance offline.

## L29 — 2026-12-26 — Claude Design work started

> Debes saber que ya empece a trabajar con Claude Design tambien

## L30 — 2026-12-26 — Claude Design scope and handoff

- Scope: complete design system.
- Handoff: link to the Claude Design project.

> Seguramente te paso el link

## L31 — 2026-12-26 — pwa remote

> https://github.com/maoacr/latinpro-pwa.git

## L32 — 2026-12-27 — Design link, mobile-first

> el diseño que debe ser mobilefirst esta en https://claude.ai/artifact/MUMyuKapq1qwzUdhghEBhH#page-dcb81aee8d83, aqui encuentras mobile y desktop

## L33 — 2026-12-27 — Design export and stack reconfirmed

Owner exported the design to `latinpro/design/`.

> recuerda todas las directrices del proyecto y desiciones, vamos con tailwind y Shadcn

## L34 — 2026-12-27 — Design adjustments

- Text colors: lighter variants only for text.
- Field borders: lighter border only on form fields.
- "Recordatorios por WhatsApp" switch: remove; reminders only by push.
- "Torneos" in the bottom bar: show as "Próximamente".

## L35 — 2026-12-27 — IPv4 and env variables

> no veo el archivo .env.example en el proyecto con todas las variables que debo colocar, recuureda que la comuncacion con supabase es por el prooco; ipv4 y no ipv6

## L36 — 2026-12-27 — Login design exists; nothing is invented

> espera, revisa bien el artifact porque si h y un diseño para la vista de login
>
> cuidado con eso ,
>
> no estaoms invetando NADA

## L37 — 2026-12-27 — Login design adjustments

Design export now includes "Login · móvil", "Login · tablet", "Login · escritorio".

> hay tres, se llama login movil, tablet  y escritorio

- Login with **Usuario** as decided (ADR-0006), not email.
- "¿Olvidaste tu contraseña?" opens the academy WhatsApp.
- Keep the desktop text mentioning "tus torneos".

## L38 — 2026-12-27 — Design brief for Claude Design

> Mientras dame una lista detallada de todos los componentes y layouts o paginas necesarias para darle la instruccion a claude design para que trabaje en ellas y poder avazar con eso.
>
> Que cubran todos los caos de uso tambien de successs y error, modales, forms, etc...

Recorded in [Design brief](/project/design-brief/).

## L39 — 2026-12-27 — Athlete documents

> Los documentos del deprtista los sube o se suben desde el prefil del deportista en una seccion o modulo llamado documentos, pero claro el admin tambien tendra la facultad de subir o eliminar uno o todos los documentos de alguien o de todos con confirmacion de la accion siempre claro

## L40 — 2026-12-27 — Bre-B transfer key

> la llave para la transferencia es del sistema Bre-B : @3232940600

## L41 — 2026-12-27 — Copy icon for the Bre-B key

> el sistema lo debe mostrar con el icono de copy para facilitar  un poco la accion

## L42 — 2026-12-27 — Multiple Bre-B keys

> ademas de que el admin podra agregar o eliminar una o mas laves al sistema cuando quiera

## L43 — 2026-12-27 — My account module

> cada rol tiene el modulo de los datos de su propia cuenta para administrar su informacion personal

## L44 — 2026-12-27 — Production domain

> En este caso, cual seria el  NEXT_PUBLIC_SITE_URL=  teniendo en cuenta que debe funcionar en el localhost y ademas en produccion dentro del dominio https://somoslatinpro.com/login

Production domain: `https://somoslatinpro.com` (login at `/login`). Dev Supabase project: `latin-dev`.

## L45 — 2026-12-27 — Answers on the management design review

Review of the management design export (187 artboards) against the ADRs. Recorded in [ADR-0036](/decisions/0036-design-review-decisions/).

> ESTOS DISEÑOS SON UNA GUIA IMPORTANTE PERO LA LOGICA DE NEGOCIO Y FUNCIONAMIENTO DEL SISTEMA ES EL QUE HEMOS PLANTEADO AQUI

- ADR business rules override the design; the design is the visual guide (username, "Próximamente", "Confirmado", multiple Bre-B keys, retention in months, editable "Mi cuenta", direct plan change).
- No "Elige tu disciplina" in onboarding: the admin assigns discipline, modality and level; cheerleading stays in phase 2.
- Athlete registration by the admin requires only first name, first surname and ID document number; other personal data optional at creation, the athlete completes the rest in onboarding (supersedes "No preload").
- No early-payment discount; payment reminders start on day 6.
- Athlete documents do not expire; the athlete can delete her own documents with confirmation.
- No rooms in schedules.
- Receipt upload is the image/PDF only; no extra fields.
- Two athlete states besides active: "Retirada" and "Inactiva", each with a reason; the admin can reactivate.
- The coach sees contact and emergency data, health, documents and attendance of her athletes; not payments.
- Class reminder 1 hour before.
- Added to phase 1: notifications center, audit log viewer, admin accounts management, sent reminders history, unlock locked account, reactivate athlete, personalized-class credits view.
- Business values are admin-configurable parameters, not code:

> hay varios datos o valores que deben ser parametros configurables desde el adminn como la frecuencia de recordatorios despuse de la fecha de pago queson los primeros 5 dias de cada mes, El admin solo necesita el primer nombre, apellido y numero de documento para crear o dar de alta una deportista en el sistema. luego la deportista entrara al sistema y completara sus datos personales pero si el admin los tiene tambien los puede registara desde el inicio sin problema

## L46 — 2026-12-27 — ID document types and Inactiva documents

> 1. tipo de documento: CC : Cédula de ciudadania y TI : Tarjeta de Identidad.
> 2. Si
> 3. Se conservan hasta que se decida eliminar del sistema o dar de baja

## L47 — 2026-12-28 — First admin script

> si, dame el script para crear el primer admin

Implemented in `pwa` (commit 9d42d90); see ADR-0015.

## L48 — 2026-12-28 — Navigation, role areas and lockout

- Login works end to end on latin-dev ("funciona perfecto").
- Coach and athlete tablet/desktop: side rail from their "inicio" artboards.
- Lockout per IP: 30 attempts / 15 min (per username stays 5).
- Access to another role's area:

> porque alguien querria cambiar de rol ? para eso existen loz niveles de permiso cada rol con sus funciones dentro del sistema , nisiquiera deberia existir la opciones de "Otro rol
> "

No role switching exists; a manually typed URL of another role's area silently redirects to the user's own home.

## L49 — 2026-12-28 — Groups per level and reminder defaults

Questions: several groups with the same discipline, modality and level (different coaches/days)? Payment reminder defaults every 2 days at 9:00 from day 6?

> 1. Si se podria dar ese caso, todo siempre configurable desde el Admin.
> 2. si me sirven esos valores iniciales

## L50 — 2026-12-28 — Athlete registration decisions

- Discipline, modality and level are optional at registration (admin assigns them later).
- One modality per registration; the second is added later from the athlete profile.
- List search: name or username only (not document).
- Document number: digits only, 6 to 15.
- The form shows a username preview, noting it may change if it already exists.
- Admin tablet/desktop keeps the current admin structure; the side rail is one component in collapsed (tablet) and expanded (desktop) states.

> respecto a la barra lateral estas confundido porque basicamente es la misma solo que en estados diferenntes, extendida y contraida, camibia un poquito la distribucion pero en esencia es la misma

## L51 — 2026-12-28 — Manual payments, credits and monthly charge

> Pago manual: ¿el admin puede registrar un pago sin comprobante?
> Rta: Si pero debe quedar la advertencia y el log de que se acreito un pago de forma manual sin haber recibido el comprobante por parte del cliente.
> Créditos de personalizados: si se cancela una clase, ¿se devuelve el crédito? ¿Importa quién cancela? Creo que si se cancela una clase Si se debe devolver el credito pero el unico que puede cancelar clases es el Admin y deja el registro del motivo de la cancelacion y esto es informado a las deportistas que afecte, pero si la clase es perdida por inasistenia de la gimnasta, esto no devuelve el credito.
> Cobro del mes: ¿se genera el día 1 con el plan vigente?, Si

## L52 — 2026-12-28 — Returned credits carry over one month

> Si fue cancelada por el admin entonces si podra ser reagendada paara el mismo mes o el mes siguiente

## L53 — 2026-12-28 — Admin follows its own artboards

- Admin tablet/desktop follows the "Admin · …" artboards completely (rounded rail, 40 px icon logo, avatar above the title, no "Rol" card), like coach and athlete. Supersedes the L50 answer "Mantener la Estructura admin actual".
- Admin mobile bottom bar follows the "Admin · movil · …" artboards.

## L54 — 2026-12-28 — Status reasons and level history

- Status reasons (Inactiva and Retirada) are a fixed list: Lesión, Cambio de ciudad, Motivos económicos, Cambio de academia, Otro. "Otro" opens a required free-text field.
- Level changes keep a history; the admin sets the effective date ("Aplica desde"). The current level is the latest entry whose effective date is on or before today.

> crea los diferentes items de la lista como me muestras, agrega cambio de academia y si escogen otro, se abre un campo para escribir cyal es el motivo que no esta en la lista.
>
> guardemos el historia y que el admin pueda determinar desde que fecha aplica el cambio de nivel

> si

Confirmed: the effective date may be in the past (backdating) or the future (scheduled change).

## L55 — 2026-12-28 — Admin "Más" screen and coach/athlete mobile

> 1, si, usa esa lista.
> 2. si

- Admin mobile "Más" opens the "Estructura movil mas" list (Entrenadores, Paquetes, Personalizados, Documentos, Asistencia, Configuración, Mi cuenta, Cerrar sesión).
- Coach and athlete mobile follow their "Entrenador/Deportista · movil · …" boards (icon header, avatar, inset bar with blue pill), like admin.

## L56 — 2026-12-28 — Scheduled level changes and staff reasons

- A daily job at 00:01 (America/Bogota) applies scheduled level changes on their effective date.
- "Aplica desde" cannot be earlier than the athlete's registration date.
- The admin can cancel a "Programado" change from the level history (with confirmation; audited).
- Deactivating coaches and admins also requires a reason from the same list.

> Cambios de nivel programados: ¿hago una tarea diaria que los aplique en su fecha? : Si, puede ser ejecutado a las 00:01 hrs
> Fechas anteriores al alta: ¿se puede poner un "Aplica desde" anterior a la fecha de alta de la deportista? No
> Cancelar un cambio "Programado": ¿agregamos la opción en el historial? Si
> Motivo al desactivar entrenadores y admins: ¿también lo necesitan, o solo las deportistas? Si, mejor que este .

## L57 — 2026-12-29 — Payment rules

- Personalized price: unit price × quantity, unless an active bundle exists for exactly that quantity (then the bundle price).
- First plan chosen mid-month: the first charge is on day 1 of the next month.
- Inactive or retired athletes get no charge on day 1.
- Bought personalized credits become available only when the payment is Confirmed.
- Manual payment is also allowed when a receipt is already "Por confirmar".
- File size limits (admin-configurable): receipts 5 MB, documents 10 MB.
- A credit returned by admin cancellation counts from the cancelled class's month (same or next month).

> 7. El mes de la lase cancelada y el mes en que se hizo la cancelacion es practicamente lo mismo porque las clases personalizadas por unidad o paquetes es por mes o para el mes que se paga

## L58 — 2026-12-29 — Joining mid-month

> Aqui hay un caso de uso y es que si la niña entre del 1 al 5 de cualquier mes de la academia, entonces paga el paquete normal y completo, pero si entra el 8, 10, 4, 16 y cualquier otro dia del mes, entonces lo que deberia pasar es qe el Admin crea la cuenta de la niña en el sistema y crea de manera manual la cantidad de clases que le quedarian a la deportista para ese mes lectivo y define de que grupo u horario haria parte ademas de escribir manualmente el valor de lo que debera pagar para ese mes, para que este deportista despues de ingresar al sistema pueda ver este valor y pago pendiente por un valor diferente a los paquetes completos normales y apartir del siguiente mes el proceso es el tradicional donde el cobro se empieza a hacer desde el dia 1 y se escogen los paquetes del sistema y todo normal lo que ya hemos hablado

- **Joining mid-month (L58):** an athlete who joins on days 1–5 pays the full package for that month (her first plan applies to the current month and its charge is created right away). One who joins after day 5 gets a **manual first-month charge** created by the admin: number of classes left in the month, group/schedule she joins, and the amount to pay, written by hand; she sees that pending payment after logging in. From the next month everything follows the normal flow (day-1 charge, package selection). This refines L57 "first plan mid-month → first charge next month".

## L59 — 2026-12-29 — Mid-month join: automatic prorated charge (proposal pending details)

> 1. para este caso que es cuando llega un deportista nuevo despues del 5 , El admin podra sociarla a un nivel y a un Deporte y modalidad que empezara a funcionar desde el proximo mes y que para este mes de inscripcion, el Admin define cuantas clases le vende por lo que queda dal mes y cual es el valor de la transferencia que debe hacer para que cuando la deportista entre por primera vez y diligencie sus datos, vea que tiene un cobro pendiente por el valor del restante de las clases de ese mes pero ys sabe cual es su paquete que regira a partir del siguiente mes.
>
> Como el sistema conoce los horarios de clases, el sistema mismo deberia poder hacer la cuenta y definir cuanto debe pagar realmente la persona por las clases restantes a las que realmente pueda asistir ese mes deacuerdo a su fecha de entrada y basados en el paquete que escoja

Owner wants the system to compute the first-month amount from the group's schedule (remaining sessions from the join date) and the package she chooses, instead of an amount typed by the admin. Formula pending confirmation.

Resolved: price per class × classes left in her group's schedule (capped); the admin sets the group at registration; the admin can adjust with a reason (audited).

## L60 — 2026-12-29 — Athlete Pagos screens (P3): fields, account holder, contact, overdue

Owner answers (verbatim choices):

> 1. "Fecha del pago" y "Referencia de la transferencia": — Agregarlas como opcionales (migración)
> 2. "Titular" en la pantalla Bre-B: — Agregar titular a cada llave
> 3. "Contactar a la academia" en un pago rechazado: — WhatsApp de la academia
> 4. "Vencido": — a que se refeeriria con vencido ? → Sí, solo como etiqueta

- Receipt upload gets two optional fields, payment date and transfer reference, stored with the payment and shown to the admin.
- Each Bre-B key gets an optional account holder ("Titular"), set by the admin and shown with its own copy button when present.
- "Contactar a la academia" on a rejected payment opens the academy WhatsApp from settings.
- "Vencido" is a display label only: a pending payment past the due day (setting, today 5, America/Bogota) without a submitted receipt shows as Vencido; no surcharge, block or notice.

## L61 — 2026-12-29 — P3 contact link and admin Pagos (P4) scope

Owner answers (verbatim choices):

> - WhatsApp for "Contactar a la academia": — Alcanza así
> - Bre-B key management in P4: — Sí, en P4
> - "Registrar pago manual": — En la ficha y en el visor
> - Manual payment warning: — Sí, esa propuesta
> - Tabs and filters: — Pestañas + mes + vencidos

- "Contactar a la academia" opens the academy WhatsApp used by the landing and the login (a site constant, not an admin setting).
- Admin Pagos (P4): to-confirm inbox with the tabs Por confirmar / Confirmados / Rechazados, a month filter and an overdue filter; receipt viewer with Confirmar, Rechazar (quick reasons, mandatory reason) and Registrar pago manual; the athlete profile gets a Pagos tab with Registrar pago manual too.
- Manual payment warning: "Vas a confirmar este pago sin comprobante de la deportista. Quedará registrado quién lo confirmó y el motivo." with a mandatory "Motivo del pago manual".
- Settings › Bre-B keys is part of P4: add, edit label and account holder, delete with confirmation (at least one active key).
- Notifying the admin when a receipt arrives (ADR-0012) needs notification infrastructure that does not exist yet: deferred.

## L62 — 2026-12-29 — Environments: preview on latin-dev, production migrated and closed

> crees que debamos realizar migraciones ya o mas adelante cuando esten mas ppulidos los flujos y el sistema

> Listo el pus, lo hice con el valor que esta en Session Pooler

> Listo, usuario creado y funcioonando en producion

- Production (latin-prod) has every migration (pushed through the session pooler, port 5432), the function grants checked (authenticated yes, anon no), its first admin (`pnpm admin:bootstrap`) and the Vercel production deployment with its service role key. It stays closed (admin only) until launch: legal texts first.
- Vercel Preview now has the latin-dev URL, anon key and service role key, so preview deployments work against latin-dev (ADR-0020). The `…-git-main-…` alias is the production deployment of main; a latin-dev preview of main comes from `vercel deploy` without `--prod`.
- Demo data for development only: `pnpm seed:dev-demo -- --project-ref <dev ref>` (refuses any other project; reuses the active package of each catalog slot).
- From now on every new migration goes to latin-dev first and to latin-prod when merged to main; a migration already applied to production is never edited.

## L63 — 2026-12-29 — Admin coaches, groups and schedules

> De ahora en adelante tu estas a cargo del proyecto, como Softfware Engineer y Product owner, y Forware Deploy Engineer , arranquemos a trabajar.

Answer to the proposal of building the groups and schedules screens on a separate branch, following the ADRs where the design differs.

- Order: coaches (every group needs an active one), then groups, then schedules. The automatic first month (ADR-0037, L59) comes after them.
- A coach is registered with the athlete's identity fields (ADR-0006), always as an adult, and her credentials are shown once.
- A group has a **name**, as in the design. It is not unique, because several groups may share discipline, modality and level (L49).
- A group trains on one or more days, Monday to Sunday, each with its start and end time.
- With no rooms (ADR-0036), a clash is a **coach** with two classes at the same time. It shows a warning and does not block saving (design brief 6.5).
- Deleting a group removes its schedule and its athletes' memberships and keeps the charges already created.
- Not decided by the owner yet (see Open topics): deactivating a coach who has groups, and whether a clash should block saving.

## L64 — 2026-12-29 — Automatic first-month charge (P5)

Built under the assignment of L63, following L58 and L59.

- Owner, asked "¿Lo subo con las dos reglas que te sugerí: cobrar el mes de ingreso aunque abra la app después, y 5 días de plazo para el primer pago?": "Si claro, el paso a paso lo diriges tu, tenemos que avanzar con ese MVP para salir a produccion cuanto antes".
- Decided with that answer: the month she joined is charged even if she opens the app in a later month, and the first-month charge is due 5 days after it is created (ADR-0037).

The rest records what was built and the choices made where the ADRs were silent:

- The admin chooses the athlete's group when registering her, or later in her profile. It is optional, because a level may not have groups yet.
- Before choosing, the athlete sees what she pays for the rest of the month and the full total from the next one.
- Join date, amount when she joined on the due days, rounding, adjustment and the cases without an automatic charge: see ADR-0037 (L64 items).
- Example with invented numbers: package of 8 classes for $180.000, group on Tuesdays and Thursdays, joined on Thursday, January 16, 2031. There are 5 classes left, so she pays 180.000 ÷ 8 × 5 = $112.500 in January and $180.000 from February.
- Deleting a group shows how many athletes are really in it, not everyone of its level.
- Not decided by the owner yet (see Open topics): the months between joining and choosing a plan, holidays, and personalized classes in the first month.

## L65 — 2026-12-29 — Prelevel, Porras, level 1 novice and advanced, and the schedule view

> ya di vuelta y probe y en escencia funiona pero creo que hay cosas que corregir o mejorar.
>
> Quiero que sepas varias cosas. Lo primero es que aparte de los 5 niveles, también existe uno que se llama prenivel. Ahora, te voy a dictar cuáles son los horarios de la academia para que los comprendas cómo quedarán conformados los grupos o configurados los grupos en el sistema. Los niños de prenivel entrenan los días martes y jueves de 4 de la tarde a 6 de la tarde. Y los días sábados de 10 de la mañana a 12 del mediodía. Las niñas de porras que es un solo grupo sin importar su edad, y tampoco tienen nivel, entrenan los días martes y jueves de 5:30 p.m. a 7:30 p.m. y los días sábados de 4 de la tarde a 6 de la tarde. Y por último, el nivel 1 de gimnasia está subdividido en novato y avanzado. Los niños de nivel 1 novato entrenan lunes, miércoles y viernes de 3:30 de la tarde a 5:30 de la tarde. Y los niños de nivel 1 avanzado entrenan los lunes, miércoles y viernes de 5:30 de la tarde a 7:30 de la tarde. Para todos los demás niveles, que en este caso serían nivel 2, nivel 3, nivel 4 y nivel 5 de gimnasia, tanto competitiva como recreativa, entrenan los lunes, miércoles y viernes de 3:30 de la tarde a 5:30 de la tarde.
>
> Esto te lo cuento para que entiendas que después de realizar la configuración o cargar los distintos grupos y asignar los distintos profesores, es muy probable que un profesor esté manejando para el sistema diferentes niveles de gimnasia a la misma hora, y esto no debe ser un problema. Y también me gustaría que buscaras la mejor manera de mostrarme esto, tanto como profesor como administrador y como deportista, claro, aunque entiendo que como deportista ya tengo asignado un único nivel, y mostrarme cuáles son mis horarios es relativamente sencillo para el sistema.

Academy timetable, from that message:

| Group | Days | Hours |
| --- | --- | --- |
| Prelevel (Prenivel) | Tuesday and Thursday | 16:00 to 18:00 |
| Prelevel (Prenivel) | Saturday | 10:00 to 12:00 |
| Cheerleading (Porras) | Tuesday and Thursday | 17:30 to 19:30 |
| Cheerleading (Porras) | Saturday | 16:00 to 18:00 |
| Level 1 novice (novato) | Monday, Wednesday and Friday | 15:30 to 17:30 |
| Level 1 advanced (avanzado) | Monday, Wednesday and Friday | 17:30 to 19:30 |
| Levels 2, 3, 4 and 5, and Recreational | Monday, Wednesday and Friday | 15:30 to 17:30 |

Decided with that message:

- **Prelevel** is one more Competitive level, before level 1 (ADR-0009).
- **Cheerleading** is a single group, with neither modality nor level (ADR-0008).
- A coach with several levels at the same time is normal: the clash warning of L63 is removed (ADR-0010).
- The schedule shows one card per time with all its groups inside. The admin sees them by coach, the coach sees hers in "Agenda" and the athlete sees her classes in "Mis clases" (ADR-0010).

Assumed, to confirm with the owner (see Open topics): Recreational stays a single group without levels, level 1 novice and advanced share packages, and cheerleading is part of phase 1 with its own packages.

## L66 — 2026-12-29 — Edit coaches and profile photos

> También veo que un entrenador después de creado no se puede editar. Y me gustaría que pudieran subir una foto de perfil, tanto las deportistas en sus perfiles, como a la hora de crear los entrenadores para ver la fotografía en un círculo al lado de toda su información en las cards de entrenadores.

- The admin edits a coach: her names and her photo. Her username and document stay as they are, because she signs in with them (ADR-0006, ADR-0007), the same as in the athlete's profile.
- The admin adds the photo of a coach when creating or editing her, and it shows in a circle next to her information in the coach list. Without a photo, her initials.
- Each athlete adds, changes or removes her own photo in "Mi cuenta" (ADR-0035). It is optional (ADR-0022). The admin sees it in the athlete list and in her profile.
- Photos are private (ADR-0014): only their owner and active admins can open them.
- Not decided by the owner yet (see Open topics): correcting a document, the admin changing an athlete's photo, coaches seeing the photos of their athletes, and what happens to the photo of a retired athlete.

## L67 — 2026-12-29 — Attendance from day one

Asked whether attendance could wait until after the launch, the owner answered:

> Desde el primer día

- Attendance enters the MVP: coaches mark the classes of their groups and the admin checks and corrects them (ADR-0013). It covers group classes; personalized classes wait until they can be scheduled.
- The coach enters from "Asistencia" or from a class of her "Agenda". The admin has "Asistencia" and a tab with the same name in the profile of each athlete.
- It works without signal, as decided in ADR-0027.
- Assumed, to confirm with the owner (see Open topics): 7 days for the coach to mark or correct, no limit for the admin, "Asistencias del mes" over the marked classes, and athletes do not see their attendance yet.

## L68 — 2026-12-29 — "Inicio" for the three roles

Asked whether to start the "Inicio" screens, blank until now, and a draft of the legal texts, the owner answered:

> Si

- **Athlete:** her next class, every payment still open (or the one of this month once confirmed) in each of its states, and the classes of her month: paid, taken and left (ADR-0012). Without a plan, the designed empty state.
- **Coach:** her classes of today, one card per time (L65), each one leading to its attendance. The screen is titled "Hoy", as designed.
- **Admin:** active athletes, payments to confirm, overdue payments and today's attendance with its number of classes. It warns about athletes whose birth date contradicts the minor mark (ADR-0021), without a plan, or without the current terms accepted; each warning opens to show who they are.
- Today's attendance percentage uses only the athletes already marked, as in L67.
- Left out because they do not exist yet: documents, personalized classes with a date and the notifications notice. Left out because of earlier decisions: rooms, schedule clashes and documents that expire (ADR-0033, ADR-0036, L65).
- Assumed, to confirm with the owner (see Open topics): the athlete sees totals and not class by class. That a missed group class was not subtracted was also assumed, and L70 changed it.

## L69 — 2026-12-29 — A coach reads only the athletes of her groups

The draft of the legal texts found that a coach could read the health data of athletes of her level who train with another coach. Asked whether to fix it so that each coach can only read the health data of her own groups, the owner answered:

> Si

- "Her athletes" (ADR-0036) are the ones who are in one of her groups that day, not everyone of the same level.
- Access ends the day after an athlete leaves the group, and starts on her first day in it. It follows the group when it gets another coach. Athletes with an inactive or retired account do not count.
- The same rule covers names and document, contact and emergency data, and the level history. The document is also the password (ADR-0007), so protecting only the health data would have left a way in.
- An athlete without a group is seen only by the admin.
- No screen changes: coaches do not have one with these data yet.
- Still open (see Open topics): a coach can read the document of the athletes of her own groups.

## L70 — 2026-12-29 — A missed group class uses up one of the month

Asked whether each group class an athlete misses is subtracted from her package of the month, the owner answered:

> Sí, se descuenta

- Same rule as a missed personalized class (ADR-0037). "Clases tomadas" are still only the ones she came to; the ones she has left subtract both.
- Assumed: a class nobody has marked uses up nothing until someone marks it, as in L67. Correcting the attendance corrects the count.

## L71 — 2026-12-29 — Aligned forms, names in four fields and address by parts

The owner wrote:

> Hay otra cosa que no me gusta para nada y es que en los formularios de los madole a nivel de Ui , los campos estan super desalineados , no estan ajustados y esto es pura falta de criterio y de diseño.
>
> porotro lado e esos mismos formularios hay campos que me gustaria que fueran dferentes , Por ejemplo, en el nombre de el acudiente o contacto de emergencia, creo. Para poder registrarlo hay un único campo para colocar el nombre, cuando debería ser primer nombre, segundo nombre, primer apellido, segundo apellido. También cuando hay que registrar la dirección, que es un único campo, y esto se puede presentar para que cada persona la escriba como quiera. Y esto debería ser primero tipo de calle, llámese carrera, avenida, diagonal o calle. Segundo campo para el número. Tercer campo opcional para una letra. Luego vendrían los números de las nomenclaturas, que sería un número con una posible letra, seguido de un guión, seguido de otro número. Luego, el campo del detalle para colocar si es un conjunto residencial, y entonces cómo se llama el conjunto, o cómo se llama el edificio, y cuál es el piso, o la casa, o la torre, o el apartamento y demás. Y esta podríamos integrar una API para que detecte la dirección que está colocando el usuario y guarde ubicación en mapa. Y que la persona pueda confirmar la ubicación en el mapa o ajustarla.

- **Alignment:** every form and dialog uses the same field and the same grid. The fields of a line start at the same height even when a label is long or one of them shows an error.
- **Names:** first name, second name, first surname and second surname for the guardian, the second guardian and the emergency contact. As with athletes, the first of each is required (ADR-0006).
- **Address:** kind of road, number and letter; "#" number and letter, "-" plate; then house, residential complex or building with its name, tower, floor, house or apartment and more details. The screen reads it back on one line.
- **Not in the owner's list, decided by the team:** "Letra" also takes Bis, Sur, Este, Norte and Oeste; Transversal, Avenida Calle, Avenida Carrera, Circular and Autopista are kinds of road too; an address without nomenclature (vereda, manzana and casa, kilometer) is written whole under "Otra".
- **What was already saved does not change.** The acceptances of the terms are evidence (ADR-0021): their rows stay as they were, and the new ones also keep the name by parts.
- No map: asked when to add it, the owner answered "no entonces mapa no" and "por ahora no".

## L72 — 2026-12-30 — A person's name always goes in four fields

About the terms and conditions screen, the owner wrote:

> E los Terminos y condicioones aparece el campo para registar nmbre del acudiente pero sale en un unicocampo y no ddebe ser asi. , siempre primer nombre, segundo nombre , primer apellido y segundo apellido

- It is a general rule: every form where someone types a person's name uses first name, second name, first surname and second surname. The second ones are optional (ADR-0006).
- Also when a new version of the terms is published and the guardian's name was saved in one field: the screen splits it when there is only one way to read it, and otherwise the guardian writes it again.
- Assumed: the "Titular" of a Bre-B key stays in one field, because it can be the name of the academy and must match the bank.

## L73 — 2026-12-30 — The admin sees the package each athlete chose

Offered that the admin sees, in each athlete's profile, the package she chose, the owner answered:

> Haz lo del paquete

- "Plan y nivel" shows the package of this month, its total and a change for next month. It is clear when she has not chosen yet.
- Read-only: the athlete chooses it (ADR-0013). Whether the admin may also assign one is not decided.
- A package that is no longer offered shows as "Inactivo": she keeps it until she chooses another (ADR-0013).

## L74 — 2026-12-30 — Academy hours, and the athlete books her personalized classes

The owner wrote:

> Vamos a hablar sobre los personalizados, que son slots de 1 hora, y los horarios de clase. Resulta que la academia tiene un horario de servicio de 8 de la mañana a 12 del mediodía y de 2 de la tarde a 8 de la noche. Pero en la academia tenemos también entrenadores, y estos entrenadores no trabajan todos los días, solamente con ciertos grupos de trabajo o a ciertas horas. Entonces lo ideal sería que el sistema fuera súper granular hasta el punto en el que el administrador puede configurar el horario de servicio que tiene en la academia, un horario general, pero que pueda ajustar si algún día no abre por alguna razón. Puede ser porque es un día festivo, o si por algún motivo personal solo puede abrir mediodía. Entonces el administrador debe tener la capacidad de bloquear o cerrar ciertos espacios en algunos días y algunos rangos horarios, o todo el día por algún motivo. Y basado en este horario general de la disponibilidad del servicio, es que vamos a poder agendar los horarios de las clases de los diferentes grupos. Entonces, por otro lado, resulta que los personalizados, después de hablar con el dueño de la academia, decidimos que el deportista tiene la facultad, la habilidad o la capacidad de escoger a qué profesor quiere en el personalizado y la hora en la que quiere el personalizado, todo dentro de la disponibilidad general de la academia, porque usualmente los personalizados se hacen los sábados y domingos, o en algunos horarios de las tardes. Pero entonces la idea es que después de que la niña paga y confirma, el pago es confirmado, entonces la niña puede agendar sus clases los días que prefiera y con el profesor que prefiera. ¿Cómo te parece esta dinámica completa de el manejo de horarios? Igual también procesa la información de tal manera que la entiendas y puedas cubrir la mayoría de los edge cases o casos de uso extremos del sistema para el manejo de horarios entre la academia, los docentes y los deportistas.

And later: "Efectivamente son bloques de una hora".

- Recorded in ADR-0038. It replaces "the admin schedules them" of ADR-0010, L11 and L14.
- Assumed and told to the owner, who raised no objection: the admin sets the hours of each coach, and the coach does not approve each class.
- **Not in the owner's words, decided by the team:** the hours start every day of the week; free hours go one after another from each opening; a class booked meanwhile makes the app ask again; a closure cancels group classes and a change of the usual hours does not.
- The dates of the holidays follow the law and were compared with a published list of the 19 holidays of 2027.

## L75 — 2026-12-30 — 24 hours of notice, and the admin decides whether a class is made up

Asked until when the athlete can change a class, and whether a group class lost to a closure is subtracted or made up, the owner answered:

> Para responderte tus preguntas, me parece bien que los cambios de hora deban ser una solicitud mínimo 24 horas antes, y si una clase es cancelada por el administrador, yo creo que sí habría que reponerla, o no. Otra opción que tendríamos sería que el administrador, en el momento de cerrar la clase, configure en el sistema si la clase es reponible o se repone o no para todos sus clientes.

Then the reading of the team was put to the owner: her changes 24 hours or more ahead apply on their own, without approval; a class made up gets a new date for the whole group, or stays pending; one not made up is not subtracted; a personalized class cancelled by the academy is always returned. Asked whether to change something, the owner answered:

> No, así está perfecto

- Recorded in ADR-0038. It also changes ADR-0037, where only the admin could cancel a personalized class.
- Decided by the team: a make-up lasts as long as the original class and counts in its month.

## L76 — 2026-12-30 — The week of the three roles

After the hours of the academy and the booking of personalized classes, the owner asked:

> hiciste un gran trabajo, cuentame algo, estan completas todas las vistas de gestion de horarios y tiempos de la academia, el entnrenador y la deportista

The team answered that three were missing: one calendar for the admin with groups and personalized classes together, the hours the admin gave each coach, and the week view of the athlete with the detail of a group class. To "¿Empiezo con esas tres vistas?" the owner answered:

> Sí, empieza

- Recorded in ADR-0010 (views) and ADR-0038 (who reads the hours).
- **Not in the owner's words, decided by the team:** the calendars go from this week to about two months ahead, without past weeks, because the timetable keeps no history; a personalized class that was cancelled leaves the calendar, since its hour is free again; the coach sees only this week, as before; the athlete reads the name of the coach of her groups, and does not see her attendance yet.
- There was no artboard for the hours of the coach, for changing the week, or for closures, cancelled classes and make-ups inside the calendar. They reuse the parts of the other screens.

## L77 — 2026-12-30 — Notices on the phone

With the schedules in production, the team asked: "¿empiezo con los avisos al celular? Serían para clases canceladas, recordatorios de clase y pagos pendientes." The owner answered:

> Sí, empieza

- Recorded in ADR-0039. It completes ADR-0010, ADR-0012, ADR-0028, ADR-0036, ADR-0037 and ADR-0038.
- **Not in the owner's words, decided by the team:** the notices of make-ups, classes brought back, personalized classes, confirmed or rejected payments and new receipts; no names, groups, reasons or amounts on the phone; signing out stops the notices of that device; reminders of classes only for athletes; the bell in the header, and "Enviado" in place of "Entregado", because no push service tells whether the notice was shown.
- The icon of the installed app is the L and the P of the logo, because the existing icon cuts the P.

## L78 — 2026-12-30 — The notice says what it is about

The owner turned the notices on in production, a real one arrived, and the owner wrote:

> Veo que la notificación en sí misma no trae ninguna información y si es posible sería chévere que no tuviera que abrir completamente para saber de qué se trata, sino que nativamente me mostrará un poco más de información. De lo contrario, déjala así sin problema.

- Recorded in ADR-0039. It replaces the part of L77 that kept groups and reasons out of the phone.
- **Not in the owner's words, decided by the team:** which facts go on the phone and which do not. The name of an athlete, the amounts and the reasons that are only hers stay inside the app, because many athletes are minors and anyone can read a locked screen. For the same reason, the fields of the reason of a group class ask for no names or health data.

## L79 — 2026-12-30 — The reasons come from a list

After approving the notices of L78, the owner asked:

> Y estos mensajes no puedes crearlos tú o predefinirlos tú mejor?

The app already wrote everything but the reason, so the team read it as the reason.

- Recorded in ADR-0038 and ADR-0039. It replaces the part of L78 that asked for no names or health data in the reason: with a list there is nothing to write.
- **Not in the owner's words, decided by the team:** the names of the list, that "Otro motivo" allows a detail, and that a detail or a reason from before never goes to the phone.

## L80 — 2026-12-30 — Taking a coach out

> Ya hice el flujo que me pediste y efectivamente las notificaciones o la notificación llegó al teléfono. […]
> Otra cosa que me preocupa es el CRUD de los entrenadores, que no se pueda eliminar después de haber sido creado. Eso es bastante básico e importante.

- **"Dar de baja"**: asks for a reason of the same list (L56). The coach loses the access and leaves the list, the history stays, and the admin can bring her back.
- **"Eliminar"**: deletes the account for good, only when it has no history: no personalized class, also a cancelled one, and no attendance she marked. It is for a coach created by mistake or as a test.
- Her coming personalized classes are shown before confirming, are cancelled by the academy and return to the athletes (ADR-0038, L75).
- Recorded in ADR-0036, ADR-0010 and ADR-0038.
- **Not in the owner's words, decided by the team:** her groups change hands in the same step, because a group always has a coach. A coach who comes back keeps her hours and has no groups.
- The artboard "entrenador dar de baja" leaves the groups without a coach and asks for no reason. There was none for bringing a coach back or for deleting one; they reuse the parts of the other screens.

The owner was told how it works, with the new coach of each group chosen in the same step. Asked "¿Llevo la baja y eliminación de entrenadores a producción?", the owner answered:

> si

## L81 — 2026-12-30 — Coaches follow the hours of the academy

> ok, sigamos trabajando. Resulta que en el tema de los horarios de los entrenadores veo yo que hay que cargar los horarios de cada entrenador y no me gusta esto porque me parece que es duplicar trabajos. ¿Por qué? Porque al crear un entrenador, por defecto se le habilitan los slots de 1 hora durante la jornada completa de las horas de servicio de la academia de gimnasia. Entonces, estos horarios van muy conectados porque si hay un día donde la academia por alguna razón no abre todo el día o mediodía o algunas horas, entonces ningún profesor tendrá disponibilidad en esas horas. Entonces, el horario completo del entrenador por defecto es toda la jornada laboral del horario de la academia, para que no me hagas volver a configurar estas horas.

- Every coach has all the hours of the academy, from the moment she is created. They are read each time, not copied, so closing a day or some hours closes them for every coach. It replaces the part of L74 where the admin set the hours of each coach.
- Coaches who existed without hours follow the academy too. The ones who had hours of their own keep them.
- Recorded in ADR-0038.
- **Not in the owner's words, decided by the team:** the admin can still give a coach hours of her own, because in L74 some work only certain days and hours; and can say that a coach takes no personalized classes, because having no hours no longer means that.
- There was no artboard: the screen of the coach's hours reuses its own parts, with a list on top to choose.

Asked whether to publish it, with every coach without hours of her own available the whole day, the owner answered:

> Sí, hasta producción

## L82 — 2026-12-30 — The athletes of a coach

The team offered: "¿Empiezo con la sección Deportistas del entrenador, con contacto de emergencia y salud?" The owner answered:

> ok, sigamos trabajando.

- Recorded in ADR-0036.
- **Not in the owner's words, decided by the team:** the call from the list, the mark of the health alert and what counts as one, the emergency contact before everything else in the profile, the insurer and the blood type, and that the attendance of a coach has only the classes of her groups.
- The artboards "deportistas" and "deportista perfil" of the coach have no call and put the emergency contact last. They also draw "Pagos", which a coach never sees, and "Documentos", which does not exist yet.

The owner was told how it works. Asked "¿Publico también Deportistas del entrenador justo después, con su migración, si sus pruebas pasan?", the owner answered:

> Sí, también

## L83 — 2026-12-30 — "Registro civil" as an ID document

> Hay algo importantisimo que falta y es que en los tipos de documento para el registro hace falta el RC - Registro civil

- Recorded in ADR-0036. It adds to the two types of L46.
- **Not in the owner's words, decided by the team:** only athletes can have it, because coaches and guardians are adults, and its number follows the rules of the other types.

Asked "¿Publico el registro civil en producción, con su migración, después de Deportistas y si todas las pruebas pasan?", the owner answered:

> si, Deploy Registro civil

## L84 — 2026-12-30 — A group with several levels

> Hablemos de algo importante y son los grupos de entrenamiento. Resulta que en este momento, cada vez que yo creo un grupo de entrenamiento, tengo que asignarle un nivel al que corresponde ese grupo. Por ende, yo tengo que duplicar los mismos horarios por cada nivel. Y lo que quiero es más bien poder agregarle a un grupo múltiples niveles y no solamente un nivel, para que exactamente de la misma forma los estudiantes puedan ver los horarios y comprar los paquetes de esos niveles correspondientes, pero desde la configuración no tengo que crear los mismos grupos varias veces solamente para cambiarles el nivel. ¿Me entiendes?

- Recorded in ADR-0009 and ADR-0010. Replaces the part of L63 where a group had one modality and one level.
- **Not in the owner's words, decided by the team:** Recreational can be mixed with levels; the athlete keeps one level per modality; a level cannot be taken away while active athletes who need it are in the group; repeated groups are not merged automatically.
- The "grupo nuevo" artboard asks for no levels. The first version marked them with buttons like the ones of "Días". Asked whether to publish it, the owner answered:

> La lógica la veo correcta, lo único es que la UI no me gusta mucho. Yo preferiría que fuera algún tipo de labels o etiquetas que se pudieran agregar desde un campo sencillo y que también tuvieran la X para quitarlas en caso de que sean agregadas por error. Algo mucho más sencillo, más pequeño también, porque en tablet y desktop siento que ocupan muchísimo espacio esos botones.

- The levels are now small tags inside one field, as wide as the others: a menu adds them and each one has an X.

Asked again "¿Publico los grupos con varios niveles en producción, con su migración, si todas las pruebas pasan?", the owner answered:

> Publicar

## L85 — 2026-12-30 — Everything up to date, and answers that were not written down

The owner asked:

> actualiza engram y /docs hasta aqui

The team compared the app in production with every page of this site. The number goes after L84, which belongs to a change that is not published yet.

**Answers of the owner that had no entry.** They are quoted from the notes of the team; "..." marks a cut in those notes.

- Dec 29, on applying migrations:

  > no quiero estar escribiendo mas los values de las variables de entorno ... quiero que tu lo puedas hacer

  Since then, the manual workflow "Database migrations" applies them (ADR-0020).
- Dec 30, on publishing finished work:

  > que todo quede en produccion , sin ramas sueltas, sin worktrees

- Dec 30, on each person creating her own password, with a temporary one from the admin for whoever forgets it:

  > Todavía no

  Recorded in ADR-0007. It is reviewed before opening to the public.
- Dec 30, on loading the academy's data in production:

  > Aun no voy a cargar todos los datos reales en produccion

**Contradictions fixed**, all with decisions that were already in this log:

- ADR-0036 said that the receipt has no extra fields: L60 added two optional ones.
- ADR-0013 and Open topics still asked for the price of a quantity without a bundle: L57 decided it.
- ADR-0014 and ADR-0033 deleted the documents of any athlete who is deactivated, and asked whether she can delete her own: L45 and L46 decided both.
- ADR-0037 told the first month in two ways: now L59 is the rule, and the charge written by the admin is for the cases without an automatic one.
- ADR-0011, 0016, 0021, 0022, 0028 and 0032 and the design brief kept details from before L12, L56, L60, L61, L69, L71, L72 and L77.

**New pages:** [Architecture](/architecture/), which said that nothing was decided, and [Data model](/architecture/data-model/). [Overview](/project/overview/) now says
what is in production and what is not built yet.

## L86 — 2026-12-30 — Correcting an ID document

The team proposed what to build next, and asked "¿Empiezo con la corrección del documento?":

> 1. **Corregir el documento:** el admin cambia el tipo o el número de una deportista o un entrenador, y el número nuevo queda como su contraseña.

The owner answered:

> Sí, empieza

- Recorded in ADR-0006, ADR-0007, ADR-0015 and ADR-0036. It closes the open topic of L66 and L83, except for the document of an admin.
- **Not in the owner's words, decided by the team:** the username never changes; with a new number her open sessions end and a locked account opens; with only a new type (RC to TI) nothing changes for her; the document of a retired athlete or coach can be corrected too; the audit keeps no number.

## L87 — 2026-12-31 — Documents of the athletes, and the weight of every upload

The team proposed the next module, "Documentos", with free names and without a list of types, and asked "¿Empiezo ahora con Documentos, revisando
primero si "Nueva deportista" se abre con la credencial anterior?". The owner answered:

> Sí, empieza

And added:

> Recuerda que hay que optimizar el peso de todos los documentos que se suben

- Recorded in ADR-0033, ADR-0014, ADR-0028 and ADR-0036. It closes the open topic of the types.
- **The credentials card did stay:** opening "Nueva deportista" or "Nuevo entrenador" for the second time showed the card of the person registered before. Now both open empty. The page only kept it on the device of the same admin.
- **Not in the owner's words, decided by the team:** a name in use asks before replacing; photos are accepted besides PDF; the coach sees them in "Resumen"; the athlete enters from "Mi cuenta" and can delete also what the academy uploaded for her; deleting many is all or nothing; the PDF receipts get lighter with the same step; and the limits of L57 stay, counted before the optimization.

## L88 — 2026-12-31 — The admin decides which documents are asked, of athletes and coaches

The owner saw the samples of L87, before anything was published, and answered:

> Me gusta, pero e vez de que la gente pueda subir cualquier documento y ponerle nombre escribiendolo como quiera, es mejor que el Admin sea el que configure cuales son los documentos que necesita o que solicite y par los que le abra el espacio en el sistema para estandarizar la data y de esta maera las deportistas puedan ver cuales son los documentos solicitados y pendientes por subir para que hagan la respectiva entrega, claramente no debe haber cargado dos documentos del mismo a la vez por eso es mejor controlarlo asi

And then:

> exacto, y de la misma manera para con los entrenadores

- Recorded in ADR-0033, ADR-0014 and ADR-0036. It replaces the free names of L87, which never reached production.
- **Told to the owner as assumptions:** the list is for all the athletes; the admin adds, corrects and stops asking for a document; uploading again replaces; a document is pending or delivered and nobody approves it; the coaches have a list of their own, and what a coach delivers is only for her and the admins.
- **Not in the owner's words, decided by the team:** what was delivered stays when a document is no longer asked; "Dar de baja" keeps the documents of a coach and deleting the account deletes them; the name of a requested document can be corrected and never deleted; the athlete and the coach enter from "Mis documentos" in the user menu.

## L89 — 2026-12-31 — "Mi cuenta" for the three roles

After publishing "Documentos", the team asked "¿Empiezo ahora con Mi cuenta?". The owner answered:

> Sí, empieza

- Recorded in ADR-0035, with ADR-0021 and ADR-0022. It builds what L43 asked and was missing: the athlete edits her data, and coaches and admins have their own "Mi cuenta".
- **Not in the owner's words, decided by the team:** the names registered by the academy are read-only for athletes and coaches, who only add a missing second name or surname, and the admin corrects her own; the main guardian, who accepted the terms, only changes the mobile phone; health can be changed and emptied without accepting the terms again; coaches and admins have a mobile phone, optional, and no address, date of birth or emergency contact; each person changes her own photo and the admin still sets the one of a coach; the audit keeps which fields changed and never their values.
- **Open:** how another person becomes the main guardian, and where the admin reads the mobile phone of a coach.

## L90 — 2026-12-31 — The coach has the same as the athlete

The owner saw the samples of L89, before anything was published, and answered:

> En la vista del entrenador no veo el mismo módulo de mis documentos en caso de que el administrador haya solicitado algunos documentos a los entrenadores, y en la vista del entrenador no veo que pueda cambiar su foto de perfil. No entiendo por qué las inconsistencias.

- Recorded in ADR-0035, ADR-0033 and ADR-0038. The samples and production were two different things: the photo of the coach was already in the new version, and production has no "Mi cuenta" for coaches yet.
- **Made equal:** "Mis documentos" in "Mi cuenta" of the coach, with how many are missing; her disciplines under her name, like the artboard; and in "Inicio" and "Agenda", the personalized classes that were cancelled, as ADR-0038 already said and only the athlete had.
- **Differences that stay, each with its reason:** address, date of birth, emergency, guardian and health, which nobody uses of a coach (ADR-0035); payments and plan, which a coach does not have; the documents of an athlete are read also by her coaches, and the ones of a coach only by the admins (L88); the reminder before a class, only for athletes (ADR-0010, open topic); the admin sets the photo of a coach and not the one of an athlete (open topic).

Then, about the menu:

> El entrenado le faltaria el modulo de documentos en el Menu tanto mobile como Tablet y desktop

The team asked whether the athlete gets it too, in the place of "Torneos" on the phone until it exists: "¿Le pongo Documentos en los tres, en lugar de Torneos en el celular hasta que exista?". The owner answered:

> Si

> y pasa lo mismo con Torneos tanto en tablet como desktop supongo

- **Menu:** "Documentos" for coaches and athletes on phone, tablet and desktop. "Torneos" leaves the three sizes and comes back when it exists. It departs from the artboards on the owner's word (ADR-0031, ADR-0033).

## L91 — 2026-12-31 — Notices of requested documents and of a new timetable

The owner asked:

> Cuales son los motivos por los que cada rol recibe notificacion push?

The team listed them, said that neither the documents nor a new timetable of a group were told, and asked "¿Los agrego?" about one notice for
each. The owner answered:

> Sí, los dos

- Recorded in ADR-0039 and ADR-0033. It closes the open topic of the timetable.
- **Not in the owner's words, decided by the team:** both wait 5 minutes and join what changes meanwhile; the phone says how many documents are asked for and not their names, because they are written by hand; asking again tells only who has not delivered it; only days and hours count as a change of timetable, with the ones before in the notice; another coach alone is not told.

## L92 — 2026-12-31 — The whole record of an athlete for the admin

The team told the owner the order of what is left to build, starting with the whole record of the athlete for the admin. The owner answered:

> Sí, sigue en ese orden

- Recorded in ADR-0036, ADR-0021, ADR-0022 and ADR-0035. It builds what was decided in ADR-0036 and missing: the admin sees the contact, guardians, address, emergency contact, health and accepted terms of each athlete, and registers with the account what the academy already has.
- **Not in the owner's words, decided by the team:** health has its own tab and is never registered by the admin, because nobody has authorized it yet, although the design listed it; what the academy registers is reviewed by the athlete from the first step of her first login; whoever accepts the terms is the main guardian, even if the academy had registered another; after that the admin only reads; the mobile phone of a coach shows in "Editar entrenador", read-only.
- **Open:** whether the admin may correct the contact and emergency data of an athlete, and whether health may be written at registration.

## L93 — 2026-12-31 — The admin changes the price of a personalized class and its bundles

The team listed what was left for the launch, with "Precios de personalizadas: los cambias desde la app, con sus paquetes" in second place, and asked whether to go on in that order. The owner answered:

> Sí, sigue en ese orden

- Recorded in ADR-0009, ADR-0013, ADR-0036 and ADR-0037.
- **Not in the owner's words, decided by the team:** the prices are in "Paquetes", as the design brief says, with the look of the monthly packages because no artboard draws them; an active bundle always costs less than its classes one by one, from the owner's words in L14 ("para que a la deportista le haga ir más económico"); bundles are deactivated, never deleted; the admin confirms after seeing who pays another price; the athlete sees the bundles and their saving when she chooses, and her next total in "Mi plan".
- **The database refuses a plan of more than 99 personalized classes.** The app never offered more, but a request made by hand could ask for any number, and the total of one athlete could stop the monthly charge of all.
- **Left open:** whether the athletes get a notice when a price changes what they pay.

## L94 — 2026-12-31 — The rules of the academy in "Configuración"

The team proposed the order of what is left, with the settings that only the database had after the prices of the personalized classes. The owner answered:

> Sí, sigue en ese orden

- Recorded in ADR-0036, with ADR-0012, ADR-0013, ADR-0014, ADR-0037 and ADR-0038.
- **Not in the owner's words, decided by the team:** which four rules have a field, the limits of each one, that the last day to pay starts next month, that a booked class keeps its notice and a receipt its date, and that the length of a personalized class, the file sizes and the login lockout stay out of the screen.
- **Corrected on the way:** a new last day to pay changed at once the due date of the charges already created, and the price of the first month of who had joined before the change. Now each month has its own.

## L95 — 2026-12-31 — A signed permission to publish photos and videos

The owner asked:

> Hay algo muy importante que quiero que me aclares o de pronto que lo añadas y que a mí se me olvidó mencionarte y es que claro, como la mayoría de deportistas son menores de edad y para redes sociales se toma mucho contenido durante los entrenamientos y torneos y demás, debe estar la autorización con todo relacionado a la imagen de los menores de edad, tanto en fotografías como en videos, y publicación y uso de la misma. Ojalá que entendiendo que el aceptar esos términos y condiciones dentro de la aplicación legalmente nos cubre o nos protege por el uso de estas más adelante en redes sociales o en algún contenido audiovisual para la academia.

- Recorded in ADR-0040, with ADR-0021. The owner was told that accepting the terms does not cover it, and that the app helps to prove the permission but does not check that whoever accepts is really the guardian.
- **Told to the owner as assumptions:** it is apart from the terms, with a record of who and when; with a no she trains the same and the academy sees whom it cannot publish; and it can be withdrawn later.
- **Not in the owner's words, decided by the team:** a yes and a no instead of one checkbox, and no answer is a no; "Responder después"; the guardian says that she heard the athlete; a new text and turning 18 ask again; the admin never answers for anyone; the wording is the one of the draft for the lawyer, marked as provisional.
- **Open:** whether coaches see who has no permission, whether they are asked for their own image, and whether the academy gets a notice when a permission is withdrawn.

Then the owner added the signature:

- Owner (5:04 PM): "Entonces que aparezca una especie de Canva, ¿cierto? O de espacio con fondo blanco y algún tipo de Placeholder de la firma para que la persona entienda que allí, en este espacio blanco que ocupe en celular el ancho máximo del teléfono y luego se adapte hasta cierto tamaño suficiente con un max width para que la persona pueda firmar con su dedo desde el teléfono, o que haya un campo abajo chiquito que diga algo como o si prefieres y un botón adjuntar o cargar firma y lo adjunte desde una imagen."
- Owner (5:08 PM): "la firma no es bloqueante ni obligatoria, sino que la persona igual podrá continuar al sistema y la firma quedaría en el módulo de documentos o donde mejor deba estar como algo pendiente."
- Owner (5:07 PM), asked whether to send a code to the guardian's email before signing: "No".
- Also recorded in ADR-0040. The question is asked once for each text, and afterwards it waits in "Documentos", where the answer is also changed.
- The owner was told that without a signature the admin sees her as without permission to publish, and that "No autorizo" can also be answered in "Documentos" so it stops being pending.
- **Not in the owner's words, decided by the team:** the record as a PDF; what is kept with the signature; that a very short stroke is refused; the pending documents also in "Inicio", for every requested document; and that signatures stay while the account exists.
- **Open:** how long a signature is kept (lawyer).

## L96 — 2026-12-31 — The admin corrects the contact and the emergency contact of an athlete

With the whole record in production, the team asked "¿Añado que el admin pueda corregir el contacto y la emergencia de una deportista? Te lo recomiendo, por si una familia avisa de un cambio por WhatsApp." The owner answered:

> Sí, añádelo

- Recorded in ADR-0036, ADR-0035 and ADR-0022. It closes that open topic of L92.
- **Not in the owner's words, decided by the team:** it includes the mobile phone of the main guardian and the second guardian, the most common change, without touching who accepted the terms; the admin uses the forms of "Mi cuenta", because no artboard draws them; inactive and retired athletes can be corrected too; while she fills in her first login the admin only reads; the contact and the guardians have a card each in "Datos", with "Corregir" in its title.
- **Nobody overwrites without knowing:** if the athlete and the admin change the same data at the same time, the second one is told, nothing is written, and the form offers to load the current data.
- **Left open:** whether the athlete gets a notice of the correction.

## L97 — 2026-12-31 — Admin accounts and unlocking an account

The team told the owner the order of what is left to build, with the accounts ("other admins, unlock") after the settings. The owner answered:

> Sí, sigue en ese orden

- Recorded in ADR-0036, ADR-0007, ADR-0006 and ADR-0015. It builds what L45 added to phase 1 and was missing.
- **Not in the owner's words, decided by the team:** the academy always has an active admin; nobody deactivates herself; an admin is deactivated with a reason, as L56 says, and can come back; every admin can do everything; an admin account is not deleted; a lock of the network is explained and never opened by hand, and unlocking an account does not lower its count; both screens are in "Configuración", and each person's page says whether her account is locked.
- **Another admin corrects the document of an admin.** It was open since L86, and the team recommended it: without it, a mistake when registering an admin left her with a wrong password for good. Nobody corrects her own.
- **Open:** deleting an admin account, levels of admin, and a coach who is also an admin.

## L98 — 2026-12-31 — A notice when a new price changes what an athlete pays

After publishing the prices of L93, the team asked the owner, recommending a yes:

> ¿Quieres que a la deportista le llegue un aviso cuando un precio nuevo cambie lo que paga? Te lo recomiendo, sin mostrar el valor en el celular.

The owner answered:

> Sí, avísales

- Recorded in ADR-0039, with ADR-0009 and ADR-0037. It closes the open topic of L93.
- **Not in the owner's words, decided by the team:** it also covers the monthly packages, whose price the admin changes too; what counts is the total of her month and not each price; it waits 5 minutes and joins the changes, as the ones of L91; the phone says from which day and not whether it goes up or down; the amounts, new and old, are in "Notificaciones"; it goes out at any hour, as every notice of a change.

## L99 — 2026-12-31 — The admin sees the record of changes

The team told the owner the order of what is left to build, with the audit viewer after the accounts. The owner answered:

> Sí, sigue en ese orden

- Recorded in ADR-0036. It builds the viewer that L45 added to phase 1. Nothing new is kept: the screen reads the audit log that already existed.
- **Not in the owner's words, decided by the team:** only admins see it; it opens from "Configuración"; the rows of one step are read together; all the sections of the menu and the dates, which the artboards do not draw; contact, guardians and health only say which fields changed; the reasons of a status, an absence and a cancelled class are not shown.
- **The safest option until the owner decides:** it is kept without an expiry date, nobody can edit or delete it, and it cannot be downloaded.
- **Found on the way:** the reason of a status, which can be an injury, and the free text of an absence or a cancelled class stay in the audit log for good. The screen does not show them. The team recommends to stop keeping them there.
- **Open:** how long it is kept, those reasons, and downloading it.

## L100 — 2027-01-01 — The expired receipts are deleted

The team told the owner the order of what is left to build, with the job that deletes the expired receipts after the audit viewer. The owner answered:

> Sí, sigue en ese orden

- Recorded in ADR-0014 and ADR-0028. It builds the deletion decided in L15, with the months that the admin chooses since L94.
- **Not in the owner's words, decided by the team:** it runs every hour; a receipt still "Por confirmar" waits for the admin, even past its date; a rejected and replaced one is deleted on its own date; the athlete also reads that it was deleted; the deletion is in the history of the payment and in "Auditoría".
- **It does not depend on the phone notices:** the app connects the job when a receipt is submitted.
- **Found on the way:** the page of the admin said "eliminado por antigüedad" also when the file could not be opened for another reason. Now it only says so when it was deleted.
- **Open:** the receipts uploaded but never sent.

## L101 — 2027-01-01 — The registered guardians are the ones who accept, and going back never leaves her stuck

The owner registered an athlete with two guardians in production and opened her first login:

> Te voy a contar un caso de uso. Acabo de crear un perfil de deportista desde el perfil administrador claramente, donde registré los datos completos de la deportista. Adicionalmente, registré los datos completos de 2 acudientes. Posterior a esto, cuando abrí por primera vez el formulario de la deportista, ya habiendo registrado los datos de 2 acudientes, el formulario de la deportista me continuaba pidiendo los datos de los acudientes sin detectar que ya habían 2 acudientes registrados para este mismo usuario. Eso quiere decir que los datos no se están consumiendo desde la misma fuente de información, por lo que necesito que revises eso porque tiene que estar 100% sincronizado y actualizado todo el tiempo.

And two minutes later:

> El otro problema que tuve fue que cuando estaba haciendo o llenando los formularios de la deportista en el ingreso por primera vez, y dentro de ese flujo de información intenté instalar la aplicación de manera nativa en el teléfono con las instrucciones que hay. Por error quité el menú contextual o le di al botón de atrás y regresé al formulario en vez de pasar a la vista que tenía. Pero el problema fue que luego al volverle a dar continuar para tratar de avanzar nuevamente, entonces estaba recibiendo un error que decía que los datos no podían ser registrados por algún error y no me permitió volver a avanzar. Así que esto también puede ser un problema para los usuarios.

Asked where it happened, the owner answered:

> En somoslatinpro.com

- Recorded in ADR-0021 and ADR-0022.
- **The cause of the first:** the sheet of the terms only read earlier acceptances, never the guardians the academy had registered. It was worse than asking again: when the name was not written exactly the same, the main guardian was deleted with her phone, and a second guardian who accepted could end up twice.
- **The cause of the second, reproduced with the owner's steps:** the back button showed a step that was already finished, and the gate of the first login turned its "Continuar" away before it arrived, so it always failed and nothing was logged. The same happened with a session that had ended, and in the photos, the data and the plan.
- **Found by the browser tests:** the back button could also end in an error page of the browser, because it kept where the app had sent her at an earlier step. The browser no longer keeps it.
- **Not in the owner's words, decided by the team:** who accepts says who she is, among the registered ones or "Otra persona", and a registered one only writes her document; nobody is chosen and no box is ticked for her, and choosing another person clears them; who accepts is the main guardian and the other one stays as second; with two registered and another person accepting, she says which of the two stays; if the academy changed something while the sheet was open, nothing is accepted until she reads it again.
- **Everywhere her data is saved,** an old copy of a form never replaces newer data, now also in the first login, in the date of birth and in health.
- **Sending a step twice changes nothing.** A session that ended takes her to sign in, she continues where she was, and the log says why, without personal data.
- **Athletes who accepted before this:** the main guardian the academy registered can be missing, or the second one can be twice. "Auditoría" shows "Acudiente principal" removed by the athlete. The values are not kept there, so the admin writes them again in "Datos".
- **Open:** how another person becomes the main guardian after the first login, and athletes with more than two guardians.

## L102 — 2027-01-01 — Another person becomes the main guardian, and accepts the terms

The team gave the owner a list of what was left. Its second point was changing the main guardian, which could not be done after the first login; the new guardian would accept the terms again. The fourth was reading the app without a connection. The owner answered:

> Vamos con la 2 y luego la 4

- Recorded in ADR-0021, with ADR-0035, ADR-0036, ADR-0039 and ADR-0040. It closes the open topic of L89 and L101.
- **Told to the owner with the list:** the one of now stays as the main guardian until the new one accepts.
- **Not in the owner's words, decided by the team:** the admin starts it from "Datos" and says who stays as the second one; the new guardian accepts in the account of the athlete, with her ID document; she can leave it for later, and it never blocks the athlete; the admin can cancel it until then; the athlete gets a notice that names nobody; while it waits, only the phones of the guardians can change.
- **The safest option until the owner decides:** only an admin starts it, not the family; the permission for photos is asked again, and the earlier yes stops counting; the emergency contact stays as it is, and the screens warn when it is the person who leaves; the pending change does not expire; the admins get no notice when it is accepted.
- **Nothing is lost:** the earlier acceptances and answers stay as they were, and the change happens whole or not at all, also when the admin cancels it at the same second in which the new guardian accepts.
- **Open:** the points above that the owner can change, and a minor without a main guardian.

## L103 — 2027-01-01 — The classes and the plan can be read without signal

The team gave the owner the list of what was left to choose from. Number 2 was changing the main guardian, and number 4 was seeing the app without internet: timetable and plan, when only "Asistencia" opened without signal. The owner answered:

> Vamos con la 2 y luego la 4

- Recorded in ADR-0027. It builds the reading that L28 decided and L67 left pending.
- **Not in the owner's words, decided by the team:** one page "Sin conexión" for each role instead of a copy of every screen; classes until the Sunday of next week; no amounts or payments, not even the ones of the athlete; the copies last 7 days; the reason of a cancelled class is not kept; signing out without signal deletes the copies, and the session itself ends when there is signal.
- **The artboards** draw a screen without signal that promises saved data in general. They do not draw what it holds, so it uses the cards of "Inicio" and the notice of "Asistencia".
- **Found on the way:** when the server failed halfway, the error page took the place of the good copy of "Asistencia". Now the earlier copy stays.
- **Open:** whether seven days is right, and whether the names of the athletes may stay on the devices of coaches and admins. The team recommends both as they are.

## L104 — 2027-01-01 — Each injury with its name and its date

The owner, about the health step of the first login:

> Otra cosa que me pareció por mejorar es que hay un campo en el primer ingreso dentro del formulario que dice condiciones o lesiones y es un campo completamente abierto. Me gustaría más bien que fuera como un tipo checkbox en donde si yo, o más bien un toggle de sí y no, donde si yo activo que sí tengo o tuve alguna lesión, pueda registrar la fecha de la lesión y el nombre de la lesión, para que el profesor tenga conocimiento por lo menos de hace cuánto fue provocada la lesión y a partir de ahí pueda evaluar el estado actual con la deportista.

The first version had two boxes, "Sí" and "No". The owner, the same day:

> Dos inputs de tipo check. Me gustaría que fuera un toggle más como al estilo Apple que se usan normalmente para los themes, que es como un slider.

- Recorded in ADR-0022, ADR-0035 and ADR-0036.
- **Not in the owner's words, decided by the team:** a switch that is off is not kept as a "no", because nobody may have touched it, so the coach reads "Ninguna reportada"; several injuries; the month and the year, with the day optional and "No lo recuerdo" for the month, so nobody makes up a date; medical conditions have a question of their own; the same form is in "Mi cuenta"; the admin reads the same as the coach; any injury counts as a health alert.
- **What was already written** in the open text stays as it was until the athlete says what it is. The app does not guess.
- **No artboard:** the design draws the open text. The questions use the switch that the app already has.
- **Found on the way:** in the first login, correcting a field with an error took the focus to the summary after the first letter, which closes the keyboard of a phone. Fixed here in the personal data, and with L102 in the sheet of the terms and in the form where the admin creates an athlete.
- **Open:** whether an injury that healed long ago still counts as an alert.

## L106 — 2027-01-01 — Every tap is answered at once, and what goes with a screen changes with it

The owner:

> Quiero que por otro lado empices un proceso de analisis del sistema para implementar estrategias de caching o algo que me propongas para optimizar al maximo el sistema porque al usuar el sitio en este momento, al darle click o tab a un modulo o cambiar de vista , se siente super lento la carga y el render de datos, no hay skeletons ni nada tampoco que le de feedback al usuario de su solicitud.

And while it was being built:

> De todas formas aun no terminamos por completo el sistema por lo que si hay cambios de estructura en las paginas, hay que actualizar skeletons y cache y objetos guardados en storage o lo que sea,

- Recorded in ADR-0041, with ADR-0027.
- **The cause, measured:** not the amount of data, but the waiting in a row. Each view checked the session twice and then asked for its data, 5 to 11 requests one after the other, and each link did the same to prepare the next view.
- **No cache, on purpose.** The owner asked for the data to be always up to date (L101). Asking for everything at once gains most of what a cache would, and nothing old can show.
- **Not in the words of the owner, decided by the team:** the bar on top of the page while something is on its way; the lists of confirmed and rejected payments come 50 at a time; the copies to read without signal are made three seconds after opening, not at once.
- **Found on the way:** the list of confirmed payments had no limit, and the database cuts any answer at a thousand, so after that some would have been missing without saying so. And one attendance mark the server could not read would have held back all the others of that device.
- **Simulated, not measured in production.** See the ADR for the numbers and how they were taken.
- **Found while publishing:** the server of the app and the database of production are in two different regions, Virginia and Oregon.
- **Open:** which of the two moves, and the links of the photos. See Open topics.

## L107 — 2027-01-02 — The app is more compact, with one scale for the three roles

The owner:

> Ademas de que creo que hay que optimizar el sistema por que los tamaños de todo siento qu eestan muy grandes , como que todo tiene demasiado padding y esa parte de diseño falta pulirla y tomar mejores desiciones sin atentarcontra el a11y , Yo instale 4 o 5 skills con conocimiento respeto a todo esto que me gustaria que revisaras como las puedes aplicar a este sistema en caso de que sean realmente utiles o necearias.

- Recorded in ADR-0042, which replaces the measures of ADR-0030 and the radius of ADR-0031.
- **Measured before and after** on 32 screens: on a phone the pages are 12 % shorter and 22 % more rows and cards are seen without scrolling; on a desktop, 16 % and 25 %.
- **Not in the words of the owner, decided by the team:** the measures; the title in the same line as the bell and the avatar from 768 px; the landing stays as it was.
- **Found on the way:** the filter of "Pagos" stuck out 15 px on a phone of 360 px, and several links and small buttons had less than 44 px to press. Both are fixed.
- **Open:** three changes of structure. See Open topics.

## L108 — 2027-01-01 — The athlete finds out at once that her payment was confirmed

The owner, after trying a whole payment as the admin and as the athlete:

> hice el flujo de pago entre el Admin y un Deportista y , despues de subir el pago y pasar a estado "por confirmar", una vez el admin confirma el pago, el Deportista NO ES NOTIFICADO respecto a que su pago ha sido verificado por la academia.

- Recorded in ADR-0039.
- **Cause:** the notice was written, but an app that was open did not look again. It only did so when the phone showed a notice; without them the bell stayed the same, even when she changed screen, and "Pagos" and "Inicio" kept saying "Por confirmar" until she left them. The same happened with every notice, in the three roles.
- **Not in the owner's words, decided by the team:** a message over any screen that stays until she opens it or puts it away; putting it away marks that notice as read; only what is from the last week; coming back to the app always brings the screen again.
- **Technique:** an empty signal on a private channel of Supabase Realtime, which the app had not used until now.
- **Open:** offering the notices of the phone right after she uploads a receipt.

## L109 — 2027-01-02 — The athlete books the date, the admin assigns the coach

The owner, on the personalized classes:

> Respecto a los personalizados hay una regla clara y es que el Deportista escoge la fecha y el Admin asigna el Entrenador. casi nunca se da el caso de que se compren mas de 2 o 3 personalizados al mes y la idea es que esta persona o deportista vea cuantos personalizados pago y vea que los debe Agendar en el calendario de la academia mirando en un calendario los slots de una hora disponibles dentro de los rangos de trabajo de la Academia,

> Algo importante, la deportista podra ver que en ciertos espacios, en la academia hay clases de ciertos grpos de trabajo y niveles pero esto no es un bloqueante para agendar su personalizado en este slot y ya la academia de manera interna se encarga de asignarle el entrenador a la deportista.

Asked how many can be at the same hour:

> Quiero que si exista un limte pero que este valor pueda ser un parametro del Admin

- Recorded in ADR-0038, with ADR-0010, ADR-0013, ADR-0036 and ADR-0039. It replaces the part of L74 where the athlete chose the coach.
- **Not in the owner's words, decided by the team:** the limit starts at 3 and counts all the personalized classes of the academy; a lower limit cancels nothing; an admin can go over it after a warning; an hour is offered also when no coach is free; a coach with a group class, or who does not work then, can be assigned after a warning, and one with another personalized class cannot; a moved class keeps its coach if she is free; when a coach loses the hour or leaves, the class stays and waits for another one, and is not cancelled; the admins get a notice of each class to assign and again a day before; the calendar names the groups and their levels, never the athletes.
- **What was already booked** keeps its coach.
- **Open:** whether the admins want a notice when an athlete cancels her class. Today they see it in "Personalizados". The functions of the earlier version stay in the database until the new one is in production. See Open topics.

## L110 — 2027-01-02 — The server moves to Oregon, next to the database

Asked whether to move it, the owner first doubted that the free plan allowed it:

> No se si lo podamos hacer por lo que trabajamos sobre la capa gratuita

The documentation of Vercel says that the free plan chooses one region, any of them, at no cost. Between moving it and leaving it, the owner chose:

> Pasarlo a Oregón

- Recorded in ADR-0017 and ADR-0041. It closes what L106 left open about the regions.
- **Not in the words of the owner, decided by the team:** the region is written in `vercel.json` of `pwa`, so the change and the way back (`iad1`) go through review like any other.
- **Simulated, not measured in production:** about 50 ms less per view.
