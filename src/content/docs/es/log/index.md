---
title: Registro de requerimientos
description: Requerimientos y correcciones del dueño, citados textualmente y en orden.
---

Las entradas se agregan al final, nunca se editan. Las citas conservan el idioma y las palabras originales del dueño.

## L1 — 2026-12-26 — Inicio

> En este folder vamos a construir un sistema de gestion de deportistas, pagos, inscripcion a torneos y otra serie de features para una academia de Gimasia artistica y Porras, pero antes de escribir una sola linea de codigo quiero que tengas muy clara la arquitectura con la que vamos a  trabajar , datos, servicios, integraciones, frameworksy  librerias , deploys, seguridad, acesibilidad, diseño, SEO, etc.. por lo que primero vamos a charlar tu y yo y te voy a contar todo lo que tengo en mente para que luego puedas escribir el codigo, este folder /latinpro es un folder paraguas para diferentes repositorios cada uno con su remoto independiente,
>
> -pwa
> -docs
>
> En el repo de /docs vas a inicializar un proyecto de Astra llamado Startlighht que es un template para documentacion y alli lo limpiaras y empezaras a organizar y estandarizar todas las desiciones tecnicas del proyecto que vayamos tomando y de la misma manera lo puedes usar para consultarlo o asegurarte de que no se te pase algo que no hallas guardado en engram por alguna razon y todo siempre debe estar sync engram, docs y pwa

## L2 — 2026-12-26 — Remotos y package manager

> yo los creo en mi github y te comparto los remotos, te dije que antes de hacer cualquier cosa vamos es a charlar porque necesito que entiendas a la perfeccion todo lo que estamos buscando hacer

Package manager elegido: **pnpm**.

## L3 — 2026-12-26 — Inicializar docs ya

> inicializa el proyecto de docs de una vez para que no se piereda nada de la data en alguna compactacion

## L4 — 2026-12-26 — Commit e idioma de docs

El dueño eligió: commit inicial en `docs` ya (solo local) y **documentación bilingüe (i18n)**.

## L5 — 2026-12-26 — Landing, alta de cuentas, credenciales

> el index o punto de entrada en efecto es una landing de la academia y seguramente en el Navbar y algun oto lugar estara el link para ingresar o haecer login en el sistema como usuario registrado, es importante aclarar que El admin, registra una nueva deportista y con los datos basicos, Primer nombre obligtorio, segundo nombre opcional, primer apellido, segundo apellido y esto sera suficiente para crea el registro en el sistema que a su vez retornara o respondera con los datos iniciales con los que se podra loguear la deportista y de la misma manera el registro de los entrenadores, el nombre de usuario cumplira con una estructura definida pimernombre+primerapellido+primeraLetraDelSegundoApellido y de esta manera evitar que existan usuarios duplicados y la contraseña sera el documento de identidad de la niña. por ahora los usuarios deportistas no podran realizar cambios en esta configuracion.


## L6 — 2026-12-26 — Respuestas sobre alta de cuentas

- Usuario repetido: se agregan más letras del segundo apellido.
- Normalización: minúsculas, sin tildes, ñ→n, sin espacios.
- Contraseña: el documento de identidad, permanente (como se planteó).
- Cuentas de menores: la deportista usa la cuenta; los tutores no tienen cuenta.

## L7 — 2026-12-26 — Herramienta de diseño de la landing

> El diseño del index lo trabajaremos con Claude Design

## L8 — 2026-12-26 — Respaldo ante usuario repetido

Cuando se acaban las letras del segundo apellido, o no hay segundo apellido: sufijo numérico desde 2 (el dueño eligió la opción recomendada).

## L9 — 2026-12-26 — Modalidades, niveles, paquetes, clases personalizadas

> Existen dos modalidades de entrenamiento, Competitivo y Recreativo, para cada una hay diferentes condiciones o reglas de negocio, Competitivo es NIvel de 1 a 5 donde la academia elebra promomciones de nivel cada año pero el Admin podria modificarlo claramente en cualquier momento, Luego la cademia vender paquetes de x cantidad de clases por mes y ademas vendes algo que llaman "Personalozados" que basicamente son clases exclusivas entre el entenador y la deportista enfocadas y dirigidas con objetivos super especificos y tienen un valor adicional al paquete base del mes. cada deportista podra facturar la cantidad de clases personalizadas que quiera de manera mensual. el valor de cada clase personalizada tiene un costo inicial de 45.000 pero es otro dato mas que es configurable desde el Admin, ademas de que existen tambien paquetes de clases que podran ser creadas y configuradas desde el admin y entre mas clases compre, el precio podria ser mas avorable para el deportista, paquetes podran ser creados y administrados CRUD por el admin al igual que los paquetes de clases estandar de tipo Recreativoy de tipo Competitivo por cada nivel 1 - 5

## L10 — 2026-12-26 — Disciplinas, horarios, recordatorios, respuestas

> Por ahora podriamos trabajar sobre las dinamicas de la gimnasia y luego planeamos la implementacion d las Porras que es un proceso que hasta ahora esta comenzando en la academia pero basicamente hay un cobro por la mensualidad de las clases de Porras y ya la niña que quiera mejorar en sus condiciones fisicas y deportivas paga un paquete de personalizados al igual que lo hace una gimnasta.
>
> La app tamien deberia servir para enviar notificaciones de recordatorio de sus clases programadas tanto grupales como personalizados ademas de que el admin puede configurar todo esto desde el panel administrador decir que grupo/ diciplina y niveles entrenan que dias de la semana y a que horas.

- Recreativo no tiene niveles: es un solo grupo.
- Una deportista puede tener ambas modalidades a la vez.
- Las clases sin usar del paquete mensual se pierden al cerrar el mes.

## L11 — 2026-12-26 — País, agenda de personalizados, canal de recordatorios

- País y moneda: Colombia, COP.
- Las clases personalizadas las agenda el admin.
- Recordatorios de clases: notificaciones push de la PWA.

## L12 — 2026-12-26 — Pagos por transferencia y comprobante

> No hay facturacion ni nada que tenga que ver con Dian, simplemente el deportista transfiere y adjunt el comprobante de  pago, el sistema notifica al Admin para que verifique o confirme los pagos y los pase a estado "Confirmado" , Todos los pagos se deben realizar los primeros 5 dias de cada mes, de ahi en adelante , el sistema enviara recordatoris de que esta pediente realizar el proceso de pago con una frecuencia configurable en dias y hora , y la persona recibira la notificacion hasta que adjunte el comprobante de pago y su esta sea "Por confirmar" o algo por el estilo porque quiere deir que ya adjunto y envio o registro un pago.
>
> Por el lado del admin, el sistema si guarda y relaciona la fecha en la que el deportista realiza el registro del pago, y todos los datos relacionados con la misma para desde la UI tanto del admin como del deportista poder usar esta data para informar el estado de su suscripcion , proximas clases, cantidad de clases compradas, cantidad de clases tomadas, restante de clases, periodo lectivo de la suscripcion y poder mostrar desde la UI y el diseño de la mejor manera posible la data que aporte valorsin ser redudante o confusa

## L13 — 2026-12-26 — Rechazo de comprobante, asistencia, selección de plan, mora

- Rechazo de comprobante: el admin rechaza con un motivo (opción recomendada).
- Asistencia: entrenador o admin.
- Mora: nada más, solo recordatorios.

> La primera vez que la deportista ingresa al sistema, podrá ver los paquetes disponibles configurados previamente por el administrador, además de poder activar el toggle de agregar clases personalizadas y configurar la cantidad para que el mismo sistema le indique cuánto es el total de ese mes. En todos los meses, el usuario podrá cambiar de plan si así lo quiere y modificar la cantidad de clases personalizadas para el siguiente mes.

## L14 — 2026-12-26 — Paquetes elegibles, precio de personalizados, agenda

- Paquetes: la deportista solo ve los de su modalidad/nivel.
- Las clases personalizadas las agenda el admin después.
- Precio de personalizados:

> El administrador previamente va a configurar el valor de cada clase adicional de personalizados, además de crear los diferentes precios por X cantidades o llamados paquetes de clases, para que a la deportista le haga ir más económico.

## L15 — 2026-12-26 — Compresión, conversión y retención de archivos

> creo que como se van a almacenar archivo en la DB, seria muy interesante poder tener un sistema efectivo y eficiente de compresion y conversion para los documentos .pdf e imagenes que se van a guardar en la base de datos para que sea mas eficiente el almacenamiento de los archivos ademas de que va a ser neceario guardar por ejemplo las imagenes de los comprobantes de las transferncias por muchisimo tiempo, podriamos evaluar si guardarlas por 6 mese o un año y luego borrarlas de la base de dafortma auomatica, PDF: sí, puede que necesitemos que sean más persistentes o guardarlos más tiempo, por lo menos hasta que la deportista sea dada de baja del sistema por el administrador.

## L16 — 2026-12-26 — Respuestas sobre archivos

- Almacenamiento: bucket de Supabase.
- Retención de imágenes de comprobantes: configurable por el admin, por defecto 12 meses.
- PDF de la deportista: se borran inmediatamente cuando el admin la da de baja.

## L17 — 2026-12-26 — Supabase Auth y remoto de docs

> tambien usaremos el modulo de Auth de Supabase, este es el remoto de /docs: git remote add origin https://github.com/maoacr/latinpro-docs.git

## L18 — 2026-12-26 — Base de datos

> Si, es el Postgres de Supabase

## L19 — 2026-12-26 — Despliegue

> el despliegue lo vamos a hacer en vercel

## L20 — 2026-12-26 — Framework y hosting de docs

- Framework de la PWA: Next.js (App Router).
- Sitio de docs: también en Vercel.

## L21 — 2026-12-26 — Entornos de Supabase

> en Supabase tendremos dos proyectos separados, uno para produccion y otro para apuntar en entorno de desarrollo

## L22 — 2026-12-26 — Términos y condiciones en el primer login

> Creo que, para solucionar el punto número 4, cuando identifiquemos que el usuario está haciendo el primer login apenas entra y se registra, lo primero que va a haber después de hacer login es un pop-up o modal que se llame "Términos y Condiciones", donde tenga que hacerle el check y aceptar, para que, de esta manera, en la base de datos quede registrado con fecha y hora el momento en el que la persona encargada de esa cuenta haya aceptado todos estos términos.

## L23 — 2026-12-26 — Respuestas sobre autorización

- Menores: datos del acudiente + declaración de representante legal.
- Dos casillas separadas: Términos y Política de datos.
- Nueva versión de términos: se vuelve a aceptar en el siguiente login.

## L24 — 2026-12-26 — Menor por defecto

> La academia es para niñas, principalmente menores de edad, por lo que creo que lo mejor es que, por defecto, el sistema entienda que son menores de edad cualquier persona que se inscriba en el sistema (a menos que el administrador lo que va a registrar es el caso contrario, en caso de que la persona que está creando sea un adulto).

## L25 — 2026-12-26 — Formulario de datos personales después de la autorización

> No quiere decir que no necesitemos el dato de la fecha de nacimiento. Lo que pasa es que, en el primer login del deportista, luego de aceptar los términos y condiciones, lo primero que debe hacer es completar el formulario de todos los datos personales. En este caso, no hemos definido qué campos son los que vamos a solicitar, pero claramente está la fecha de nacimiento para que el sistema deduzca la edad de la deportista.

## L26 — 2026-12-26 — Campos de datos personales

El dueño eligió: fecha de nacimiento, foto de perfil; celular de la deportista, dirección, barrio, ciudad; celular del acudiente, segundo acudiente; EPS, tipo de sangre (RH), alergias, condiciones médicas o lesiones, medicamentos, contacto de emergencia (nombre + celular). No eligió: lugar de nacimiento, nacionalidad, email, email del acudiente, colegio, grado, talla de uniforme, cómo conoció la academia.

## L27 — 2026-12-26 — Eventos a la fase 2

> creo que esto de los eventos lo podriamos dejjar para una segunda fase y nos concentramos en hacer de manera optimizada este alcance que llevamos

## L28 — 2026-12-26 — Decisiones técnicas de la fase 1

- UI: Tailwind CSS + shadcn/ui.
- Calidad: Vitest + Playwright + GitHub Actions.
- Accesibilidad: WCAG 2.2 AA.
- Offline: también marcar asistencia sin conexión.

## L29 — 2026-12-26 — Comenzó el trabajo en Claude Design

> Debes saber que ya empece a trabajar con Claude Design tambien

## L30 — 2026-12-26 — Alcance y entrega de Claude Design

