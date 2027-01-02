---
title: Modelo de datos
description: Las tablas de LatinPro, qué guarda cada una y quién la puede leer.
sidebar:
  order: 1
---

Las 34 tablas de la base de datos, por área. La fuente son las migraciones de `pwa` (`supabase/migrations/`); esta página es el resumen.

"Los admins" son los que tienen la cuenta activa, y "los entrenadores de sus grupos", los que están a cargo de un grupo donde la deportista está ese día (log L69).

## Personas y cuentas

| Tabla | Qué guarda | Quién la lee | ADR |
| --- | --- | --- | --- |
| `profiles` | Nombre en cuatro campos, rol, documento, usuario, estado con su motivo y marca de adulta | Ella, los admins y los entrenadores de sus grupos | 0006, 0036 |
| `personal_data`, `health_data` | Fecha de nacimiento, contacto, dirección por partes, contacto de emergencia, foto; la salud aparte | Ella, los admins y los entrenadores de sus grupos | 0022, 0036 |
| `guardians` | Los acudientes de una deportista | Ella y los admins | 0022 |
| `guardian_changes` | Otro acudiente principal que pidió un admin, hasta que acepte o se cancele; después, solo cuándo y cómo terminó (log L102) | Ella y los admins | 0021 |
| `legal_documents`, `consents` | Versiones de los términos y la política, y cada aceptación como evidencia | La versión publicada, quien haya ingresado; las aceptaciones, ella y los admins | 0021 |
| `image_authorizations` | Cada respuesta sobre publicar las fotos y videos de una deportista; cuenta la última; un sí guarda quién firmó, cómo, y su código | Ella y los admins | 0040 |
| `image_question_postponed` | Las deportistas que dejaron esa pregunta para después, y para cuál texto | Solo el servidor | 0040 |
| `requested_documents` | Lo que la academia pide a las deportistas y a los entrenadores, y si todavía lo pide | Quien haya ingresado | 0033 |
| `documents` | Archivo, tamaño y fecha de lo que entregó una persona para cada documento solicitado, y quién lo subió | Ella y los admins; los de una deportista, también los entrenadores de sus grupos. Retirar a una deportista los borra | 0033 |
| `login_attempts` | Intentos de ingreso, para el bloqueo; los fallos de antes de corregir un documento o desbloquear una cuenta quedan marcados y dejan de contar para esa cuenta, no para su red | Solo el servidor; los admins, con funciones que dicen quién está bloqueado y hasta cuándo | 0007 |

## Entrenamiento

| Tabla | Qué guarda | Quién la lee | ADR |
| --- | --- | --- | --- |
| `disciplines` | Gimnasia artística y Porras; la segunda no tiene niveles | Quien haya ingresado | 0008 |
| `enrollments`, `enrollment_level_history` | Disciplina, modalidad y nivel de una deportista, y cada cambio con la fecha desde la que aplica | Ella, los admins y los entrenadores de sus grupos | 0009, 0036 |
| `groups`, `schedules` | Un grupo con sus niveles y su entrenador, y sus clases de la semana | Los admins, su entrenador y las deportistas de alguno de sus niveles | 0010 |
| `athlete_group_memberships` | En qué grupo está cada deportista, desde cuándo y hasta cuándo | Ella, los admins y el entrenador del grupo | 0037 |

## Planes y pagos

| Tabla | Qué guarda | Quién la lee | ADR |
| --- | --- | --- | --- |
| `packages`, `personalized_tiers` | Lo que vende la academia: paquetes del mes y paquetes de personalizadas | Los admins; una deportista, los activos de su nivel | 0009 |
| `plan_selections` | Lo que eligió cada deportista y desde qué mes | Ella y los admins | 0013 |
| `monthly_charges`, `charge_adjustments` | El cobro de un mes con su precio congelado, y las correcciones de un primer mes | Ella y los admins; las correcciones, solo los admins | 0037 |
| `payments`, `payment_events` | El pago de un cobro, su comprobante y todo lo que le pasó | Ella y los admins | 0012 |
| `personalized_credit_entries` | Libro de las personalizadas: compradas, agendadas, liberadas, devueltas, perdidas | Ella y los admins | 0037 |
| `breb_keys` | Las llaves para pagar | Las activas, quien haya ingresado; todas, los admins | 0034 |

## Horarios y clases

