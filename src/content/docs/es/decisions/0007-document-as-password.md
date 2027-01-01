---
title: 'ADR-0007: Documento de identidad como contraseña permanente'
description: La contraseña es el número de documento; riesgo aceptado por el dueño, con mitigaciones obligatorias.
---

- **Estado**: Aceptado (riesgo aceptado por el dueño)
- **Fecha**: 2026-12-26
- **Engram**: latinpro/auth-provisioning
- **Log**: L5, L6, L48, L85, L86, L97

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

Solo lo hace el admin, desde la página de la deportista, del entrenador o de otro admin (log L97), y confirma después de leer qué cambia:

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

## Desbloquear una cuenta (log L97)

Un admin abre la cuenta de una deportista, un entrenador u otro admin sin cambiar nada más.

| | La cuenta está bloqueada | La red está bloqueada |
| --- | --- | --- |
| Por qué | 5 fallos con un mismo usuario | 30 fallos desde una misma IP |
| Qué ve el admin | Hasta cuándo, cuántos fallos y "Desbloquear" | Hasta cuándo, y que se puede ingresar desde otra red, como los datos del celular |
| Si la puede abrir | Sí, y lo confirma | No: protege todas las cuentas, y se abre sola |

- **Dónde:** en la página de cada persona, en "Configuración › Cuentas bloqueadas" y en una nota de "Inicio" cuando hay algo bloqueado. Una cuenta activa sin bloqueo dice "Sin bloqueos".
- **La hora que se ve es la que obedece el login.** Los dos usan la misma cuenta: intentar durante el bloqueo también cuenta, así que la hora se puede correr.
- Desbloquear marca los fallos de ese usuario y los conserva, así que la auditoría queda completa. Dejan de contar para la cuenta y **siguen contando para la red**. Desde L97 pasa lo mismo al corregir un documento: antes también bajaba la cuenta de la red.
- La dirección de la red nunca se muestra, ni siquiera al admin.
- No muestra la contraseña ni la cambia.
- La auditoría guarda quién desbloqueó a quién y cuántos fallos había.

## Contraseñas propias (log L85)

El equipo propuso que cada persona cree su propia contraseña la primera vez que ingresa, y que el admin le dé una temporal a quien la
olvide. El dueño respondió "Todavía no". Por ahora nada cambia, y se revisa antes de abrir la app al público (ver [Temas abiertos](/es/project/open-topics/)).

## Consecuencias

- La toma de una cuenta por alguien que conoce el documento es un riesgo aceptado y documentado.
- Una cuenta bloqueada por intentos fallidos se vuelve a abrir sola a los 15 minutos. Corregir el número también la abre (log L86). Un admin también la puede desbloquear sin cambiar nada (log L97). Si la persona bloqueada es el único admin, espera esos 15 minutos.
- Revisar este ADR antes de agregar funciones sensibles de autogestión (pagos hechos por la deportista, datos personales editables).