- Alcance: sistema de diseño completo.
- Entrega: link al proyecto de Claude Design.

> Seguramente te paso el link

## L31 — 2026-12-26 — Remoto de pwa

> https://github.com/maoacr/latinpro-pwa.git

## L32 — 2026-12-27 — Link de diseño, mobile-first

> el diseño que debe ser mobilefirst esta en https://claude.ai/artifact/MUMyuKapq1qwzUdhghEBhH#page-dcb81aee8d83, aqui encuentras mobile y desktop

## L33 — 2026-12-27 — Export del diseño y stack reconfirmado

El dueño exportó el diseño a `latinpro/design/`.

> recuerda todas las directrices del proyecto y desiciones, vamos con tailwind y Shadcn

## L34 — 2026-12-27 — Ajustes al diseño

- Colores de texto: variantes claras solo para texto.
- Bordes de campos: borde más claro solo en campos de formulario.
- Interruptor "Recordatorios por WhatsApp": quitarlo; recordatorios solo por push.
- "Torneos" en la barra inferior: mostrarlo como "Próximamente".

## L35 — 2026-12-27 — IPv4 y variables de entorno

> no veo el archivo .env.example en el proyecto con todas las variables que debo colocar, recuureda que la comuncacion con supabase es por el prooco; ipv4 y no ipv6

## L36 — 2026-12-27 — El login tiene diseño; no se inventa nada

> espera, revisa bien el artifact porque si h y un diseño para la vista de login
>
> cuidado con eso ,
>
> no estaoms invetando NADA

## L37 — 2026-12-27 — Ajustes al diseño del login

El export ahora incluye "Login · móvil", "Login · tablet", "Login · escritorio".

> hay tres, se llama login movil, tablet  y escritorio

- Login con **Usuario** como se decidió (ADR-0006), no con correo.
- "¿Olvidaste tu contraseña?" abre el WhatsApp de la academia.
- Se mantiene el texto de escritorio que menciona "tus torneos".

## L38 — 2026-12-27 — Brief de diseño para Claude Design

> Mientras dame una lista detallada de todos los componentes y layouts o paginas necesarias para darle la instruccion a claude design para que trabaje en ellas y poder avazar con eso.
>
> Que cubran todos los caos de uso tambien de successs y error, modales, forms, etc...

Registrado en [Brief de diseño](/es/project/design-brief/).

## L39 — 2026-12-27 — Documentos de la deportista

> Los documentos del deprtista los sube o se suben desde el prefil del deportista en una seccion o modulo llamado documentos, pero claro el admin tambien tendra la facultad de subir o eliminar uno o todos los documentos de alguien o de todos con confirmacion de la accion siempre claro

## L40 — 2026-12-27 — Llave Bre-B

> la llave para la transferencia es del sistema Bre-B : @3232940600

## L41 — 2026-12-27 — Ícono de copiar para la llave Bre-B

> el sistema lo debe mostrar con el icono de copy para facilitar  un poco la accion

## L42 — 2026-12-27 — Varias llaves Bre-B

> ademas de que el admin podra agregar o eliminar una o mas laves al sistema cuando quiera

## L43 — 2026-12-27 — Módulo Mi cuenta

> cada rol tiene el modulo de los datos de su propia cuenta para administrar su informacion personal

## L44 — 2026-12-27 — Dominio de producción

> En este caso, cual seria el  NEXT_PUBLIC_SITE_URL=  teniendo en cuenta que debe funcionar en el localhost y ademas en produccion dentro del dominio https://somoslatinpro.com/login

Dominio de producción: `https://somoslatinpro.com` (login en `/login`). Proyecto Supabase de desarrollo: `latin-dev`.

## L45 — 2026-12-27 — Respuestas sobre la revisión del diseño de gestión

Revisión del export del diseño de gestión (187 artboards) contra los ADR. Registrado en [ADR-0036](/es/decisions/0036-design-review-decisions/).

> ESTOS DISEÑOS SON UNA GUIA IMPORTANTE PERO LA LOGICA DE NEGOCIO Y FUNCIONAMIENTO DEL SISTEMA ES EL QUE HEMOS PLANTEADO AQUI

- Las reglas de negocio de los ADR prevalecen sobre el diseño; el diseño es la guía visual (usuario, "Próximamente", "Confirmado", varias llaves Bre-B, retención en meses, "Mi cuenta" editable, cambio de plan directo).
- No hay "Elige tu disciplina" en el onboarding: el admin asigna disciplina, modalidad y nivel; Porras sigue en la fase 2.
- El alta de una deportista por el admin exige solo primer nombre, primer apellido y número de documento; otros datos personales son opcionales al crearla y la deportista completa el resto en el onboarding (reemplaza "No precargar").
- No hay descuento por pronto pago; los recordatorios de pago empiezan el día 6.
- Los documentos de la deportista no vencen; la deportista puede eliminar sus propios documentos con confirmación.
- No hay salones en los horarios.
- La subida del comprobante es solo la imagen o el PDF; sin campos extra.
- Dos estados de la deportista además de activa: "Retirada" e "Inactiva", cada uno con un motivo; el admin puede reactivarla.
- La entrenadora ve datos de contacto y de emergencia, salud, documentos y asistencia de sus deportistas; no ve pagos.
- Recordatorio de clase 1 hora antes.
- Se agrega a la fase 1: centro de notificaciones, visor de auditoría, gestión de cuentas de admin, historial de recordatorios enviados, desbloquear cuenta bloqueada, reactivar deportista, vista de créditos de personalizados.
- Los valores de negocio son parámetros configurables por el admin, no código:

> hay varios datos o valores que deben ser parametros configurables desde el adminn como la frecuencia de recordatorios despuse de la fecha de pago queson los primeros 5 dias de cada mes, El admin solo necesita el primer nombre, apellido y numero de documento para crear o dar de alta una deportista en el sistema. luego la deportista entrara al sistema y completara sus datos personales pero si el admin los tiene tambien los puede registara desde el inicio sin problema

## L46 — 2026-12-27 — Tipos de documento de identidad y documentos en Inactiva

> 1. tipo de documento: CC : Cédula de ciudadania y TI : Tarjeta de Identidad.
> 2. Si
> 3. Se conservan hasta que se decida eliminar del sistema o dar de baja

## L47 — 2026-12-28 — Script del primer admin

> si, dame el script para crear el primer admin

Implementado en `pwa` (commit 9d42d90); ver ADR-0015.

## L48 — 2026-12-28 — Navegación, áreas por rol y bloqueo

- El login funciona de punta a punta en latin-dev ("funciona perfecto").
- Entrenadora y deportista en tablet/escritorio: barra lateral de sus pantallas de inicio.
- Bloqueo por IP: 30 intentos / 15 min (por usuario sigue en 5).
- Acceso al área de otro rol:

> porque alguien querria cambiar de rol ? para eso existen loz niveles de permiso cada rol con sus funciones dentro del sistema , nisiquiera deberia existir la opciones de "Otro rol
> "

No existe cambio de rol; si alguien escribe a mano la URL del área de otro rol, se lo redirige en silencio a su propio inicio.

## L49 — 2026-12-28 — Grupos por nivel y valores de recordatorios

Preguntas: ¿varios grupos con la misma disciplina, modalidad y nivel (distintas entrenadoras/días)? ¿Recordatorios de pago por defecto cada 2 días a las 9:00 desde el día 6?

> 1. Si se podria dar ese caso, todo siempre configurable desde el Admin.
> 2. si me sirven esos valores iniciales

## L50 — 2026-12-28 — Decisiones del alta de deportistas

- Disciplina, modalidad y nivel son opcionales en el alta (el admin los asigna después).
- Una modalidad por alta; la segunda se agrega después desde la ficha.
- Búsqueda de la lista: solo nombre o usuario (no documento).
- Número de documento: solo dígitos, entre 6 y 15.
- El formulario muestra una vista previa del usuario, aclarando que puede cambiar si ya existe.
- Admin en tablet/escritorio mantiene la estructura actual; la barra lateral es un mismo componente en estado contraído (tablet) y extendido (escritorio).

> respecto a la barra lateral estas confundido porque basicamente es la misma solo que en estados diferenntes, extendida y contraida, camibia un poquito la distribucion pero en esencia es la misma

## L51 — 2026-12-28 — Pagos manuales, créditos y cobro mensual

> Pago manual: ¿el admin puede registrar un pago sin comprobante?
> Rta: Si pero debe quedar la advertencia y el log de que se acreito un pago de forma manual sin haber recibido el comprobante por parte del cliente.
> Créditos de personalizados: si se cancela una clase, ¿se devuelve el crédito? ¿Importa quién cancela? Creo que si se cancela una clase Si se debe devolver el credito pero el unico que puede cancelar clases es el Admin y deja el registro del motivo de la cancelacion y esto es informado a las deportistas que afecte, pero si la clase es perdida por inasistenia de la gimnasta, esto no devuelve el credito.
> Cobro del mes: ¿se genera el día 1 con el plan vigente?, Si

## L52 — 2026-12-28 — Créditos devueltos pasan un mes

> Si fue cancelada por el admin entonces si podra ser reagendada paara el mismo mes o el mes siguiente

## L53 — 2026-12-28 — El admin sigue sus propios tableros

- El admin en tablet/escritorio sigue completas las pantallas "Admin · …" (barra redondeada, ícono de 40 px como logo, avatar arriba del título, sin tarjeta "Rol"), igual que entrenadora y deportista. Reemplaza la respuesta de L50 "Mantener la Estructura admin actual".
- La barra inferior del admin en móvil sigue las pantallas "Admin · movil · …".

## L54 — 2026-12-28 — Motivos de baja e historial de nivel

- Los motivos de cambio de estado (Inactiva y Retirada) son una lista fija: Lesión, Cambio de ciudad, Motivos económicos, Cambio de academia, Otro. "Otro" abre un campo de texto obligatorio.
- Los cambios de nivel guardan historial; el admin define la fecha desde la que aplica ("Aplica desde"). El nivel vigente es el último registro con fecha de aplicación igual o anterior a hoy.

> crea los diferentes items de la lista como me muestras, agrega cambio de academia y si escogen otro, se abre un campo para escribir cyal es el motivo que no esta en la lista.
>
> guardemos el historia y que el admin pueda determinar desde que fecha aplica el cambio de nivel

> si

Confirmado: la fecha de aplicación puede ser pasada (registro retroactivo) o futura (cambio programado).

## L55 — 2026-12-28 — Pantalla "Más" del admin y móvil de entrenadora/deportista

> 1, si, usa esa lista.
> 2. si

- "Más" del admin en móvil abre la lista de "Estructura movil mas" (Entrenadores, Paquetes, Personalizados, Documentos, Asistencia, Configuración, Mi cuenta, Cerrar sesión).
- Entrenadora y deportista en móvil siguen sus pantallas "Entrenador/Deportista · movil · …" (encabezado con ícono, avatar, barra con pastilla azul), igual que el admin.

## L56 — 2026-12-28 — Cambios de nivel programados y motivos del personal

- Una tarea diaria a las 00:01 (America/Bogota) aplica los cambios de nivel programados en su fecha.
- "Aplica desde" no puede ser anterior a la fecha de alta de la deportista.
- El admin puede cancelar un cambio "Programado" desde el historial de nivel (con confirmación; auditado).
- Desactivar entrenadores y admins también pide un motivo de la misma lista.

> Cambios de nivel programados: ¿hago una tarea diaria que los aplique en su fecha? : Si, puede ser ejecutado a las 00:01 hrs
> Fechas anteriores al alta: ¿se puede poner un "Aplica desde" anterior a la fecha de alta de la deportista? No
> Cancelar un cambio "Programado": ¿agregamos la opción en el historial? Si
> Motivo al desactivar entrenadores y admins: ¿también lo necesitan, o solo las deportistas? Si, mejor que este .

## L57 — 2026-12-29 — Reglas de pagos

- Precio de personalizados: precio unitario × cantidad, salvo que exista un paquete activo con exactamente esa cantidad (entonces, el precio del paquete).
- Primer plan elegido a mitad de mes: el primer cobro es el día 1 del mes siguiente.
- Las deportistas inactivas o retiradas no reciben cobro el día 1.
- Los créditos de personalizados comprados quedan disponibles solo cuando el pago está Confirmado.
- El pago manual también se permite cuando ya hay un comprobante "Por confirmar".
- Límites de tamaño (configurables por el admin): comprobantes 5 MB, documentos 10 MB.
- Un crédito devuelto por cancelación del admin cuenta desde el mes de la clase cancelada (ese mes o el siguiente).

