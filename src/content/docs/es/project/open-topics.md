---
title: Temas abiertos
description: Temas de arquitectura que faltan discutir y decidir.
sidebar:
  order: 2
---

Cada tema sale de esta lista cuando tiene un ADR aceptado.

## Decidido

- [x] **Identidad y cuentas**: ADR-0005, 0006, 0007, 0015.
- [x] **Dominio (fase 1)**: ADR-0008, 0009, 0010, 0013, 0022, 0023, 0038, 0039.
- [x] **Pagos**: ADR-0012, 0013.
- [x] **Archivos**: ADR-0014.
- [x] **Backend, framework, deploys, entornos**: ADR-0016, 0017, 0018, 0019, 0020.
- [x] **Privacidad y autorización**: ADR-0011, 0021, 0022.
- [x] **Librería de UI y sistema de diseño**: ADR-0024.
- [x] **Calidad**: ADR-0025.
- [x] **Accesibilidad**: ADR-0026.
- [x] **Offline**: ADR-0027.
- [x] **Tareas programadas**: ADR-0028.
- [x] **SEO**: ADR-0029.

## Abierto (fase 1)

- [x] Remoto del repositorio `pwa`: `https://github.com/maoacr/latinpro-pwa.git`.
- [ ] Precio de una cantidad de personalizados que no coincide con ningún paquete (ADR-0013).
- [ ] Dar de baja a un entrenador que todavía tiene grupos: la app pregunta en el mismo paso quién sigue con cada uno; el dueño todavía no lo confirma (ADR-0036, L63, L80).
- [ ] Si Recreativo sigue como un solo grupo sin niveles, o también se divide en niveles 2 a 5 (ADR-0009, L65).
- [ ] Si nivel 1 novato y avanzado comparten paquetes y precios; hoy sí (ADR-0009, L65).
- [ ] Si porras sale en la fase 1 con sus propios paquetes; la app ya lo permite (ADR-0008, ADR-0023, L65).
- [ ] Ficha del entrenador para el admin: todavía no tiene diseño (ADR-0030, L63).
- [ ] Meses entre el ingreso y la elección del plan: la app no los cobra, ni el mes en curso si ella elige después de los días de pago; hoy el admin solo puede cobrar a mano el mes en curso (ADR-0037, L64).
- [ ] Los cierres y el cobro del primer mes: los días cerrados no se restan de sus clases, así que el admin lo ajusta (ADR-0037, ADR-0038, L64).
- [ ] Avisos: si el entrenador también recibe recordatorios de clase, si se avisa un cambio de horario, y cuánto tiempo se guardan (ADR-0039).
- [ ] Clases personalizadas en un primer mes proporcional: hoy empiezan con el plan completo, el mes siguiente (ADR-0037, L64).
- [ ] Corregir el documento de un entrenador o una deportista después de crear la cuenta: también es la contraseña, así que hoy nadie puede cambiarlo en la app (ADR-0006, ADR-0007, L66).
- [ ] Si el admin puede agregar o quitar la foto de una deportista; hoy solo lo hace ella (ADR-0035, L66).
- [ ] Si las entrenadoras ven las fotos de sus deportistas; el diseño las dibuja en la lista de asistencia, y hoy no las ven (ADR-0036, L66).
- [ ] La foto de una deportista retirada: borrarla de inmediato, como sus documentos, o conservarla; hoy se conserva (ADR-0014, L66).
- [ ] Días que tiene un entrenador para marcar o corregir una clase; hoy son 7, y el admin no tiene límite (ADR-0013, L67).
- [ ] Si una clase que nadie marcó cuenta en "Asistencias del mes"; hoy no cuenta (ADR-0013, L67).
- [ ] Si las deportistas ven su asistencia clase por clase; hoy ven solo los totales de su mes en "Inicio" (ADR-0013, L67, L68).
- [ ] Si los entrenadores pueden leer el número de documento de las deportistas de sus grupos; hoy la base de datos lo permite, ninguna pantalla lo muestra y también es la contraseña (ADR-0007, ADR-0036, L69).

## Fase 2

- [ ] Torneos, eventos, inscripciones, categorías por edad, reglas de porras (ADR-0023).