| Tabla | Qué guarda | Quién la lee | ADR |
| --- | --- | --- | --- |
| `weekly_hours` | La semana habitual de la academia (sin entrenador) y las horas propias de un entrenador | Las de la academia, quien haya ingresado; las de un entrenador, él y los admins | 0038 |
| `hours_exceptions` | Cierres y horas extra por fecha, de la academia o de un entrenador | Igual que la semana habitual | 0038 |
| `coaches_without_personalized` | Entrenadores que no toman personalizadas | Él y los admins | 0038 |
| `cancelled_group_classes` | Una clase de grupo que no se da, por qué y cuándo se repone | Los admins y su entrenador; las deportistas, con una función que trae solo las suyas | 0038 |
| `personalized_classes` | Cada clase agendada, su estado y su asistencia; su entrenador está vacío hasta que un admin lo asigna | Su deportista, su entrenador y los admins | 0038 |
| `attendance` | Quién fue a cada clase de grupo, quién la marcó y en qué mes cuenta | Los admins y el entrenador del grupo; la deportista, solo sus totales | 0013 |

## Avisos y control

| Tabla | Qué guarda | Quién la lee | ADR |
| --- | --- | --- | --- |
| `notices` | Una fila por persona y suceso, con si la leyó y hasta dónde llegó el push | Solo los propios; un admin ve los recordatorios enviados con una función | 0039 |
| `push_subscriptions` | Los celulares que reciben avisos | Solo el servidor | 0039 |
| `settings` | Valores de negocio | Los públicos, quien haya ingresado; todos, los admins | 0036 |
| `payment_due_days` | Último día para pagar desde cada mes; antes de la primera fila, la configuración | Quien tenga sesión | 0036 |
| `audit_log` | Quién cambió qué y cuándo; solo crece | Los admins; la pantalla la lee con `audit_entries()`, que junta las filas de un mismo paso (log L99) | 0036 |

## Cómo se escriben

- **Con una función**, que revisa el rol y la regla, y guarda todo o nada: planes, cobros, pagos, créditos, grupos con su horario, horas, cierres, personalizadas, asistencia, documentos, la baja de un entrenador o un admin, desbloquear una cuenta, lo que la academia registra de una deportista con su cuenta (`register_athlete_data()`, log L92), su contacto, acudientes y contacto de emergencia cuando los cambia ella o un admin (`save_athlete_contact()`, log L96), la aceptación de los términos con su acudiente (`accept_terms()`, log L101), y otro acudiente principal: pedirlo, cancelarlo, dejarlo para después y aceptarlo (`accept_guardian_change()`, log L102).
- **Por su dueña o un admin**, con RLS: paquetes, inscripciones, llaves Bre-B y configuraciones. El formulario del primer ingreso, la salud y las aceptaciones, solo ella; las pantallas del admin los leen.
- **Con una guarda además de RLS:** unos triggers dejan a cada persona solo en los campos que puede editar según su rol: nombres, datos personales y acudiente principal (ADR-0035, log L89).
- **Por la misma base:** los avisos y casi toda la auditoría los escriben triggers, en la misma transacción del cambio.
- Los precios y los nombres se copian donde importa el historial: un cobro conserva su precio, y la asistencia, el nombre de un grupo borrado.

## Reglas que hacen cumplir las tablas

- Una cuenta por tipo y número de documento, y una por usuario (ADR-0006). RC solo para deportistas (log L83). El documento cambia solo junto con su contraseña (log L86).
- Siempre hay al menos un admin activo. Un candado hace que dos admins que se dan de baja el uno al otro esperen su turno (log L97).
- Un paquete activo por disciplina, modalidad, nivel y cantidad de clases.
- Una personalizada nunca se cruza con otra del mismo entrenador ni de la misma deportista, aunque dos personas agenden en el mismo segundo (ADR-0038).
- Nunca hay más personalizadas a la misma hora que el máximo de la academia, salvo las que un admin agrega a propósito (`book_personalized_hour()`, bajo el candado de la agenda; ADR-0038).
- Una marca por deportista y clase (ADR-0013), y un aviso por persona y suceso (ADR-0039).
- Un archivo por persona y documento solicitado, y ningún nombre repetido en una lista (ADR-0033).
- Al menos una llave Bre-B activa (ADR-0034).
- Un solo cambio pendiente de acudiente principal por deportista. Mientras espera, un trigger deja a los acudientes como están, menos sus celulares (ADR-0021, log L102).
- Las aceptaciones, las respuestas sobre fotos y videos, los sucesos de un pago, el libro de créditos, las correcciones de un cobro y la auditoría solo crecen.

## Todavía fuera de la base

- Todo lo de la fase 2.
