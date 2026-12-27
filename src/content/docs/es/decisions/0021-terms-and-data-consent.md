---
title: 'ADR-0021: Términos y autorización de datos en el primer login'
description: Un modal bloqueante recoge la aceptación versionada, dada por el acudiente en el caso de menores, y la registra con evidencia.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/consent
- **Log**: L22, L23

## Contexto

La Ley 1581 de 2012 y el Decreto 1377 de 2013 (art. 12) exigen autorización para tratar datos personales y, en el caso
de menores, esa autorización la da su representante legal. Los acudientes no tienen cuenta (ADR-0006).

## Decisión

- En el primer login, antes que cualquier otra cosa, aparece un modal bloqueante de **"Términos y Condiciones"**. No se puede usar la app sin aceptarlo.
- El modal tiene **dos casillas separadas**: Términos y Condiciones, y Política de Tratamiento de Datos Personales.
- **Cuentas de menores:** el modal pide nombre completo, documento y parentesco del acudiente, y el acudiente acepta
  con una declaración explícita de actuar como representante legal de la deportista.
- **Cuentas de adultos** (entrenadores, deportistas mayores de edad) aceptan por sí mismos.
- Cada aceptación guarda: usuario, versiones aceptadas de los documentos, fecha y hora (America/Bogota), IP, dispositivo (user agent)
  y, para menores, los datos del acudiente.
- Los documentos están **versionados**; cuando se publica una versión nueva, se vuelve a pedir la aceptación en el siguiente login.
- Los registros de aceptación solo se agregan (nunca se editan ni se borran mientras exista la cuenta).

## Consecuencias

- Saber si una cuenta es de una menor requiere la fecha de nacimiento en el alta (pendiente de confirmar; amplía ADR-0006).
- Los textos legales los revisa un abogado; este ADR define el mecanismo, no el contenido legal.
