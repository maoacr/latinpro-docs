---
title: 'ADR-0016: Postgres de Supabase como base de datos principal'
description: Todos los datos de la aplicación viven en el Postgres administrado por Supabase.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L18

## Contexto

Supabase Auth (ADR-0015) y Supabase Storage (ADR-0014) ya están elegidos; los usuarios de Auth viven en el Postgres de Supabase.

## Decisión

La base de datos principal es el **Postgres administrado por Supabase**. Todos los datos de la aplicación (deportistas,
paquetes, pagos, horarios, asistencia, metadatos de archivos) viven ahí.

## Consecuencias

- La autorización se aplica en la base con Row Level Security en cada tabla expuesta a los clientes.
- Los cambios de esquema son migraciones versionadas en el repositorio `pwa` (Supabase CLI), nunca ediciones manuales en el dashboard.
- Las tareas programadas usan pg_cron de Supabase (ADR-0028).
- Las tablas y quién lee y escribe cada una están en [Modelo de datos](/es/architecture/data-model/).
