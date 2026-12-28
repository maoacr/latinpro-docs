---
title: 'ADR-0007: Documento de identidad como contraseña permanente'
description: La contraseña es el número de documento; riesgo aceptado por el dueño, con mitigaciones obligatorias.
---

- **Estado**: Aceptado (riesgo aceptado por el dueño)
- **Fecha**: 2026-12-26
- **Engram**: latinpro/auth-provisioning
- **Log**: L5, L6

## Contexto

El dueño quiere credenciales que no requieran entregar nada más que el usuario. El número de documento
lo puede adivinar cualquiera que conozca a la deportista (compañeras, entrenadores, planillas impresas),
y la mayoría de las deportistas son menores.

## Decisión

La contraseña es el número de documento del usuario y es permanente; por ahora las deportistas no pueden cambiarla.

Mitigaciones obligatorias:

- Las contraseñas se guardan solo como hash lento de una vía (Argon2id o bcrypt); nunca en texto plano, logs ni respuestas posteriores a la creación.
- Límite de intentos de login por usuario y por IP, con bloqueo temporal tras fallos repetidos: **5 fallos por usuario** y **30 fallos por IP** en **15 minutos** (L48; por IP es mayor porque las deportistas comparten el Wi-Fi de la academia).
- Se auditan los logins fallidos y exitosos.

## Consecuencias

- La toma de una cuenta por alguien que conoce el documento es un riesgo aceptado y documentado.
- Revisar este ADR antes de agregar funciones sensibles de autogestión (pagos hechos por la deportista, datos personales editables).