> 7. El mes de la lase cancelada y el mes en que se hizo la cancelacion es practicamente lo mismo porque las clases personalizadas por unidad o paquetes es por mes o para el mes que se paga

## L58 — 2026-12-29 — Ingreso a mitad de mes

> Aqui hay un caso de uso y es que si la niña entre del 1 al 5 de cualquier mes de la academia, entonces paga el paquete normal y completo, pero si entra el 8, 10, 4, 16 y cualquier otro dia del mes, entonces lo que deberia pasar es qe el Admin crea la cuenta de la niña en el sistema y crea de manera manual la cantidad de clases que le quedarian a la deportista para ese mes lectivo y define de que grupo u horario haria parte ademas de escribir manualmente el valor de lo que debera pagar para ese mes, para que este deportista despues de ingresar al sistema pueda ver este valor y pago pendiente por un valor diferente a los paquetes completos normales y apartir del siguiente mes el proceso es el tradicional donde el cobro se empieza a hacer desde el dia 1 y se escogen los paquetes del sistema y todo normal lo que ya hemos hablado

- **Ingreso a mitad de mes (L58):** si la deportista entra del día 1 al 5, paga el paquete completo de ese mes (su primer plan aplica al mes en curso y el cobro se genera en el momento). Si entra después del día 5, el admin crea un **cobro manual del primer mes**: cantidad de clases que le quedan en el mes, grupo/horario al que se suma y el valor a pagar, escrito a mano; ella ve ese pago pendiente al ingresar. Desde el mes siguiente todo sigue el flujo normal (cobro el día 1, elección de paquete). Esto precisa L57 "primer plan a mitad de mes → primer cobro el mes siguiente".

## L59 — 2026-12-29 — Ingreso a mitad de mes: cobro proporcional automático (detalles pendientes)

> 1. para este caso que es cuando llega un deportista nuevo despues del 5 , El admin podra sociarla a un nivel y a un Deporte y modalidad que empezara a funcionar desde el proximo mes y que para este mes de inscripcion, el Admin define cuantas clases le vende por lo que queda dal mes y cual es el valor de la transferencia que debe hacer para que cuando la deportista entre por primera vez y diligencie sus datos, vea que tiene un cobro pendiente por el valor del restante de las clases de ese mes pero ys sabe cual es su paquete que regira a partir del siguiente mes.
>
> Como el sistema conoce los horarios de clases, el sistema mismo deberia poder hacer la cuenta y definir cuanto debe pagar realmente la persona por las clases restantes a las que realmente pueda asistir ese mes deacuerdo a su fecha de entrada y basados en el paquete que escoja

El dueño quiere que el sistema calcule el valor del primer mes según el horario del grupo (sesiones restantes desde la fecha de ingreso) y el paquete que elija, en lugar de un valor escrito por el admin. Fórmula pendiente de confirmar.

Resuelto: valor por clase × clases restantes en el horario de su grupo (con tope); el admin define el grupo en el alta; el admin puede ajustar con motivo (auditado).

## L60 — 2026-12-29 — Pantallas de Pagos de la deportista (P3): campos, titular, contacto, vencido

Respuestas del dueño (opciones elegidas, textuales):

> 1. "Fecha del pago" y "Referencia de la transferencia": — Agregarlas como opcionales (migración)
> 2. "Titular" en la pantalla Bre-B: — Agregar titular a cada llave
> 3. "Contactar a la academia" en un pago rechazado: — WhatsApp de la academia
> 4. "Vencido": — a que se refeeriria con vencido ? → Sí, solo como etiqueta

- Al subir el comprobante hay dos campos opcionales, fecha del pago y referencia de la transferencia, que se guardan con el pago y los ve el admin.
- Cada llave Bre-B tiene un titular opcional, que configura el admin y se muestra con su propio botón de copiar cuando existe.
- "Contactar a la academia" en un pago rechazado abre el WhatsApp de la academia configurado.
- "Vencido" es solo una etiqueta: un pago pendiente pasado el día de vencimiento (configurable, hoy 5, America/Bogota) sin comprobante enviado se ve como Vencido; sin recargo, bloqueo ni aviso.

## L61 — 2026-12-29 — Link de contacto de P3 y alcance de Pagos del admin (P4)

Respuestas del dueño (opciones elegidas, textuales):

> - WhatsApp de "Contactar a la academia": — Alcanza así
> - Gestión de llaves Bre-B en P4: — Sí, en P4
> - "Registrar pago manual": — En la ficha y en el visor
> - Advertencia del pago manual: — Sí, esa propuesta
> - Pestañas y filtros: — Pestañas + mes + vencidos

- "Contactar a la academia" abre el WhatsApp de la academia que usan la landing y el login (una constante del sitio, no un ajuste del admin).
- Pagos del admin (P4): bandeja con las pestañas Por confirmar / Confirmados / Rechazados, filtro por mes y filtro de vencidos; visor del comprobante con Confirmar, Rechazar (motivos rápidos, motivo obligatorio) y Registrar pago manual; la ficha de la deportista suma una pestaña Pagos, también con Registrar pago manual.
- Advertencia del pago manual: "Vas a confirmar este pago sin comprobante de la deportista. Quedará registrado quién lo confirmó y el motivo." con un "Motivo del pago manual" obligatorio.
- Configuración › llaves Bre-B entra en P4: agregar, editar etiqueta y titular, eliminar con confirmación (al menos una llave activa).
- Avisar al admin cuando llega un comprobante (ADR-0012) requiere una infraestructura de notificaciones que todavía no existe: queda diferido.

## L62 — 2026-12-29 — Entornos: preview sobre latin-dev, producción migrada y cerrada

> crees que debamos realizar migraciones ya o mas adelante cuando esten mas ppulidos los flujos y el sistema

> Listo el pus, lo hice con el valor que esta en Session Pooler

> Listo, usuario creado y funcioonando en producion

- Producción (latin-prod) tiene todas las migraciones (aplicadas por el session pooler, puerto 5432), los permisos de las funciones verificados (authenticated sí, anon no), su primer admin (`pnpm admin:bootstrap`) y el deploy de producción de Vercel con su service role key. Queda cerrada (solo el admin) hasta el lanzamiento: antes, los textos legales.
- Vercel Preview tiene la URL, la anon key y la service role key de latin-dev, así que los deploys de preview funcionan contra latin-dev (ADR-0020). El alias `…-git-main-…` es el deploy de producción de main; un preview de main sobre latin-dev se hace con `vercel deploy` sin `--prod`.
- Datos de demostración solo para desarrollo: `pnpm seed:dev-demo -- --project-ref <ref de dev>` (rechaza cualquier otro proyecto; reutiliza el paquete activo de cada lugar del catálogo).
- De acá en adelante cada migración nueva va primero a latin-dev y a latin-prod al mergearse a main; una migración ya aplicada en producción nunca se edita.

## L63 — 2026-12-29 — Entrenadores, grupos y horarios del admin

> De ahora en adelante tu estas a cargo del proyecto, como Softfware Engineer y Product owner, y Forware Deploy Engineer , arranquemos a trabajar.

Respuesta a la propuesta de construir las pantallas de grupos y horarios en una rama aparte, siguiendo los ADR donde el diseño no coincide.

- Orden: entrenadores (todo grupo necesita uno activo), después grupos y después horarios. El primer mes automático (ADR-0037, L59) va después.
- El entrenador se registra con los campos de identidad de la deportista (ADR-0006), siempre como adulto, y sus credenciales se muestran una sola vez.
- El grupo tiene un **nombre**, como en el diseño. No es único, porque varios grupos pueden compartir disciplina, modalidad y nivel (L49).
- El grupo entrena uno o más días, de lunes a domingo, cada uno con su hora de inicio y de fin.
- Sin salas (ADR-0036), un choque es un **entrenador** con dos clases a la misma hora. Se muestra una advertencia y no impide guardar (brief de diseño 6.5).
- Borrar un grupo elimina su horario y la pertenencia de sus deportistas, y conserva los cobros ya creados.
- Sin decisión del dueño todavía (ver Temas abiertos): dar de baja a un entrenador que tiene grupos, y si un choque debe impedir guardar.

## L64 — 2026-12-29 — Cobro automático del primer mes (P5)

Construido con el encargo de L63, siguiendo L58 y L59.

- Dueño, ante la pregunta "¿Lo subo con las dos reglas que te sugerí: cobrar el mes de ingreso aunque abra la app después, y 5 días de plazo para el primer pago?": "Si claro, el paso a paso lo diriges tu, tenemos que avanzar con ese MVP para salir a produccion cuanto antes".
- Decidido con esa respuesta: el mes en que ingresó se cobra aunque abra la app en un mes posterior, y el cobro del primer mes vence 5 días después de crearse (ADR-0037).

Lo demás registra lo construido y lo que se eligió donde los ADR no decían nada:

- El admin elige el grupo de la deportista al registrarla, o después en su perfil. Es opcional, porque un nivel puede no tener grupos todavía.
- Antes de elegir, la deportista ve cuánto paga por lo que queda del mes y el total completo desde el mes siguiente.
- Fecha de ingreso, valor si ingresó en los días de pago, redondeo, ajuste y casos sin cobro automático: ver ADR-0037 (puntos L64).
- Ejemplo con números inventados: paquete de 8 clases por $180.000, grupo de martes y jueves, ingreso el jueves 16 de enero de 2031. Quedan 5 clases, así que paga 180.000 ÷ 8 × 5 = $112.500 en enero y $180.000 desde febrero.
- Al borrar un grupo se muestra cuántas deportistas están de verdad en él, no todas las de su nivel.
- Sin decisión del dueño todavía (ver Temas abiertos): los meses entre el ingreso y la elección del plan, los festivos y las clases personalizadas en el primer mes.

## L65 — 2026-12-29 — Prenivel, porras, nivel 1 novato y avanzado, y la vista de horarios

> ya di vuelta y probe y en escencia funiona pero creo que hay cosas que corregir o mejorar.
>
> Quiero que sepas varias cosas. Lo primero es que aparte de los 5 niveles, también existe uno que se llama prenivel. Ahora, te voy a dictar cuáles son los horarios de la academia para que los comprendas cómo quedarán conformados los grupos o configurados los grupos en el sistema. Los niños de prenivel entrenan los días martes y jueves de 4 de la tarde a 6 de la tarde. Y los días sábados de 10 de la mañana a 12 del mediodía. Las niñas de porras que es un solo grupo sin importar su edad, y tampoco tienen nivel, entrenan los días martes y jueves de 5:30 p.m. a 7:30 p.m. y los días sábados de 4 de la tarde a 6 de la tarde. Y por último, el nivel 1 de gimnasia está subdividido en novato y avanzado. Los niños de nivel 1 novato entrenan lunes, miércoles y viernes de 3:30 de la tarde a 5:30 de la tarde. Y los niños de nivel 1 avanzado entrenan los lunes, miércoles y viernes de 5:30 de la tarde a 7:30 de la tarde. Para todos los demás niveles, que en este caso serían nivel 2, nivel 3, nivel 4 y nivel 5 de gimnasia, tanto competitiva como recreativa, entrenan los lunes, miércoles y viernes de 3:30 de la tarde a 5:30 de la tarde.
>
> Esto te lo cuento para que entiendas que después de realizar la configuración o cargar los distintos grupos y asignar los distintos profesores, es muy probable que un profesor esté manejando para el sistema diferentes niveles de gimnasia a la misma hora, y esto no debe ser un problema. Y también me gustaría que buscaras la mejor manera de mostrarme esto, tanto como profesor como administrador y como deportista, claro, aunque entiendo que como deportista ya tengo asignado un único nivel, y mostrarme cuáles son mis horarios es relativamente sencillo para el sistema.

Horario de la academia, según ese mensaje:

| Grupo | Días | Horas |
| --- | --- | --- |
| Prenivel | Martes y jueves | 16:00 a 18:00 |
| Prenivel | Sábado | 10:00 a 12:00 |
| Porras | Martes y jueves | 17:30 a 19:30 |
| Porras | Sábado | 16:00 a 18:00 |
| Nivel 1 novato | Lunes, miércoles y viernes | 15:30 a 17:30 |
| Nivel 1 avanzado | Lunes, miércoles y viernes | 17:30 a 19:30 |
| Niveles 2, 3, 4 y 5, y Recreativo | Lunes, miércoles y viernes | 15:30 a 17:30 |

Decidido con ese mensaje:

