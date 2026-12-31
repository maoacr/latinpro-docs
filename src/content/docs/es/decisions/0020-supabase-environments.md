---
title: 'ADR-0020: Proyectos de Supabase separados para producción y desarrollo'
description: Dos proyectos de Supabase, uno para producción y otro para desarrollo.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L21, L62, L85

## Decisión

Hay dos proyectos de Supabase separados:

| Proyecto de Supabase | Lo usa |
| --- | --- |
| Producción (`latin-prod`) | Entorno Production de Vercel |
| Desarrollo (`latin-dev`) | Desarrollo local y deploys de Preview de Vercel |

## Consecuencias

- Cada entorno de Vercel tiene su propia URL y claves de Supabase como variables de entorno.
- Las migraciones se aplican primero en desarrollo y pasan a producción solo después de funcionar ahí. Una que ya está en producción nunca se edita (log L62).
- Se aplican con el workflow manual "Database migrations" del repositorio `pwa`, así nadie escribe la URL de una base (log L85). Cada base tiene su entorno de GitHub con su propio secreto, y `latin-prod` solo recibe lo que ya está en `main`.
- La configuración de Auth, los buckets y las políticas se definen en migraciones/configuración versionadas para que ambos proyectos sean idénticos.
- Los datos de producción (datos personales de menores) nunca se copian a desarrollo; desarrollo usa datos de prueba sintéticos (`pnpm seed:dev-demo`, que rechaza cualquier otro proyecto).
