---
title: 'ADR-0022: Onboarding del primer login — autorización y después datos personales'
description: En el primer login la deportista acepta los términos y luego debe completar su formulario de datos personales, incluida la fecha de nacimiento.
---

- **Estado**: Aceptado (campos del formulario pendientes)
- **Fecha**: 2026-12-26
- **Engram**: latinpro/consent
- **Log**: L25

## Decisión

El primer login de una deportista sigue este orden obligatorio:

1. Términos y autorización de datos (ADR-0021).
2. **Formulario de datos personales.** La deportista debe completarlo antes de usar la app. Incluye la **fecha de nacimiento**,
   a partir de la cual el sistema deduce su edad.
3. Selección de plan (ADR-0013).

## Consecuencias

- La edad siempre se calcula a partir de la fecha de nacimiento, nunca se guarda como número.
- Si la fecha de nacimiento indica que es adulta y la cuenta se registró como menor (o al revés), se avisa al admin para que lo revise.

## Abierto

- La lista de campos de datos personales.