- **Prenivel** es un nivel más de Competitivo, antes del 1 (ADR-0009).
- **Porras** es un solo grupo, sin modalidad ni nivel (ADR-0008).
- Un entrenador con varios niveles a la misma hora es normal: se quita la advertencia de choque de L63 (ADR-0010).
- El horario muestra una tarjeta por horario con todos sus grupos adentro. El admin los ve por entrenador, el entrenador ve los suyos en "Agenda" y la deportista ve sus clases en "Mis clases" (ADR-0010).

Supuesto y por confirmar con el dueño (ver Temas abiertos): Recreativo sigue como un solo grupo sin niveles, nivel 1 novato y avanzado comparten paquetes, y porras entra en la fase 1 con sus propios paquetes.

## L66 — 2026-12-29 — Editar entrenadores y fotos de perfil

> También veo que un entrenador después de creado no se puede editar. Y me gustaría que pudieran subir una foto de perfil, tanto las deportistas en sus perfiles, como a la hora de crear los entrenadores para ver la fotografía en un círculo al lado de toda su información en las cards de entrenadores.

- El admin edita a un entrenador: sus nombres y su foto. El usuario y el documento quedan como están, porque son los datos con los que ingresa (ADR-0006, ADR-0007), igual que en el perfil de la deportista.
- El admin agrega la foto del entrenador al crearlo o al editarlo, y se ve en un círculo al lado de su información en la lista de entrenadores. Sin foto, se ven sus iniciales.
- Cada deportista agrega, cambia o quita su propia foto en "Mi cuenta" (ADR-0035). Es opcional (ADR-0022). El admin la ve en la lista de deportistas y en su perfil.
- Las fotos son privadas (ADR-0014): solo las pueden abrir su dueña y los admins activos.
- Sin decisión del dueño todavía (ver Temas abiertos): corregir un documento, que el admin cambie la foto de una deportista, que las entrenadoras vean las fotos de sus deportistas, y qué pasa con la foto de una deportista retirada.

## L67 — 2026-12-29 — Asistencia desde el primer día

A la pregunta de si la asistencia podía esperar hasta después del lanzamiento, el dueño respondió:

> Desde el primer día

- La asistencia entra en el MVP: los entrenadores marcan las clases de sus grupos y el admin las consulta y las corrige (ADR-0013). Cubre las clases de grupo; las personalizadas esperan a que se puedan agendar.
- El entrenador entra desde "Asistencia" o desde una clase de su "Agenda". El admin tiene "Asistencia" y una pestaña con ese nombre en la ficha de cada deportista.
- Funciona sin señal, como quedó decidido en ADR-0027.
- Supuesto y por confirmar con el dueño (ver Temas abiertos): 7 días para que el entrenador marque o corrija, sin límite para el admin, "Asistencias del mes" sobre las clases marcadas, y las deportistas todavía no ven su asistencia.

## L68 — 2026-12-29 — "Inicio" para los tres roles

A la pregunta de si arrancar con las pantallas de "Inicio", que hasta ahora salían en blanco, y con un borrador de los textos legales, el dueño respondió:

> Si

- **Deportista:** su próxima clase, cada pago que siga abierto (o el de este mes cuando ya está confirmado) en cada uno de sus estados, y las clases de su mes: pagadas, tomadas y las que le quedan (ADR-0012). Sin plan, el estado vacío del diseño.
- **Entrenador:** sus clases de hoy, una tarjeta por hora (L65), y cada una lleva a su asistencia. La pantalla se titula "Hoy", como en el diseño.
- **Admin:** deportistas activas, pagos por confirmar, pagos vencidos y la asistencia de hoy con su número de clases. Avisa de las deportistas cuya fecha de nacimiento contradice la marca de menor de edad (ADR-0021), sin plan o sin los términos vigentes aceptados; cada aviso se abre para mostrar quiénes son.
- El porcentaje de asistencia de hoy usa solo a las deportistas ya marcadas, igual que en L67.
- Quedó por fuera porque todavía no existe: documentos, clases personalizadas con fecha y el aviso de notificaciones. Quedó por fuera por decisiones anteriores: salas, choques de horario y documentos que vencen (ADR-0033, ADR-0036, L65).
- Supuesto y por confirmar con el dueño (ver Temas abiertos): la deportista ve totales y no clase por clase. También se supuso que una clase de grupo a la que faltó no se descontaba, y L70 lo cambió.

## L69 — 2026-12-29 — Un entrenador lee solo a las deportistas de sus grupos

El borrador de los textos legales encontró que un entrenador podía leer los datos de salud de deportistas de su nivel que entrenan con otro. A la pregunta de si corregirlo, para que cada entrenador solo pueda leer los datos de salud de sus propios grupos, el dueño respondió:

> Si

- "Sus deportistas" (ADR-0036) son las que están ese día en uno de sus grupos, no todas las del mismo nivel.
- El acceso termina al día siguiente de que la deportista sale del grupo y empieza en su primer día. Si el grupo cambia de entrenador, el acceso pasa al nuevo. Las cuentas inactivas o retiradas no cuentan.
- La misma regla cubre nombres y documento, datos de contacto y de emergencia, y el historial de nivel. El documento también es la contraseña (ADR-0007), así que proteger solo los datos de salud habría dejado una entrada abierta.
- A una deportista sin grupo solo la ve el admin.
- Ninguna pantalla cambia: los entrenadores todavía no tienen una con estos datos.
- Sigue abierto (ver Temas abiertos): un entrenador puede leer el documento de las deportistas de sus propios grupos.

## L70 — 2026-12-29 — Una falta a clase de grupo gasta una clase del mes

A la pregunta de si cada clase de grupo a la que falta la deportista se descuenta de su paquete del mes, el dueño respondió:

> Sí, se descuenta

- Es la misma regla de una clase personalizada a la que falta (ADR-0037). "Clases tomadas" siguen siendo solo las que asistió; las que le quedan descuentan las dos.
- Supuesto: una clase que nadie marcó no gasta nada hasta que alguien la marque, como en L67. Corregir la asistencia corrige la cuenta.

## L71 — 2026-12-29 — Formularios alineados, nombres en cuatro campos y dirección por partes

El dueño escribió:

> Hay otra cosa que no me gusta para nada y es que en los formularios de los madole a nivel de Ui , los campos estan super desalineados , no estan ajustados y esto es pura falta de criterio y de diseño.
>
> porotro lado e esos mismos formularios hay campos que me gustaria que fueran dferentes , Por ejemplo, en el nombre de el acudiente o contacto de emergencia, creo. Para poder registrarlo hay un único campo para colocar el nombre, cuando debería ser primer nombre, segundo nombre, primer apellido, segundo apellido. También cuando hay que registrar la dirección, que es un único campo, y esto se puede presentar para que cada persona la escriba como quiera. Y esto debería ser primero tipo de calle, llámese carrera, avenida, diagonal o calle. Segundo campo para el número. Tercer campo opcional para una letra. Luego vendrían los números de las nomenclaturas, que sería un número con una posible letra, seguido de un guión, seguido de otro número. Luego, el campo del detalle para colocar si es un conjunto residencial, y entonces cómo se llama el conjunto, o cómo se llama el edificio, y cuál es el piso, o la casa, o la torre, o el apartamento y demás. Y esta podríamos integrar una API para que detecte la dirección que está colocando el usuario y guarde ubicación en mapa. Y que la persona pueda confirmar la ubicación en el mapa o ajustarla.

- **Alineación:** todos los formularios y modales usan el mismo campo y la misma rejilla. Los campos de una línea empiezan a la misma altura, aunque una etiqueta sea larga o uno de ellos muestre un error.
- **Nombres:** primer nombre, segundo nombre, primer apellido y segundo apellido para el acudiente, el segundo acudiente y el contacto de emergencia. Como en las deportistas, el primero de cada par es obligatorio (ADR-0006).
- **Dirección:** tipo de vía, número y letra; "#" número y letra, "-" placa; luego casa, conjunto residencial o edificio, con su nombre, torre, piso, casa o apartamento y más detalles. La pantalla la muestra escrita en una línea.
- **Fuera de la lista del dueño, decidido por el equipo:** "Letra" también recibe Bis, Sur, Este, Norte y Oeste; Transversal, Avenida Calle, Avenida Carrera, Circular y Autopista también son tipos de vía; una dirección sin nomenclatura (vereda, manzana y casa, kilómetro) se escribe completa en "Otra".
- **Lo que ya estaba guardado no cambia.** Las aceptaciones de los términos son evidencia (ADR-0021): sus filas quedan como estaban, y las nuevas guardan además el nombre por partes.
- Sin mapa: a la pregunta de cuándo agregarlo, el dueño respondió "no entonces mapa no" y "por ahora no".

## L72 — 2026-12-30 — El nombre de una persona siempre va en cuatro campos

Sobre la pantalla de términos y condiciones, el dueño escribió:

> E los Terminos y condicioones aparece el campo para registar nmbre del acudiente pero sale en un unicocampo y no ddebe ser asi. , siempre primer nombre, segundo nombre , primer apellido y segundo apellido

- Es una regla general: cada formulario donde se escribe el nombre de una persona usa primer nombre, segundo nombre, primer apellido y segundo apellido. Los segundos son opcionales (ADR-0006).
- También cuando se publica una versión nueva de los términos y el nombre del acudiente estaba guardado en un solo campo: la pantalla lo reparte si solo hay una forma de leerlo y, si no, el acudiente lo escribe de nuevo.
- Supuesto: el "Titular" de una llave Bre-B sigue en un solo campo, porque puede ser el nombre de la academia y debe quedar igual que en el banco.

## L73 — 2026-12-30 — El admin ve el paquete que eligió cada deportista

A la propuesta de que el admin vea en la ficha de cada deportista el paquete que eligió, el dueño respondió:

> Haz lo del paquete

- "Plan y nivel" muestra el paquete de este mes, su total y el cambio para el mes siguiente. Queda claro cuando todavía no ha elegido.
- Solo de lectura: lo elige la deportista (ADR-0013). No está decidido si el admin también puede asignar uno.
- Un paquete que ya no se ofrece aparece como "Inactivo": ella lo conserva hasta que elija otro (ADR-0013).

## L74 — 2026-12-30 — Horario de la academia, y la deportista agenda sus personalizadas

El dueño escribió:

> Vamos a hablar sobre los personalizados, que son slots de 1 hora, y los horarios de clase. Resulta que la academia tiene un horario de servicio de 8 de la mañana a 12 del mediodía y de 2 de la tarde a 8 de la noche. Pero en la academia tenemos también entrenadores, y estos entrenadores no trabajan todos los días, solamente con ciertos grupos de trabajo o a ciertas horas. Entonces lo ideal sería que el sistema fuera súper granular hasta el punto en el que el administrador puede configurar el horario de servicio que tiene en la academia, un horario general, pero que pueda ajustar si algún día no abre por alguna razón. Puede ser porque es un día festivo, o si por algún motivo personal solo puede abrir mediodía. Entonces el administrador debe tener la capacidad de bloquear o cerrar ciertos espacios en algunos días y algunos rangos horarios, o todo el día por algún motivo. Y basado en este horario general de la disponibilidad del servicio, es que vamos a poder agendar los horarios de las clases de los diferentes grupos. Entonces, por otro lado, resulta que los personalizados, después de hablar con el dueño de la academia, decidimos que el deportista tiene la facultad, la habilidad o la capacidad de escoger a qué profesor quiere en el personalizado y la hora en la que quiere el personalizado, todo dentro de la disponibilidad general de la academia, porque usualmente los personalizados se hacen los sábados y domingos, o en algunos horarios de las tardes. Pero entonces la idea es que después de que la niña paga y confirma, el pago es confirmado, entonces la niña puede agendar sus clases los días que prefiera y con el profesor que prefiera. ¿Cómo te parece esta dinámica completa de el manejo de horarios? Igual también procesa la información de tal manera que la entiendas y puedas cubrir la mayoría de los edge cases o casos de uso extremos del sistema para el manejo de horarios entre la academia, los docentes y los deportistas.

Y después: "Efectivamente son bloques de una hora".

- Queda en el ADR-0038. Reemplaza "el admin las agenda" del ADR-0010, L11 y L14.
- Supuesto, dicho al dueño y sin objeción: el admin define las horas de cada entrenador, y el entrenador no aprueba cada clase.
- **Fuera de las palabras del dueño, decidido por el equipo:** el horario empieza igual todos los días de la semana; las horas libres van una tras otra desde cada apertura; si mientras tanto se agenda una clase, la app pregunta otra vez; un cierre cancela clases de grupo y un cambio del horario habitual no.
- Las fechas de los festivos siguen la ley y se compararon con una lista publicada de los 19 festivos de 2027.

