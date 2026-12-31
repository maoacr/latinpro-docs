---
title: 'ADR-0035: Módulo "Mi cuenta" para cada rol'
description: Deportistas, entrenadores y admins gestionan su propia información personal desde un módulo "Mi cuenta".
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-27
- **Engram**: latinpro/auth-provisioning
- **Log**: L43, L66, L77

## Decisión

- Cada rol (deportista, entrenador, admin) tiene un módulo **"Mi cuenta"** para ver y editar su propia información personal.
- Las deportistas editan los campos de ADR-0022 (identidad, contacto, acudiente, emergencia, salud opcional) y su foto de perfil.
- Usuario y contraseña siguen en solo lectura y los gestiona la academia (ADR-0006, ADR-0007).

## Consecuencias

- RLS: cada usuario actualiza solo su propio perfil.
- Cambiar la fecha de nacimiento la vuelve a comparar con la marca de menor y avisa al admin si no coincide (ADR-0022).
- Las ediciones quedan auditadas (quién cambió qué y cuándo).
- Construido hasta ahora: la foto de la deportista (log L66) y los avisos de su celular (log L77). Editar sus datos, y "Mi cuenta" para entrenadores y admins, todavía no están construidos. Mientras tanto, el admin pone la foto de un entrenador.
