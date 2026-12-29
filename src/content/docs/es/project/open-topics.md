---
title: Temas abiertos
description: Temas de arquitectura que faltan discutir y decidir.
sidebar:
  order: 2
---

Cada tema sale de esta lista cuando tiene un ADR aceptado.

## Decidido

- [x] **Identidad y cuentas**: ADR-0005, 0006, 0007, 0015.
- [x] **Dominio (fase 1)**: ADR-0008, 0009, 0010, 0013, 0022, 0023.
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
- [ ] Dar de baja a un entrenador que todavía tiene grupos: impedirlo hasta reasignarlos, o dejar que el admin los reasigne en el mismo paso (L63).
- [ ] Si un choque de horario debe impedir guardar el grupo; hoy solo advierte (ADR-0010, L63).
- [ ] Ficha del entrenador para el admin: todavía no tiene diseño (ADR-0030, L63).
- [ ] Primer ingreso a la app después del mes en que se inscribió: las clases de ese primer mes no se cobran solas; hoy el admin las cobra a mano, y solo para el mes en curso (ADR-0037, L64).
- [ ] Fecha límite del cobro del primer mes: los ADR no la definen; hoy aparece como Vencido solo cuando termina su mes (ADR-0037, L64).
- [ ] Festivos: el horario no los conoce, así que el cobro del primer mes cuenta esas clases y el admin lo ajusta (ADR-0010, ADR-0037, L64).
- [ ] Clases personalizadas en un primer mes proporcional: hoy empiezan con el plan completo, el mes siguiente (ADR-0037, L64).

## Fase 2

- [ ] Torneos, eventos, inscripciones, categorías por edad, reglas de porras (ADR-0023).
