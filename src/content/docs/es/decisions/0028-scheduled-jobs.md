---
title: 'ADR-0028: Tareas programadas con pg_cron de Supabase'
description: pg_cron de Supabase ejecuta tareas cada hora que llaman route handlers protegidos de Next.js mediante pg_net.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L51, L56, L77, L87, L100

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
- `document-cleanup`, en el minuto 23 de cada hora, borra los archivos que ningún documento ni permiso usa (ADR-0014, L87). No hace nada en un ambiente donde nunca se guardó el secreto compartido (abajo).
- `receipt-retention`, en el minuto 43 de cada hora, borra los comprobantes que vencieron (ADR-0014, L100), hasta 200 cada vez.
- Solo los avisos (`/api/avisos`), la limpieza (`/api/documentos/limpieza`) y los comprobantes (`/api/pagos/limpieza`) llaman a la app, con el mismo secreto compartido. Las otras tareas corren dentro de la base de datos.
- **La app guarda sola su dirección y el secreto**, cuando alguien activa los avisos del celular y, desde L100, cuando una deportista envía un comprobante. Así no hay comprobante por borrar sin una tarea conectada, aunque nadie use los avisos del celular. Solo necesita `CRON_SECRET` en el ambiente; las vistas previas no lo tienen, y allí no se borra nada.