## L75 — 2026-12-30 — 24 horas de anticipación, y el admin decide si una clase se repone

A la pregunta de hasta cuándo puede cambiar una clase la deportista, y de si una clase de grupo perdida por un cierre se descuenta o se repone, el dueño respondió:

> Para responderte tus preguntas, me parece bien que los cambios de hora deban ser una solicitud mínimo 24 horas antes, y si una clase es cancelada por el administrador, yo creo que sí habría que reponerla, o no. Otra opción que tendríamos sería que el administrador, en el momento de cerrar la clase, configure en el sistema si la clase es reponible o se repone o no para todos sus clientes.

Luego se le presentó al dueño la lectura del equipo: los cambios de ella con 24 horas o más se aplican solos, sin aprobación; una clase que se repone recibe una nueva fecha para todo el grupo, o queda pendiente; una que no se repone no se descuenta; una personalizada que cancela la academia siempre se devuelve. A la pregunta de si cambiaba algo, el dueño respondió:

> No, así está perfecto

- Queda en el ADR-0038. También cambia el ADR-0037, donde solo el admin podía cancelar una personalizada.
- Decidido por el equipo: una reposición dura lo mismo que la clase original y cuenta en su mes.

## L76 — 2026-12-30 — La semana de los tres roles

Después de los horarios de la academia y de la agenda de personalizadas, el dueño preguntó:

> hiciste un gran trabajo, cuentame algo, estan completas todas las vistas de gestion de horarios y tiempos de la academia, el entnrenador y la deportista

El equipo respondió que faltaban tres: un solo calendario del admin con grupos y personalizadas, las horas que el admin le asignó a cada entrenador, y la vista de semana de la deportista con el detalle de una clase de grupo. A "¿Empiezo con esas tres vistas?" el dueño respondió:

> Sí, empieza

- Queda en el ADR-0010 (vistas) y en el ADR-0038 (quién lee las horas).
- **Fuera de las palabras del dueño, decidido por el equipo:** los calendarios van desde esta semana hasta unos dos meses adelante, sin semanas pasadas, porque el horario de los grupos no guarda historia; una personalizada cancelada sale del calendario, porque su hora queda libre otra vez; el entrenador ve solo esta semana, como antes; la deportista lee el nombre del entrenador de sus grupos, y todavía no ve su asistencia.
- No había artboard para las horas del entrenador, para cambiar de semana, ni para los cierres, las clases canceladas y las reposiciones dentro del calendario. Reutilizan las piezas de las otras pantallas.

## L77 — 2026-12-30 — Avisos en el celular

Con los horarios en producción, el equipo preguntó: "¿empiezo con los avisos al celular? Serían para clases canceladas, recordatorios de clase y pagos pendientes." El dueño respondió:

> Sí, empieza

- Queda en el ADR-0039. Completa el ADR-0010, el ADR-0012, el ADR-0028, el ADR-0036, el ADR-0037 y el ADR-0038.
- **Fuera de las palabras del dueño, decidido por el equipo:** los avisos de reposiciones, clases retomadas, personalizadas, pagos confirmados o rechazados y comprobantes nuevos; en el celular no van nombres, grupos, motivos ni valores; cerrar sesión detiene los avisos de ese dispositivo; los recordatorios de clase son solo para las deportistas; la campana en el encabezado, y "Enviado" en lugar de "Entregado", porque ningún servicio push informa si el aviso se mostró.
- El icono de la app instalada es la L y la P del logo, porque el icono que existía corta la P.

## L78 — 2026-12-30 — El aviso dice de qué se trata

El dueño activó los avisos en producción, le llegó uno real y escribió:

> Veo que la notificación en sí misma no trae ninguna información y si es posible sería chévere que no tuviera que abrir completamente para saber de qué se trata, sino que nativamente me mostrará un poco más de información. De lo contrario, déjala así sin problema.

- Queda en el ADR-0039. Reemplaza la parte de L77 que dejaba los grupos y los motivos fuera del celular.
- **Fuera de las palabras del dueño, decidido por el equipo:** qué datos van en el celular y cuáles no. El nombre de una deportista, los valores y los motivos que son solo de ella se quedan dentro de la app, porque muchas deportistas son menores y cualquiera puede leer una pantalla bloqueada. Por lo mismo, los campos del motivo de una clase de grupo piden no poner nombres ni datos de salud.

## L79 — 2026-12-30 — Los motivos salen de una lista

Después de aprobar los avisos de L78, el dueño preguntó:

> Y estos mensajes no puedes crearlos tú o predefinirlos tú mejor?

La app ya escribía todo menos el motivo, así que el equipo lo entendió como el motivo.

- Queda en el ADR-0038 y en el ADR-0039. Reemplaza la parte de L78 que pedía no poner nombres ni datos de salud en el motivo: con una lista no hay nada que escribir.
- **Fuera de las palabras del dueño, decidido por el equipo:** los nombres de la lista, que "Otro motivo" permita un detalle, y que ni un detalle ni un motivo de antes lleguen al celular.

## L80 — 2026-12-30 — Sacar a un entrenador

> Ya hice el flujo que me pediste y efectivamente las notificaciones o la notificación llegó al teléfono. […]
> Otra cosa que me preocupa es el CRUD de los entrenadores, que no se pueda eliminar después de haber sido creado. Eso es bastante básico e importante.

- **"Dar de baja"**: pide un motivo de la misma lista (L56). El entrenador pierde el acceso y sale de la lista, su historial se conserva y el admin lo puede reactivar.
- **"Eliminar"**: borra la cuenta del todo, solo si no tiene historial: ninguna clase personalizada, tampoco cancelada, ni asistencia que haya marcado. Es para un entrenador creado por error o de prueba.
- Sus próximas personalizadas se muestran antes de confirmar, las cancela la academia y las deportistas las recuperan (ADR-0038, L75).
- Queda en el ADR-0036, el ADR-0010 y el ADR-0038.
- **Fuera de las palabras del dueño, decidido por el equipo:** sus grupos pasan a otro entrenador en el mismo paso, porque un grupo siempre tiene uno. Un entrenador que vuelve conserva sus horas y no tiene grupos.
- El artboard "entrenador dar de baja" deja los grupos sin entrenador y no pide motivo. No había ninguno para reactivar ni para eliminar; reutilizan las piezas de las otras pantallas.

Se le contó al dueño cómo funciona, con el nuevo entrenador de cada grupo elegido en el mismo paso. A "¿Llevo la baja y eliminación de entrenadores a producción?" el dueño respondió:

> si

## L81 — 2026-12-30 — Los entrenadores siguen el horario de la academia

> ok, sigamos trabajando. Resulta que en el tema de los horarios de los entrenadores veo yo que hay que cargar los horarios de cada entrenador y no me gusta esto porque me parece que es duplicar trabajos. ¿Por qué? Porque al crear un entrenador, por defecto se le habilitan los slots de 1 hora durante la jornada completa de las horas de servicio de la academia de gimnasia. Entonces, estos horarios van muy conectados porque si hay un día donde la academia por alguna razón no abre todo el día o mediodía o algunas horas, entonces ningún profesor tendrá disponibilidad en esas horas. Entonces, el horario completo del entrenador por defecto es toda la jornada laboral del horario de la academia, para que no me hagas volver a configurar estas horas.

- Todos los entrenadores tienen el horario completo de la academia desde que se crean. Se lee cada vez, no se copia, así que cerrar un día o unas horas las cierra para todos. Reemplaza la parte de L74 en la que el admin definía las horas de cada entrenador.
- Los entrenadores que ya existían sin horas también siguen a la academia. Los que tenían horas propias las conservan.
- Queda en el ADR-0038.
- **Fuera de las palabras del dueño, decidido por el equipo:** el admin todavía le puede dar horas propias a un entrenador, porque en L74 algunos trabajan solo ciertos días y horas; y puede decir que uno no da personalizadas, porque no tener horas ya no significa eso.
- No había artboard: la pantalla de horas del entrenador reutiliza sus mismas piezas, con una lista arriba para elegir.

A la pregunta de si se publicaba, dejando disponible toda la jornada a quien no tenga horas propias, el dueño respondió:

> Sí, hasta producción

## L82 — 2026-12-30 — Las deportistas de un entrenador

El equipo ofreció: "¿Empiezo con la sección Deportistas del entrenador, con contacto de emergencia y salud?" El dueño respondió:

> ok, sigamos trabajando.

- Queda en el ADR-0036.
- **Fuera de las palabras del dueño, decidido por el equipo:** la llamada desde la lista, la marca de la alerta de salud y qué cuenta como una, el contacto de emergencia antes que todo en la ficha, la EPS y el tipo de sangre, y que la asistencia que ve un entrenador tenga solo las clases de sus grupos.
- Los artboards "deportistas" y "deportista perfil" del entrenador no tienen llamada y dejan el contacto de emergencia al final. También dibujan "Pagos", que un entrenador nunca ve, y "Documentos", que todavía no existe.

Se le contó al dueño cómo funciona. A "¿Publico también Deportistas del entrenador justo después, con su migración, si sus pruebas pasan?" el dueño respondió:

> Sí, también

## L83 — 2026-12-30 — El registro civil como documento de identidad

> Hay algo importantisimo que falta y es que en los tipos de documento para el registro hace falta el RC - Registro civil

- Queda en el ADR-0036. Se suma a los dos tipos de L46.
- **Fuera de las palabras del dueño, decidido por el equipo:** que solo lo puedan tener las deportistas, porque los entrenadores y los acudientes son adultos, y que su número siga las reglas de los otros tipos.

El dueño respondió a "¿Publico el registro civil en producción, con su migración, después de Deportistas y si todas las pruebas pasan?":

> si, Deploy Registro civil

## L84 — 2026-12-30 — Un grupo con varios niveles

> Hablemos de algo importante y son los grupos de entrenamiento. Resulta que en este momento, cada vez que yo creo un grupo de entrenamiento, tengo que asignarle un nivel al que corresponde ese grupo. Por ende, yo tengo que duplicar los mismos horarios por cada nivel. Y lo que quiero es más bien poder agregarle a un grupo múltiples niveles y no solamente un nivel, para que exactamente de la misma forma los estudiantes puedan ver los horarios y comprar los paquetes de esos niveles correspondientes, pero desde la configuración no tengo que crear los mismos grupos varias veces solamente para cambiarles el nivel. ¿Me entiendes?

- Queda en el ADR-0009 y el ADR-0010. Reemplaza la parte de L63 en la que un grupo tenía una modalidad y un nivel.
- **Fuera de las palabras del dueño, decidido por el equipo:** Recreativo se puede mezclar con niveles; la deportista conserva un solo nivel por modalidad; un nivel no se puede quitar mientras haya deportistas activas que lo necesiten en el grupo; los grupos repetidos no se unen solos.
- El artboard "grupo nuevo" no pide niveles. La primera versión los marcaba con botones como los de "Días". Ante la pregunta de publicarla, el dueño respondió:

> La lógica la veo correcta, lo único es que la UI no me gusta mucho. Yo preferiría que fuera algún tipo de labels o etiquetas que se pudieran agregar desde un campo sencillo y que también tuvieran la X para quitarlas en caso de que sean agregadas por error. Algo mucho más sencillo, más pequeño también, porque en tablet y desktop siento que ocupan muchísimo espacio esos botones.

- Los niveles ahora son etiquetas pequeñas dentro de un solo campo, del ancho de los demás: un menú las agrega y cada una tiene una X.

El dueño respondió de nuevo a "¿Publico los grupos con varios niveles en producción, con su migración, si todas las pruebas pasan?":

> Publicar

## L85 — 2026-12-30 — Todo al día, y respuestas que no estaban escritas

El dueño pidió:

> actualiza engram y /docs hasta aqui

El equipo comparó la app en producción con todas las páginas de este sitio. El número va después de L84, que es de un cambio que todavía no se publica.

**Respuestas del dueño que no tenían entrada.** Se citan desde las notas del equipo; "..." marca un corte de esas notas.

- 29 de diciembre, sobre aplicar las migraciones:

  > no quiero estar escribiendo mas los values de las variables de entorno ... quiero que tu lo puedas hacer

  Desde entonces las aplica el workflow manual "Database migrations" (ADR-0020).
- 30 de diciembre, sobre publicar el trabajo terminado:

  > que todo quede en produccion , sin ramas sueltas, sin worktrees

