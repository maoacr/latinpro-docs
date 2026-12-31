---
title: 'ADR-0032: Conexiones a Supabase por IPv4'
description: Todas las conexiones a Supabase deben funcionar por IPv4; las conexiones a Postgres usan el pooler Supavisor.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-27
- **Engram**: latinpro/stack
- **Log**: L35

## Contexto

La comunicación con Supabase debe ser por IPv4, no IPv6. El host directo de la base (`db.<ref>.supabase.co`) resuelve solo a IPv6.

## Decisión

- La app habla con Supabase por sus APIs HTTPS (`supabase-js`, Auth, Storage), que funcionan por IPv4.
- Toda conexión a Postgres (migraciones con la CLI, CI, scripts, código de servidor) usa el **pooler Supavisor**
  (`aws-0-<region>.pooler.supabase.com`): **modo sesión, puerto 5432** para migraciones y la CLI; **modo transacción, puerto 6543** para código serverless.
- Nunca se usa el host directo `db.<ref>.supabase.co`. No hace falta el add-on pago de IPv4.

## Consecuencias

- Las variables `SUPABASE_DB_URL` (pooler en modo sesión) y `SUPABASE_DB_POOLER_URL` (modo transacción) documentan las URLs del pooler.
- Las migraciones se suben con `pnpm exec supabase db push --remote="$SUPABASE_DB_URL"`, normalmente desde el workflow "Database migrations" (ADR-0020).
- El modo transacción no soporta prepared statements; los clientes que lo usen deben desactivarlos.
