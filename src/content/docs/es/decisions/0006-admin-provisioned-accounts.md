---
title: 'ADR-0006: Cuentas creadas por el admin y formato de usuario'
description: Solo el admin crea cuentas de deportistas y entrenadores; los usuarios siguen un formato determinista.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/auth-provisioning
- **Log**: L5, L6, L8, L66

## Contexto

No hay auto-registro. El admin da de alta a deportistas y entrenadores y les entrega sus credenciales.

## Decisión

**Alta.** El admin registra una nueva deportista (y de la misma manera un entrenador) con:

| Campo | Obligatorio |
| --- | --- |
| Primer nombre | Sí |
| Segundo nombre | No |
| Primer apellido | Sí |
| Segundo apellido | No |
| Tipo y número de documento | Sí (es la contraseña, ver ADR-0007) |

El sistema crea el registro y responde con los datos iniciales de login.

**Usuario.** `primernombre + primerapellido + primera letra del segundo apellido`.

Normalización: minúsculas, sin tildes, `ñ` → `n`, sin espacios.
Ejemplo: María José De la Cruz Peña → `mariadelacruzp`.

**Choques**, en orden:

1. Se agregan más letras del segundo apellido (`mariagomezp` → `mariagomezpe` → … → `mariagomezperez`).
2. Cuando se acaban las letras, o no hay segundo apellido, se agrega un sufijo numérico desde 2
   (`mariagomezperez2`, `mariagomez2`).

**Cambios.** Por ahora las deportistas no pueden cambiar su usuario ni su contraseña. El admin puede corregir los nombres de una
deportista o un entrenador; el usuario, que ya se entregó, no cambia con el nombre nuevo (log L66).

**Menores.** La deportista usa la cuenta. Los tutores no tienen cuenta.

## Consecuencias

- El generador de usuarios es determinista y debe tener tests para cada paso de choque.
- La generación y el chequeo de unicidad deben ser atómicos (restricción única) para evitar carreras entre dos admins.
- Los avisos a tutores necesitan un canal fuera de la app (se decide con integraciones).
