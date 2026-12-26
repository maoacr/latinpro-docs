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
