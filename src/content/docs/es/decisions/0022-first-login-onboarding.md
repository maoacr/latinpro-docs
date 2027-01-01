---
title: 'ADR-0022: Onboarding del primer login — autorización y después datos personales'
description: En el primer login la deportista acepta los términos y luego debe completar su formulario de datos personales, incluida la fecha de nacimiento.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/consent
- **Log**: L25, L26, L66, L69, L71, L72, L77, L89, L92, L96, L101, L104

## Decisión

El primer login de una deportista sigue este orden obligatorio:

1. Términos y autorización de datos (ADR-0021).
2. **Formulario de datos personales.** La deportista debe completarlo antes de usar la app. Incluye la **fecha de nacimiento**,
   a partir de la cual el sistema deduce su edad.
3. Selección de plan (ADR-0013).
4. Avisos en su celular. Este paso se puede saltar (ADR-0039, log L77).

## Campos (log L26)

| Grupo | Campo | Obligatorio |
| --- | --- | --- |
| Identidad | Fecha de nacimiento | Sí |
| Identidad | Foto de perfil | No. La agrega en "Mi cuenta" (ADR-0035, log L66); el formulario todavía no la pide |
| Contacto | Celular de la deportista | No (las más chicas pueden no tener) |
| Contacto | Dirección por partes (L71), barrio, ciudad | Sí |
| Acudiente | Celular del acudiente | Sí para menores |
| Acudiente | Segundo acudiente (nombre en cuatro campos, parentesco, celular) | No |
| Salud | Contacto de emergencia (nombre en cuatro campos y celular) | Sí |
| Salud (sensible) | EPS, tipo de sangre (RH), alergias, medicamentos | No — dato sensible |
| Salud (sensible) | Lesiones, cada una con su nombre y su fecha, y condiciones médicas (log L104) | No — dato sensible |

## Nombres y dirección (log L71, L72)

- El nombre de una persona siempre va en cuatro campos: primer nombre, segundo nombre, primer apellido y segundo apellido. El primero de cada par es obligatorio.
- La dirección va por partes: tipo de vía, número y letra; número y letra del cruce, y placa; y la vivienda (casa, conjunto residencial o edificio). Una dirección sin nomenclatura se escribe completa. La app también la guarda en una línea.
- Lo que se guardó antes en un solo campo queda como estaba.

## Lo que la academia registró antes (log L92)

- Al dar de alta a una deportista, "Datos adicionales" recibe su fecha de nacimiento, su celular, su dirección, uno o dos acudientes y su contacto de emergencia. Todo es opcional; un grupo que se empieza debe quedar completo.
- **La salud nunca se registra ahí:** es un dato sensible y todavía nadie lo autorizó. La escribe ella, o su acudiente, después de aceptar los términos.
- En su primer ingreso el formulario abre en el primer paso con esos datos escritos, para que los revise y los corrija. El formulario queda completo solo cuando ella lo termina.
- Los acudientes son los mismos en todas partes: los términos, este formulario, "Mi cuenta" y la ficha que lee el admin usan un solo registro. Aquí, quien aceptó es de solo lectura y solo se pide su celular, si falta (log L101).
- El admin los registra con la cuenta, y puede corregir el contacto, el celular del acudiente y el contacto de emergencia hasta que ella acepta los términos (log L96). Mientras ella llena el formulario, el admin solo lee; cuando lo termina, el admin los puede corregir de nuevo (ADR-0036).

## Volver atrás y enviar un paso otra vez (log L101)

- Cada paso terminado sale del historial del navegador, así que el botón de atrás no lo muestra más. Si de todos modos se envía una copia vieja, desde otra pestaña o después de perder la conexión, no escribe nada y abre el paso en el que ella va.
- Un paso se guarda solo si sus datos siguen como se mostraron, igual que en "Mi cuenta". Si no, lo dice y ofrece los datos actuales.
- Si la sesión terminó, ella ingresa de nuevo y sigue donde iba. Lo que había guardado queda.

## Lesiones y condiciones médicas (log L104)

- Son dos preguntas, cada una con un interruptor: si tiene o tuvo una lesión, y si tiene una condición médica. Reemplazan un solo texto abierto, "Condiciones o lesiones".
- **Cada interruptor empieza apagado, y el paso sigue sin tocarlo.** Uno apagado no se guarda como un "no", porque puede que nadie lo haya tocado: quien lo lee ve "Ninguna reportada".
- **Solo un interruptor encendido pide los detalles.** Cada lesión tiene nombre, mes y año; el día es opcional, y puede decir que no recuerda el mes. Puede ser una o varias, hasta 20. Ninguna fecha es futura ni anterior a su nacimiento.
- **Lo que escribió antes nunca se clasifica por ella.** Se queda, y su entrenador y el admin lo siguen leyendo, hasta que ella diga en el formulario si es una lesión o una condición médica, o lo quite.
- Apagar un interruptor sobre algo ya escrito avisa, antes de guardar, que se va a borrar.

## Consecuencias

- Ella cambia estos campos después en "Mi cuenta" (ADR-0035, log L89), con las mismas reglas sobre lo obligatorio.
- La edad siempre se calcula a partir de la fecha de nacimiento, nunca se guarda como número.
- Si la fecha de nacimiento indica que es adulta y la cuenta se registró como menor (o al revés), se avisa al admin para que lo revise.
- Los campos de salud son datos sensibles según la Ley 1581 (art. 5-6): responderlos es opcional, la autorización (ADR-0021) debe decirlo
  explícitamente, y el acceso queda restringido al admin y a los entrenadores de sus grupos (ADR-0036, log L69).
- La foto de perfil de una menor es dato personal: se guarda en privado (ADR-0014) y nunca se muestra en páginas públicas.