- 30 de diciembre, sobre que cada persona cree su propia contraseña, con una temporal del admin para quien la olvide:

  > Todavía no

  Queda en el ADR-0007. Se revisa antes de abrir al público.
- 30 de diciembre, sobre cargar los datos de la academia en producción:

  > Aun no voy a cargar todos los datos reales en produccion

**Contradicciones corregidas**, todas con decisiones que ya estaban en este registro:

- El ADR-0036 decía que el comprobante no lleva campos extra: L60 agregó dos opcionales.
- El ADR-0013 y Temas abiertos seguían preguntando el precio de una cantidad sin paquete: L57 lo decidió.
- El ADR-0014 y el ADR-0033 borraban los documentos de cualquier deportista desactivada, y preguntaban si ella puede borrar los suyos: L45 y L46 decidieron las dos cosas.
- El ADR-0037 contaba el primer mes de dos maneras: ahora L59 es la regla, y el cobro escrito por el admin queda para los casos sin cobro automático.
- Los ADR-0011, 0016, 0021, 0022, 0028 y 0032 y el brief de diseño guardaban detalles de antes de L12, L56, L60, L61, L69, L71, L72 y L77.

**Páginas nuevas:** [Arquitectura](/es/architecture/), que decía que no había nada decidido, y [Modelo de datos](/es/architecture/data-model/). [Resumen](/es/project/overview/) ahora
dice qué está en producción y qué falta construir.

## L86 — 2026-12-30 — Corregir un documento de identidad

El equipo propuso qué construir después, y preguntó "¿Empiezo con la corrección del documento?":

> 1. **Corregir el documento:** el admin cambia el tipo o el número de una deportista o un entrenador, y el número nuevo queda como su contraseña.

El dueño respondió:

> Sí, empieza

- Queda en los ADR-0006, ADR-0007, ADR-0015 y ADR-0036. Cierra el tema abierto de L66 y L83, salvo el documento de un admin.
- **No está en palabras del dueño, lo decidió el equipo:** el usuario nunca cambia; con un número nuevo se cierran sus sesiones abiertas y se abre una cuenta bloqueada; si solo cambia el tipo (de RC a TI), para ella nada cambia; también se corrige el documento de una deportista o un entrenador dados de baja; la auditoría no guarda ningún número.

## L87 — 2026-12-31 — Documentos de las deportistas, y el peso de todo lo que se sube

El equipo propuso el siguiente módulo, "Documentos", con nombre libre y sin lista de tipos, y preguntó "¿Empiezo ahora con Documentos, revisando
primero si "Nueva deportista" se abre con la credencial anterior?". El dueño respondió:

> Sí, empieza

Y agregó:

> Recuerda que hay que optimizar el peso de todos los documentos que se suben

- Queda en los ADR-0033, ADR-0014, ADR-0028 y ADR-0036. Cierra el tema abierto de los tipos.
- **La tarjeta de credenciales sí se quedaba:** abrir "Nueva deportista" o "Nuevo entrenador" por segunda vez mostraba la tarjeta de la persona registrada antes. Ahora los dos abren vacíos. La página solo la guardaba en el dispositivo del mismo admin.
- **No está en palabras del dueño, lo decidió el equipo:** un nombre ya usado pregunta antes de reemplazar; se aceptan fotos además de PDF; la entrenadora los ve en "Resumen"; la deportista entra desde "Mi cuenta" y puede eliminar también lo que la academia subió por ella; borrar muchos es todo o nada; los comprobantes en PDF se aligeran con el mismo paso; y los límites de L57 siguen, contados antes de la optimización.

## L88 — 2026-12-31 — El admin decide qué documentos se piden, a deportistas y entrenadores

El dueño vio las muestras de L87, antes de publicar nada, y respondió:

> Me gusta, pero e vez de que la gente pueda subir cualquier documento y ponerle nombre escribiendolo como quiera, es mejor que el Admin sea el que configure cuales son los documentos que necesita o que solicite y par los que le abra el espacio en el sistema para estandarizar la data y de esta maera las deportistas puedan ver cuales son los documentos solicitados y pendientes por subir para que hagan la respectiva entrega, claramente no debe haber cargado dos documentos del mismo a la vez por eso es mejor controlarlo asi

Y después:

> exacto, y de la misma manera para con los entrenadores

- Queda en los ADR-0033, ADR-0014 y ADR-0036. Reemplaza los nombres libres de L87, que nunca llegaron a producción.
- **Se le dijo al dueño como supuestos:** la lista es para todas las deportistas; el admin agrega, corrige y deja de pedir un documento; volver a subir reemplaza; un documento está pendiente o entregado y nadie lo aprueba; los entrenadores tienen su propia lista, y lo que entrega un entrenador es solo para él y los admins.
- **No está en palabras del dueño, lo decidió el equipo:** lo entregado se conserva cuando un documento se deja de pedir; "Dar de baja" conserva los documentos de un entrenador y eliminar la cuenta los borra; el nombre de un documento solicitado se puede corregir y nunca se borra; la deportista y el entrenador entran desde "Mis documentos" en el menú de usuario.

## L89 — 2026-12-31 — "Mi cuenta" para los tres roles

Después de publicar "Documentos", el equipo preguntó "¿Empiezo ahora con Mi cuenta?". El dueño respondió:

> Sí, empieza

- Queda en el ADR-0035, con ADR-0021 y ADR-0022. Construye lo que pidió L43 y faltaba: la deportista edita sus datos, y los entrenadores y admins tienen su propia "Mi cuenta".
- **No está en palabras del dueño, lo decidió el equipo:** los nombres que registró la academia son de solo lectura para deportistas y entrenadores, que solo agregan un segundo nombre o apellido que falte, y el admin corrige los suyos; del acudiente principal, quien aceptó los términos, solo cambia el celular; la salud se cambia y se vacía sin volver a aceptar los términos; entrenadores y admins tienen celular, opcional, y no dirección, fecha de nacimiento ni contacto de emergencia; cada persona cambia su propia foto y el admin sigue poniendo la de un entrenador; la auditoría guarda qué campos cambiaron y nunca sus valores.
- **Abierto:** cómo pasa otra persona a ser el acudiente principal, y dónde lee el admin el celular de un entrenador.

## L90 — 2026-12-31 — El entrenador tiene lo mismo que la deportista

El dueño vio las muestras de L89, antes de publicar nada, y respondió:

> En la vista del entrenador no veo el mismo módulo de mis documentos en caso de que el administrador haya solicitado algunos documentos a los entrenadores, y en la vista del entrenador no veo que pueda cambiar su foto de perfil. No entiendo por qué las inconsistencias.

- Queda en los ADR-0035, ADR-0033 y ADR-0038. Las muestras y producción eran dos cosas distintas: la foto del entrenador ya estaba en la versión nueva, y producción todavía no tiene "Mi cuenta" para entrenadores.
- **Se igualó:** "Mis documentos" en "Mi cuenta" del entrenador, con cuántos le faltan; sus disciplinas debajo de su nombre, como el artboard; y en "Inicio" y "Agenda", las clases personalizadas canceladas, como ya decía el ADR-0038 y solo tenía la deportista.
- **Diferencias que quedan, cada una con su razón:** dirección, fecha de nacimiento, emergencia, acudiente y salud, que nadie usa de un entrenador (ADR-0035); pagos y plan, que un entrenador no tiene; los documentos de una deportista los leen también sus entrenadores, y los de un entrenador solo los admins (L88); el recordatorio antes de clase, solo para deportistas (ADR-0010, tema abierto); el admin pone la foto de un entrenador y no la de una deportista (tema abierto).

Después, sobre el menú:

> El entrenado le faltaria el modulo de documentos en el Menu tanto mobile como Tablet y desktop

El equipo preguntó si la deportista también lo tiene, en lugar de "Torneos" en el celular hasta que exista: "¿Le pongo Documentos en los tres, en lugar de Torneos en el celular hasta que exista?". El dueño respondió:

> Si

> y pasa lo mismo con Torneos tanto en tablet como desktop supongo

- **Menú:** "Documentos" para entrenadores y deportistas en celular, tablet y escritorio. "Torneos" sale de los tres tamaños y vuelve cuando exista. Se aparta de los artboards por palabra del dueño (ADR-0031, ADR-0033).

## L91 — 2026-12-31 — Avisos de documentos solicitados y de un horario nuevo

El dueño preguntó:

> Cuales son los motivos por los que cada rol recibe notificacion push?

El equipo los listó, dijo que no se avisaban ni los documentos ni un horario nuevo de un grupo, y preguntó "¿Los agrego?" sobre un aviso para
cada uno. El dueño respondió:

> Sí, los dos

- Queda en los ADR-0039 y ADR-0033. Cierra el tema abierto del horario.
- **No está en palabras del dueño, lo decidió el equipo:** los dos esperan 5 minutos y juntan lo que cambie mientras tanto; el celular dice cuántos documentos se piden y no sus nombres, porque se escriben a mano; volver a pedir solo le avisa a quien no lo ha entregado; solo los días y las horas cuentan como cambio de horario, con los de antes en el aviso; cambiar solo el entrenador no se avisa.

## L92 — 2026-12-31 — La ficha completa de una deportista para el admin

El equipo le contó al dueño el orden de lo que falta por construir, que empieza por la ficha completa de la deportista para el admin. El dueño respondió:

> Sí, sigue en ese orden

- Queda en los ADR-0036, ADR-0021, ADR-0022 y ADR-0035. Construye lo que decidió el ADR-0036 y faltaba: el admin ve el contacto, los acudientes, la dirección, el contacto de emergencia, la salud y los términos aceptados de cada deportista, y registra con la cuenta lo que la academia ya tiene.
- **No está en palabras del dueño, lo decidió el equipo:** la salud tiene su propia pestaña y el admin nunca la registra, porque todavía nadie la autorizó, aunque el diseño la incluía; la deportista revisa lo que registró la academia desde el primer paso de su primer ingreso; quien acepta los términos es el acudiente principal, aunque la academia hubiera registrado a otro; después el admin solo lee; el celular de un entrenador se ve en "Editar entrenador", solo de lectura.
- **Abierto:** si el admin puede corregir el contacto y los datos de emergencia de una deportista, y si la salud se puede escribir en el alta.

## L93 — 2026-12-31 — El admin cambia el precio de la clase personalizada y sus paquetes

El equipo listó lo que faltaba para el lanzamiento, con "Precios de personalizadas: los cambias desde la app, con sus paquetes" en segundo lugar, y preguntó si seguía en ese orden. El dueño respondió:

> Sí, sigue en ese orden

- Queda en los ADR-0009, ADR-0013, ADR-0036 y ADR-0037.
- **No está en palabras del dueño, lo decidió el equipo:** los precios están en "Paquetes", como dice el brief de diseño, con el aspecto de los paquetes mensuales porque ningún artboard los dibuja; un paquete activo siempre cuesta menos que sus clases sueltas, por las palabras del dueño en L14 ("para que a la deportista le haga ir más económico"); los paquetes se desactivan, nunca se borran; el admin confirma después de ver quién paga otro precio; la deportista ve los paquetes y su ahorro al elegir, y su próximo total en "Mi plan".
- **La base de datos rechaza un plan de más de 99 personalizadas.** La app nunca ofreció más, pero una petición hecha a mano podía pedir cualquier número, y el total de una sola deportista podía detener el cobro mensual de todas.
- **Queda abierto:** si las deportistas reciben un aviso cuando un precio cambia lo que pagan.

## L94 — 2026-12-31 — Las reglas de la academia en "Configuración"

El equipo propuso el orden de lo que falta, con las configuraciones que solo tenía la base de datos después de los precios de las personalizadas. El dueño respondió:

> Sí, sigue en ese orden

- Registrado en el ADR-0036, con ADR-0012, ADR-0013, ADR-0014, ADR-0037 y ADR-0038.
- **No está en palabras del dueño, lo decidió el equipo:** cuáles cuatro reglas tienen campo, los límites de cada una, que el último día para pagar empieza el mes siguiente, que una clase agendada conserva su aviso y un comprobante su fecha, y que la duración de una personalizada, el peso de los archivos y el bloqueo del ingreso quedan fuera de la pantalla.
- **Corregido de paso:** un nuevo último día para pagar cambiaba de una vez el vencimiento de los cobros ya creados, y el precio del primer mes de quien había entrado antes del cambio. Ahora cada mes tiene el suyo.

## L95 — 2026-12-31 — Un permiso firmado para publicar fotos y videos

El dueño pidió:

> Hay algo muy importante que quiero que me aclares o de pronto que lo añadas y que a mí se me olvidó mencionarte y es que claro, como la mayoría de deportistas son menores de edad y para redes sociales se toma mucho contenido durante los entrenamientos y torneos y demás, debe estar la autorización con todo relacionado a la imagen de los menores de edad, tanto en fotografías como en videos, y publicación y uso de la misma. Ojalá que entendiendo que el aceptar esos términos y condiciones dentro de la aplicación legalmente nos cubre o nos protege por el uso de estas más adelante en redes sociales o en algún contenido audiovisual para la academia.

- Queda en el ADR-0040, con el ADR-0021. Al dueño se le dijo que aceptar los términos no lo cubre, y que la app ayuda a probar el permiso pero no comprueba que quien acepta sea de verdad el acudiente.
- **Se le dijo al dueño como supuestos:** va aparte de los términos, con registro de quién y cuándo; si dicen que no, ella entrena igual y la academia ve a quién no puede publicar; y se puede retirar después.
- **No está en palabras del dueño, lo decidió el equipo:** un sí y un no en vez de una sola casilla, y sin respuesta es un no; "Responder después"; el acudiente dice que escuchó a la deportista; un texto nuevo y cumplir 18 vuelven a preguntar; el admin nunca responde por nadie; las palabras son las del borrador para el abogado, marcadas como provisionales.
- **Abierto:** si los entrenadores ven quién no tiene permiso, si se les pregunta por su propia imagen, y si la academia recibe un aviso cuando retiran un permiso.

Después el dueño añadió la firma:

- Dueño (5:04 p. m.): "Entonces que aparezca una especie de Canva, ¿cierto? O de espacio con fondo blanco y algún tipo de Placeholder de la firma para que la persona entienda que allí, en este espacio blanco que ocupe en celular el ancho máximo del teléfono y luego se adapte hasta cierto tamaño suficiente con un max width para que la persona pueda firmar con su dedo desde el teléfono, o que haya un campo abajo chiquito que diga algo como o si prefieres y un botón adjuntar o cargar firma y lo adjunte desde una imagen."
- Dueño (5:08 p. m.): "la firma no es bloqueante ni obligatoria, sino que la persona igual podrá continuar al sistema y la firma quedaría en el módulo de documentos o donde mejor deba estar como algo pendiente."
- Dueño (5:07 p. m.), a la pregunta de enviar un código al correo del acudiente antes de firmar: "No".
- También queda en el ADR-0040. La pregunta se hace una vez por cada texto, y después espera en "Documentos", donde también se cambia la respuesta.
- Al dueño se le dijo que sin firma el admin la ve como sin permiso para publicar, y que "No autorizo" también se puede responder en "Documentos" para que deje de estar pendiente.
- **No está en palabras del dueño, lo decidió el equipo:** la constancia en PDF; qué se guarda con la firma; que un trazo muy corto se rechaza; los documentos pendientes también en "Inicio", para todo documento solicitado; y que las firmas se conservan mientras exista la cuenta.
- **Abierto:** cuánto tiempo se conserva una firma (abogado).

## L96 — 2026-12-31 — El admin corrige el contacto y la emergencia de una deportista

Con la ficha completa en producción, el equipo preguntó "¿Añado que el admin pueda corregir el contacto y la emergencia de una deportista? Te lo recomiendo, por si una familia avisa de un cambio por WhatsApp." El dueño respondió:

> Sí, añádelo

- Queda en los ADR-0036, ADR-0035 y ADR-0022. Cierra ese tema abierto de L92.
- **No está en palabras del dueño, lo decidió el equipo:** incluye el celular del acudiente principal y el segundo acudiente, que es el cambio más común, sin tocar quién aceptó los términos; el admin usa los formularios de "Mi cuenta", porque ningún artboard los dibuja; también se corrige a deportistas inactivas y retiradas; mientras ella llena su primer ingreso el admin solo lee; el contacto y los acudientes tienen cada uno su tarjeta en "Datos", con "Corregir" en el título.
- **Nadie sobrescribe sin saberlo:** si la deportista y el admin cambian lo mismo a la vez, al segundo se le avisa, no se escribe nada y el formulario ofrece cargar los datos actuales.
- **Queda abierto:** si a la deportista le llega un aviso de la corrección.

## L97 — 2026-12-31 — Cuentas de admin y desbloquear una cuenta

El equipo le contó al dueño el orden de lo que falta por construir, con las cuentas ("otros admins, desbloquear") después de la configuración. El dueño respondió:

> Sí, sigue en ese orden

- Queda en los ADR-0036, ADR-0007, ADR-0006 y ADR-0015. Construye lo que L45 agregó a la fase 1 y faltaba.
- **No está en palabras del dueño, lo decidió el equipo:** la academia siempre tiene un admin activo; nadie se da de baja a sí mismo; un admin se da de baja con un motivo, como dice L56, y puede volver; todos los admins pueden hacer todo; la cuenta de un admin no se elimina; el bloqueo de la red se explica y nunca se abre a mano, y desbloquear una cuenta no baja su conteo; las dos pantallas están en "Configuración", y la página de cada persona dice si su cuenta está bloqueada.
- **Otro admin corrige el documento de un admin.** Estaba abierto desde L86, y el equipo lo recomendó: sin eso, un error al registrar a un admin lo dejaba para siempre con una contraseña equivocada. Nadie corrige el suyo.
- **Abierto:** eliminar la cuenta de un admin, los niveles de admin y un entrenador que también es admin.

## L98 — 2026-12-31 — Un aviso cuando un precio nuevo cambia lo que paga una deportista

Después de publicar los precios de L93, el equipo le preguntó al dueño y le recomendó que sí:

> ¿Quieres que a la deportista le llegue un aviso cuando un precio nuevo cambie lo que paga? Te lo recomiendo, sin mostrar el valor en el celular.

El dueño respondió:

> Sí, avísales

- Queda en el ADR-0039, con ADR-0009 y ADR-0037. Cierra el tema abierto de L93.
- **No está en palabras del dueño, lo decidió el equipo:** también cubre los paquetes mensuales, cuyo precio también cambia el admin; lo que cuenta es el total de su mes y no cada precio; espera 5 minutos y junta los cambios, como los de L91; el celular dice desde qué día y no si sube o baja; los valores, el nuevo y el de antes, están en "Notificaciones"; sale a cualquier hora, como todo aviso de un cambio.

## L99 — 2026-12-31 — El admin ve el registro de cambios

El equipo le contó al dueño el orden de lo que falta por construir, con el visor de auditoría después de las cuentas. El dueño respondió:

> Sí, sigue en ese orden

- Queda en el ADR-0036. Construye el visor que L45 agregó a la fase 1. No se guarda nada nuevo: la pantalla lee la auditoría que ya existía.
- **No está en palabras del dueño, lo decidió el equipo:** solo lo ven los admins; se abre desde "Configuración"; las filas de un mismo paso se leen juntas; todas las secciones del menú y las fechas, que los artboards no dibujan; del contacto, los acudientes y la salud solo dice qué campos cambiaron; los motivos de un estado, una ausencia y una clase cancelada no se muestran.
- **La opción más segura hasta que el dueño decida:** se guarda sin fecha de vencimiento, nadie lo puede editar ni borrar, y no se puede descargar.
- **Encontrado de paso:** el motivo de un estado, que puede ser una lesión, y el texto libre de una ausencia o de una clase cancelada quedan para siempre en la auditoría. La pantalla no los muestra. El equipo recomienda dejar de guardarlos ahí.
- **Abierto:** cuánto tiempo se guarda, esos motivos, y descargarlo.

## L100 — 2027-01-01 — Los comprobantes vencidos se borran

El equipo le contó al dueño el orden de lo que falta por construir, con la tarea que borra los comprobantes vencidos después del visor de auditoría. El dueño respondió:

> Sí, sigue en ese orden

- Queda en los ADR-0014 y ADR-0028. Construye el borrado decidido en L15, con los meses que el admin elige desde L94.
- **No está en palabras del dueño, lo decidió el equipo:** se ejecuta cada hora; un comprobante "Por confirmar" espera al admin, aunque ya pasara su fecha; uno rechazado y reemplazado se borra en su propia fecha; la deportista también lee que se borró; el borrado queda en el historial del pago y en "Auditoría".
- **No depende de los avisos del celular:** la app conecta la tarea cuando se envía un comprobante.
- **Encontrado de paso:** la página del admin decía "eliminado por antigüedad" también cuando el archivo no se podía abrir por otra razón. Ahora solo lo dice cuando se borró.
- **Abierto:** los comprobantes subidos pero nunca enviados.

## L101 — 2027-01-01 — Aceptan los acudientes registrados, y volver atrás nunca la deja atascada

El dueño registró en producción una deportista con dos acudientes y abrió su primer ingreso:

> Te voy a contar un caso de uso. Acabo de crear un perfil de deportista desde el perfil administrador claramente, donde registré los datos completos de la deportista. Adicionalmente, registré los datos completos de 2 acudientes. Posterior a esto, cuando abrí por primera vez el formulario de la deportista, ya habiendo registrado los datos de 2 acudientes, el formulario de la deportista me continuaba pidiendo los datos de los acudientes sin detectar que ya habían 2 acudientes registrados para este mismo usuario. Eso quiere decir que los datos no se están consumiendo desde la misma fuente de información, por lo que necesito que revises eso porque tiene que estar 100% sincronizado y actualizado todo el tiempo.

Y dos minutos después:

> El otro problema que tuve fue que cuando estaba haciendo o llenando los formularios de la deportista en el ingreso por primera vez, y dentro de ese flujo de información intenté instalar la aplicación de manera nativa en el teléfono con las instrucciones que hay. Por error quité el menú contextual o le di al botón de atrás y regresé al formulario en vez de pasar a la vista que tenía. Pero el problema fue que luego al volverle a dar continuar para tratar de avanzar nuevamente, entonces estaba recibiendo un error que decía que los datos no podían ser registrados por algún error y no me permitió volver a avanzar. Así que esto también puede ser un problema para los usuarios.

Cuando le preguntaron dónde pasó, el dueño respondió:

> En somoslatinpro.com

- Queda en los ADR-0021 y ADR-0022.
- **La causa de lo primero:** la hoja de los términos solo leía aceptaciones anteriores, nunca los acudientes que la academia había registrado. Era peor que volver a preguntar: si el nombre no se escribía exactamente igual, el acudiente principal se borraba con su celular, y un segundo acudiente que aceptaba podía quedar dos veces.
- **La causa de lo segundo, reproducida con los pasos del dueño:** el botón de atrás mostraba un paso que ya estaba terminado, y el control del primer ingreso devolvía su "Continuar" antes de que llegara, así que siempre fallaba y no quedaba nada en el registro del servidor. Lo mismo pasaba con una sesión que ya había terminado, y en las fotos, los datos y el plan.
- **Encontrado por las pruebas en navegador:** el botón de atrás también podía terminar en una página de error del navegador, porque guardaba a dónde la había mandado la app en un paso anterior. El navegador ya no lo guarda.
- **No está en palabras del dueño, lo decidió el equipo:** quien acepta dice quién es, entre los registrados u "Otra persona", y un registrado solo escribe su documento; no aparece nadie elegido ni ninguna casilla marcada, y elegir a otra persona las limpia; quien acepta es el acudiente principal y el otro queda como segundo; con dos registrados y otra persona que acepta, ella dice cuál de los dos queda; si la academia cambió algo mientras la hoja estaba abierta, no se acepta nada hasta que lo lea de nuevo.
- **En todas las pantallas que guardan sus datos,** una copia vieja de un formulario nunca reemplaza datos más nuevos, ahora también en el primer ingreso, en la fecha de nacimiento y en la salud.
- **Enviar un paso dos veces no cambia nada.** Una sesión que terminó la lleva a ingresar de nuevo, sigue donde iba, y el registro del servidor dice por qué, sin datos personales.
- **Deportistas que aceptaron antes de esto:** puede faltar el acudiente principal que registró la academia, o el segundo puede estar dos veces. "Auditoría" muestra que la deportista quitó el "Acudiente principal". Los valores no se guardan ahí, así que el admin los escribe otra vez en "Datos".
- **Abierto:** cómo pasa otra persona a ser el acudiente principal después del primer ingreso, y las deportistas con más de dos acudientes.

## L102 — 2027-01-01 — Otra persona pasa a ser el acudiente principal, y acepta los términos

