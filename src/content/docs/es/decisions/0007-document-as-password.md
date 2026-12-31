---
title: 'ADR-0007: Documento de identidad como contraseña permanente'
description: La contraseña es el número de documento; riesgo aceptado por el dueño, con mitigaciones obligatorias.
---

- **Estado**: Aceptado (riesgo aceptado por el dueño)
- **Fecha**: 2026-12-26
- **Engram**: latinpro/auth-provisioning
- **Log**: L5, L6, L48, L85, L86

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

## Corregir el documento (log L86)

Solo lo hace el admin, desde la página de la deportista o del entrenador, y confirma después de leer qué cambia:

| | Número nuevo | Solo el tipo (de RC a TI) |
| --- | --- | --- |
| Contraseña | El número nuevo | La misma |
| Sesiones abiertas | Se cierran | Siguen abiertas |
| Intentos fallidos | Dejan de contar, así que una cuenta bloqueada se abre | Siguen contando |
| Usuario | El mismo | El mismo |

- **Todo o nada.** El número está en `profiles` y su hash está en `auth.users`. Una sola función de la base de datos, `correct_document()`, escribe los dos en una transacción, así que ningún fallo deja un número en el perfil y otro como contraseña.
  La alternativa era la API de Auth: serían dos escrituras que pueden fallar por separado, con un arreglo para cada fallo.
- La función escribe el hash como lo hace Supabase Auth (bcrypt, costo 10). Es el único lugar de la app que escribe una contraseña sin la API de Auth; si Supabase cambia el hash, hay que seguirlo ahí.
- Nadie cambia el documento de otra forma: la base de datos también se lo niega a un admin que escriba directo en la tabla.
- Los intentos fallidos se marcan, no se borran, así que la auditoría de los ingresos queda completa.
- La auditoría guarda quién, cuándo, los tipos y si cambió el número. Ningún número, viejo o nuevo, queda en la auditoría ni en los registros del servidor.
- La app le pregunta a Supabase Auth en cada petición, así que una sesión abierta termina con el siguiente toque. Un token sacado de la app podría seguir leyendo sus propios datos por la API hasta que venza, una hora como máximo.

## Contraseñas propias (log L85)

El equipo propuso que cada persona cree su propia contraseña la primera vez que ingresa, y que el admin le dé una temporal a quien la
olvide. El dueño respondió "Todavía no". Por ahora nada cambia, y se revisa antes de abrir la app al público (ver [Temas abiertos](/es/project/open-topics/)).

## Consecuencias

- La toma de una cuenta por alguien que conoce el documento es un riesgo aceptado y documentado.
- Una cuenta bloqueada por intentos fallidos se vuelve a abrir sola a los 15 minutos. Corregir el número también la abre (log L86). La pantalla del admin para desbloquearla sin cambiar nada (ADR-0036) todavía no está construida.
- Revisar este ADR antes de agregar funciones sensibles de autogestión (pagos hechos por la deportista, datos personales editables).
