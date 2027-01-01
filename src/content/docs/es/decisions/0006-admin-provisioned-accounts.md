---
title: 'ADR-0006: Cuentas creadas por el admin y formato de usuario'
description: Solo el admin crea las cuentas de deportistas, entrenadores y otros admins; los usuarios siguen un formato determinista.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/auth-provisioning
- **Log**: L5, L6, L8, L50, L59, L66, L83, L86, L97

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
| Tipo y número de documento | Sí (es la contraseña, ver ADR-0007). CC o TI; RC solo para una deportista (ADR-0036, log L83) |
| Disciplina, modalidad, nivel y grupo (deportistas) | No, se pueden asignar después en su ficha (log L50, L59) |

Otro admin se registra con los mismos nombres y documento, CC o TI (log L97). La base de datos no acepta un documento repetido, así que una persona tiene una sola cuenta con un solo rol.

El sistema crea el registro y responde con los datos iniciales de login.

**Usuario.** `primernombre + primerapellido + primera letra del segundo apellido`.

Normalización: minúsculas, sin tildes, `ñ` → `n`, sin espacios.
Ejemplo: María José De la Cruz Peña → `mariadelacruzp`.

**Choques**, en orden:

1. Se agregan más letras del segundo apellido (`mariagomezp` → `mariagomezpe` → … → `mariagomezperez`).
2. Cuando se acaban las letras, o no hay segundo apellido, se agrega un sufijo numérico desde 2
   (`mariagomezperez2`, `mariagomez2`).

**Cambios.** Por ahora las deportistas no pueden cambiar su usuario ni su contraseña. El admin puede corregir los nombres de una
deportista o un entrenador; el usuario, que ya se entregó, no cambia con el nombre nuevo (log L66). El admin también corrige el tipo o el número
de su documento, y ahí tampoco cambia el usuario (log L86). El número es la contraseña: el ADR-0007 dice qué cambia con él. El documento de un admin lo corrige otro admin, nunca él mismo (log L97).

**Menores.** La deportista usa la cuenta. Los tutores no tienen cuenta.

## Consecuencias

- El generador de usuarios es determinista y debe tener tests para cada paso de choque.
- La generación y el chequeo de unicidad deben ser atómicos (restricción única) para evitar carreras entre dos admins.
- Los tutores no reciben avisos propios: leen lo que llega al celular donde está la cuenta de la deportista (ADR-0039).