El equipo le dio al dueño una lista de lo que faltaba. Su segundo punto era cambiar el acudiente principal, que no se podía después del primer ingreso; el nuevo acudiente aceptaría otra vez los términos. El cuarto era leer la app sin conexión. El dueño respondió:

> Vamos con la 2 y luego la 4

- Queda en el ADR-0021, con los ADR-0035, ADR-0036, ADR-0039 y ADR-0040. Cierra el tema abierto de L89 y L101.
- **Dicho al dueño con la lista:** el de ahora sigue siendo el acudiente principal hasta que el nuevo acepte.
- **No está en palabras del dueño, lo decidió el equipo:** lo inicia el admin desde "Datos" y dice quién queda como segundo; el nuevo acudiente acepta en la cuenta de la deportista, con su documento; lo puede dejar para después, y nunca bloquea a la deportista; el admin lo puede cancelar hasta entonces; a la deportista le llega un aviso que no nombra a nadie; mientras espera, solo pueden cambiar los celulares de los acudientes.
- **La opción más segura hasta que el dueño decida:** solo lo inicia un admin, no la familia; el permiso de fotos se pregunta otra vez, y el sí anterior deja de contar; el contacto de emergencia queda como está, y las pantallas avisan cuando es la persona que sale; el cambio pendiente no vence; a los admins no les llega un aviso cuando se acepta.
- **Nada se pierde:** las aceptaciones y respuestas anteriores quedan como estaban, y el cambio ocurre completo o no ocurre, también si el admin lo cancela en el mismo segundo en que el nuevo acudiente acepta.
- **Abierto:** los puntos de arriba que el dueño puede cambiar, y una menor sin acudiente principal.

## L103 — 2027-01-01 — Las clases y el plan se pueden leer sin señal

El equipo le dio al dueño la lista de lo que faltaba para escoger. La número 2 era cambiar el acudiente principal, y la número 4 era ver la app sin internet: horarios y plan, cuando solo "Asistencia" abría sin señal. El dueño respondió:

> Vamos con la 2 y luego la 4

- Queda en el ADR-0027. Construye la lectura que L28 decidió y que L67 dejó pendiente.
- **No está en palabras del dueño, lo decidió el equipo:** una página "Sin conexión" por rol en vez de una copia de cada pantalla; clases hasta el domingo de la semana siguiente; sin valores ni pagos, tampoco los de la deportista; las copias duran 7 días; el motivo de una clase cancelada no se guarda; cerrar sesión sin señal borra las copias, y la sesión termina cuando hay señal.
- **Los diseños** dibujan una pantalla sin señal que promete datos guardados en general. No dibujan qué tiene, así que usa las tarjetas de "Inicio" y el aviso de "Asistencia".
- **Encontrado en el camino:** cuando el servidor fallaba a mitad de camino, la página de error tomaba el lugar de la copia buena de "Asistencia". Ahora queda la copia anterior.
- **Abierto:** si siete días está bien, y si los nombres de las deportistas pueden quedar en los dispositivos de entrenadores y admins. El equipo recomienda dejar las dos como están.

## L104 — 2027-01-01 — Cada lesión con su nombre y su fecha

El dueño, sobre el paso de salud del primer ingreso:

> Otra cosa que me pareció por mejorar es que hay un campo en el primer ingreso dentro del formulario que dice condiciones o lesiones y es un campo completamente abierto. Me gustaría más bien que fuera como un tipo checkbox en donde si yo, o más bien un toggle de sí y no, donde si yo activo que sí tengo o tuve alguna lesión, pueda registrar la fecha de la lesión y el nombre de la lesión, para que el profesor tenga conocimiento por lo menos de hace cuánto fue provocada la lesión y a partir de ahí pueda evaluar el estado actual con la deportista.

La primera versión tenía dos cajas, "Sí" y "No". El dueño, el mismo día:

> Dos inputs de tipo check. Me gustaría que fuera un toggle más como al estilo Apple que se usan normalmente para los themes, que es como un slider.

- Queda en los ADR-0022, ADR-0035 y ADR-0036.
- **No está en palabras del dueño, lo decidió el equipo:** un interruptor apagado no se guarda como un "no", porque puede que nadie lo haya tocado, así que el entrenador lee "Ninguna reportada"; varias lesiones; el mes y el año, con el día opcional y "No lo recuerdo" para el mes, así nadie inventa una fecha; las condiciones médicas tienen su propia pregunta; el mismo formulario está en "Mi cuenta"; el admin lee lo mismo que el entrenador; cualquier lesión cuenta como alerta de salud.
- **Lo que ya estaba escrito** en el texto abierto se queda como estaba hasta que la deportista diga qué es. La app no adivina.
- **Sin artboard:** el diseño dibuja el texto abierto. Las preguntas usan el interruptor que la app ya tiene.
- **Encontrado de paso:** en el primer ingreso, al corregir un campo con error la primera letra llevaba el foco al resumen, y eso cierra el teclado del celular. Quedó arreglado aquí en los datos personales, y con L102 en la hoja de los términos y en el formulario donde el admin crea una deportista.
- **Abierto:** si una lesión que sanó hace mucho sigue contando como alerta.

## L106 — 2027-01-01 — Cada toque tiene respuesta inmediata, y lo que acompaña a una pantalla cambia con ella

El dueño:

> Quiero que por otro lado empices un proceso de analisis del sistema para implementar estrategias de caching o algo que me propongas para optimizar al maximo el sistema porque al usuar el sitio en este momento, al darle click o tab a un modulo o cambiar de vista , se siente super lento la carga y el render de datos, no hay skeletons ni nada tampoco que le de feedback al usuario de su solicitud.

Y mientras se construía:

> De todas formas aun no terminamos por completo el sistema por lo que si hay cambios de estructura en las paginas, hay que actualizar skeletons y cache y objetos guardados en storage o lo que sea,

- Queda en el ADR-0041, con el ADR-0027.
- **La causa, medida:** no era la cantidad de datos, sino esperar en fila. Cada vista comprobaba la sesión dos veces y después pedía sus datos, de 5 a 11 consultas una tras otra, y cada enlace hacía lo mismo para preparar la vista siguiente.
- **Sin caché, a propósito.** El dueño pidió que los datos estén siempre al día (L101). Pedir todo al mismo tiempo gana casi todo lo que ganaría una caché, y nada viejo se puede mostrar.
- **No está en palabras del dueño, lo decidió el equipo:** la barra arriba de la página mientras algo viene en camino; las listas de pagos confirmados y rechazados llegan de a 50; las copias para leer sin señal se hacen tres segundos después de abrir, no de inmediato.
- **Encontrado en el camino:** la lista de pagos confirmados no tenía límite, y la base de datos corta cualquier respuesta en mil, así que después de eso habrían faltado algunos sin avisar. Y una marca de asistencia que el servidor no pudiera leer habría frenado a todas las demás de ese equipo.
- **Simulado, no medido en producción.** Los números y cómo se tomaron están en el ADR.
- **Encontrado al publicar:** el servidor de la app y la base de datos de producción están en dos regiones distintas, Virginia y Oregón.
- **Abierto:** cuál de las dos se mueve, y los enlaces de las fotos. Ver Temas abiertos.

## L107 — 2027-01-02 — La app es más compacta, con una sola escala para los tres roles

El dueño:

> Ademas de que creo que hay que optimizar el sistema por que los tamaños de todo siento qu eestan muy grandes , como que todo tiene demasiado padding y esa parte de diseño falta pulirla y tomar mejores desiciones sin atentarcontra el a11y , Yo instale 4 o 5 skills con conocimiento respeto a todo esto que me gustaria que revisaras como las puedes aplicar a este sistema en caso de que sean realmente utiles o necearias.

- Queda en el ADR-0042, que reemplaza las medidas del ADR-0030 y el radio del ADR-0031.
- **Medido antes y después** en 32 pantallas: en un celular las páginas son 12 % más cortas y se ven 22 % más filas y tarjetas sin desplazarse; en un computador, 16 % y 25 %.
- **No está en palabras del dueño, lo decidió el equipo:** las medidas; el título en la misma línea de la campana y el avatar desde 768 px; la landing se queda como estaba.
- **Encontrado en el camino:** el filtro de "Pagos" se salía 15 px en un celular de 360 px, y varios enlaces y botones pequeños tenían menos de 44 px para tocar. Los dos quedaron corregidos.
- **Abierto:** tres cambios de estructura. Ver Temas abiertos.

## L108 — 2027-01-01 — La deportista se entera al momento de que su pago fue confirmado

El dueño, después de probar un pago completo como admin y como deportista:

> hice el flujo de pago entre el Admin y un Deportista y , despues de subir el pago y pasar a estado "por confirmar", una vez el admin confirma el pago, el Deportista NO ES NOTIFICADO respecto a que su pago ha sido verificado por la academia.

- Queda en el ADR-0039.
- **Causa:** el aviso se escribía, pero una app que ya estaba abierta no volvía a mirar. Solo lo hacía cuando el celular mostraba un aviso; sin ellos la campana seguía igual, incluso al cambiar de pantalla, y "Pagos" e "Inicio" seguían en "Por confirmar" hasta salir de ellas. Pasaba lo mismo con todos los avisos, en los tres roles.
- **No está en palabras del dueño, lo decidió el equipo:** un mensaje sobre cualquier pantalla que se queda hasta que lo abra o lo cierre; cerrarlo marca ese aviso como leído; solo lo de la última semana; al volver a la app la pantalla siempre se trae de nuevo.
- **Técnica:** una señal vacía en un canal privado de Supabase Realtime, que la app no usaba hasta ahora.
- **Abierto:** ofrecer los avisos del celular justo después de subir un comprobante.

## L109 — 2027-01-02 — La deportista agenda la fecha y el admin asigna el entrenador

El dueño, sobre los personalizados:

> Respecto a los personalizados hay una regla clara y es que el Deportista escoge la fecha y el Admin asigna el Entrenador. casi nunca se da el caso de que se compren mas de 2 o 3 personalizados al mes y la idea es que esta persona o deportista vea cuantos personalizados pago y vea que los debe Agendar en el calendario de la academia mirando en un calendario los slots de una hora disponibles dentro de los rangos de trabajo de la Academia,

> Algo importante, la deportista podra ver que en ciertos espacios, en la academia hay clases de ciertos grpos de trabajo y niveles pero esto no es un bloqueante para agendar su personalizado en este slot y ya la academia de manera interna se encarga de asignarle el entrenador a la deportista.

Cuando se le preguntó cuántas puede haber a la misma hora:

> Quiero que si exista un limte pero que este valor pueda ser un parametro del Admin

- Queda en el ADR-0038, con los ADR-0010, ADR-0013, ADR-0036 y ADR-0039. Reemplaza la parte del L74 en que la deportista elegía el entrenador.
- **No está en palabras del dueño, lo decidió el equipo:** el máximo empieza en 3 y cuenta todas las personalizadas de la academia; bajarlo no cancela nada; un admin lo puede pasar después de una advertencia; una hora se ofrece aunque ningún entrenador esté libre; a un entrenador con clase de grupo, o que no trabaja entonces, se le puede asignar después de una advertencia, y a uno con otra personalizada no; una clase movida conserva su entrenador si está libre; cuando un entrenador pierde la hora o sale de la academia, la clase sigue y espera otro, y no se cancela; los admins reciben un aviso de cada clase por asignar y otra vez un día antes; el calendario nombra los grupos y sus niveles, nunca a las deportistas.
- **Lo que ya estaba agendado** conserva su entrenador.
- **Abierto:** si los admins quieren un aviso cuando una deportista cancela su clase. Hoy la ven en "Personalizados". Las funciones de la versión anterior siguen en la base de datos hasta que la nueva esté en producción. Ver Temas abiertos.

## L110 — 2027-01-02 — El servidor pasa a Oregón, junto a la base de datos

Cuando se le preguntó si pasarlo, el dueño primero dudó que el plan gratuito lo permitiera:

> No se si lo podamos hacer por lo que trabajamos sobre la capa gratuita

La documentación de Vercel dice que el plan gratuito escoge una región, la que sea, sin costo. Entre pasarlo y dejarlo, el dueño escogió:

> Pasarlo a Oregón

- Queda en los ADR-0017 y ADR-0041. Cierra lo que el L106 dejó abierto sobre las regiones.
- **No está en palabras del dueño, lo decidió el equipo:** la región queda escrita en `vercel.json` de `pwa`, para que el cambio y la vuelta atrás (`iad1`) pasen por revisión como cualquier otro.
- **Simulado, no medido en producción:** unos 50 ms menos por vista.
