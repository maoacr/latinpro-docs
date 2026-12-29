---
title: 'ADR-0010: Horarios de grupos y recordatorios de clases'
description: El admin configura los horarios de entrenamiento; la app recuerda las clases programadas.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L10, L11, L63

## Decisión

- Desde el panel de administración, el admin configura qué grupo (disciplina, modalidad, nivel) entrena qué días de la semana y a qué horas.
- La app envía recordatorios de las clases programadas, tanto grupales como personalizadas.

- El admin agenda las clases personalizadas (entrenador, fecha y hora).
- Los recordatorios llegan como **notificaciones push de la PWA** (Web Push).

**Grupos (log L63).** Un grupo tiene un nombre (de 1 a 60 caracteres, no único), un entrenador activo y uno o más
horarios semanales con día (de lunes a domingo), hora de inicio y hora de fin. El grupo y sus horarios se guardan juntos o no se guarda nada.
Los horarios de un mismo grupo no se pueden cruzar. Un entrenador con dos clases a la misma hora genera una advertencia de choque que no
impide guardar; no hay salas (ADR-0036).

## Consecuencias

- En iPhone, Web Push solo funciona si la PWA está instalada en la pantalla de inicio (iOS 16.4+).
  El onboarding tiene que guiar a la deportista para instalar la app y dar permiso de notificaciones.
- Quien niegue el permiso o no instale la app no recibe recordatorios; la app muestra las próximas clases adentro como respaldo.
- Los tutores no tienen cuenta (ADR-0006), así que no reciben recordatorios.
