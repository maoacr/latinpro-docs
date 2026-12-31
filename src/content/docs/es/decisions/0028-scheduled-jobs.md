---
title: 'ADR-0028: Tareas programadas con pg_cron de Supabase'
description: pg_cron de Supabase ejecuta tareas cada hora que llaman route handlers protegidos de Next.js mediante pg_net.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L51, L56, L77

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
- `create-monthly-charges`, horario `5 5 1 * *` UTC (00:05 del día 1 en Bogotá), genera los cobros del mes (ADR-0037, L51).
- Los avisos usan una tarea de cada minuto, `run-notices`, en vez de una cada hora, porque un recordatorio de clase tiene una hora exacta (ADR-0039). El registro de sus ejecuciones se guarda 7 días, y `trim-run-notices-log` borra cada día lo más viejo.
- Solo los avisos llaman a la app (`/api/avisos`, con el secreto compartido). Las demás tareas corren dentro de la base.
- La tarea que borra los comprobantes vencidos (ADR-0014) todavía no está construida.
