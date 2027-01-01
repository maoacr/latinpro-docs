---
title: 'ADR-0035: Módulo "Mi cuenta" para cada rol'
description: Deportistas, entrenadores y admins gestionan su propia información personal desde un módulo "Mi cuenta".
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-27
- **Engram**: latinpro/auth-provisioning
- **Log**: L43, L66, L77, L89, L90, L92, L96, L102, L104

## Decisión

- Cada rol (deportista, entrenador, admin) tiene un módulo **"Mi cuenta"** para ver y editar su propia información personal.
- Las deportistas editan los campos de ADR-0022 (identidad, contacto, acudiente, emergencia, salud opcional) y su foto de perfil.
- Usuario y contraseña siguen en solo lectura y los gestiona la academia (ADR-0006, ADR-0007).

## Consecuencias

- RLS: cada usuario actualiza solo su propio perfil.
- Cambiar la fecha de nacimiento la vuelve a comparar con la marca de menor y avisa al admin si no coincide (ADR-0022).
- Las ediciones quedan auditadas (quién cambió qué y cuándo).
- El admin sigue pudiendo poner la foto de un entrenador; la de una deportista, solo la pone ella (log L66).

## Quién cambia qué (log L89)

| Dato | Deportista | Entrenador | Admin |
| --- | --- | --- | --- |
| Sus nombres | Los lee. Agrega un segundo nombre o segundo apellido que falte | Igual que la deportista | Los corrige |
| Documento, usuario y contraseña | Lee el documento y el usuario | Igual | Igual |
| Fecha de nacimiento, contacto, dirección, contacto de emergencia | Los cambia. Lo obligatorio no puede quedar vacío | — | — |
| Celular | Lo cambia, opcional | Lo cambia, opcional | Lo cambia, opcional |
| Acudiente principal, quien aceptó los términos | Cambia solo el celular | — | — |
| Segundo acudiente | Lo agrega, lo cambia y lo quita | — | — |
| Salud | La cambia y la vacía, siempre opcional. Agrega una lesión nueva cuando ocurra (log L104) | — | — |
| Foto y avisos de su celular | Los cambia | Los cambia | Los cambia |

- **El entrenador tiene lo mismo que la deportista (log L90):** su foto, sus documentos con cuántos le faltan, la disciplina que dirige debajo de su nombre y los avisos de su celular. Las filas con "—" son la única diferencia: nada en la app usa esos datos de un entrenador o un admin.
- **El admin lee lo que escribieron los demás (log L92):** los datos, la salud y las aceptaciones de una deportista en su ficha, y el celular de un entrenador en "Editar entrenador". La salud, la fecha de nacimiento y las aceptaciones son solo de lectura.
- **El admin corrige una parte (log L96):** el contacto, la dirección, el contacto de emergencia, el celular del acudiente principal y el segundo acudiente, con los mismos formularios (ADR-0036). La deportista los sigue cambiando, y "Mi cuenta" muestra lo corregido.
- **Aquí no se elige otro acudiente principal (log L102):** la familia se lo pide a la academia, y el admin inicia el cambio (ADR-0021). Mientras el nuevo acudiente no haya aceptado, "Mi cuenta" tiene una fila que lo abre, y el formulario de los acudientes solo cambia sus celulares.
- **Nadie sobrescribe sin saberlo:** un formulario de esos datos solo se guarda si siguen como estaban al abrirlo. Si alguien los guardó mientras tanto, no se escribe nada, el formulario lo dice y ofrece cargar los datos actuales. Vale para la deportista y para el admin, en `save_athlete_contact()`.
- Un admin no tiene "Mis documentos": la academia solo pide documentos a deportistas y entrenadores (ADR-0033).
- La tabla la hace cumplir la base de datos, no solo las pantallas: también se rechaza una petición hecha por fuera de la app.
- **Auditoría:** guarda quién, cuándo y qué campos cambiaron. Nunca guarda los valores de contacto, acudientes o salud. De un nombre propio guarda el anterior y el nuevo.
- **Fecha de nacimiento:** cuando no coincide con la marca de menor, ella lee "La academia revisará este cambio" y el admin lo ve en "Inicio". La marca no cambia sola.
