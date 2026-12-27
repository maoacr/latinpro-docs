---
title: 'ADR-0020: Proyectos de Supabase separados para producción y desarrollo'
description: Dos proyectos de Supabase, uno para producción y otro para desarrollo.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L21

## Decisión

Hay dos proyectos de Supabase separados:

| Proyecto de Supabase | Lo usa |
| --- | --- |
| Producción | Entorno Production de Vercel |
| Desarrollo | Desarrollo local y deploys de Preview de Vercel |

## Consecuencias

- Cada entorno de Vercel tiene su propia URL y claves de Supabase como variables de entorno.
- Las migraciones se aplican primero en desarrollo y pasan a producción solo después de funcionar ahí.
- La configuración de Auth, los buckets y las políticas se definen en migraciones/configuración versionadas para que ambos proyectos sean idénticos.
- Los datos de producción (datos personales de menores) nunca se copian a desarrollo; desarrollo usa datos de prueba sintéticos.
