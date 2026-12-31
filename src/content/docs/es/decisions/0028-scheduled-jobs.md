---
title: 'ADR-0028: Tareas programadas con pg_cron de Supabase'
description: pg_cron de Supabase ejecuta tareas cada hora que llaman route handlers protegidos de Next.js mediante pg_net.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: — (decisión técnica)

## Contexto

- Los recordatorios de pago necesitan días y hora configurables por el admin (ADR-0012).
- La retención de archivos necesita borrado periódico (ADR-0014).
- El cron de Vercel Hobby se ejecuta como máximo una vez al día.

## Decisión

**pg_cron de Supabase** programa tareas cada hora y usa **pg_net** para llamar route handlers protegidos de Next.js (secreto compartido) que envían los recordatorios Web Push y borran los archivos vencidos.

## Consecuencias

- La lógica de las tareas vive en una sola base de código.
- Las tareas son idempotentes.
- Cada ejecución queda registrada.

## Implementación (L56)

- pg_cron se activa por migración (`20261228220000_level_history_followups.sql`). Primera tarea: `apply-scheduled-level-changes`, horario `1 5 * * *` UTC (00:01 America/Bogota), ejecutable solo por `service_role`. Verificado en latin-dev.
- Los avisos usan una tarea de cada minuto, `run-notices`, en vez de una cada hora, porque un recordatorio de clase tiene una hora exacta (ADR-0039). El registro de sus ejecuciones se guarda 7 días.
