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
