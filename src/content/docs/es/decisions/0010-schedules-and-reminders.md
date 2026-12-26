---
title: 'ADR-0010: Horarios de grupos y recordatorios de clases'
description: El admin configura los horarios de entrenamiento; la app recuerda las clases programadas.
---

- **Estado**: Aceptado (canal de notificación pendiente)
- **Fecha**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L10

## Decisión

- Desde el panel de administración, el admin configura qué grupo (disciplina, modalidad, nivel) entrena qué días de la semana y a qué horas.
- La app envía recordatorios de las clases programadas, tanto grupales como personalizadas.

## Abierto

- Canal de notificación (web push, WhatsApp, email): se decide con integraciones.
- Quién agenda las clases personalizadas y cómo.
