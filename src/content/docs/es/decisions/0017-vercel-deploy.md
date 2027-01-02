---
title: 'ADR-0017: Deploy en Vercel'
description: La aplicación se despliega en Vercel.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L19, L110

## Decisión

La aplicación `pwa` se despliega en **Vercel**.

## Consecuencias

- El código de servidor (endpoint de login con bloqueo, creación de cuentas por el admin con el service role) corre como Vercel Functions.
- Las Vercel Functions y el proyecto de Supabase se ubican en regiones cercanas para reducir la latencia de usuarios en Colombia.
- Las functions corren en Oregón (`pdx1`), junto a la base de datos de producción (`us-west-2`), desde el 2027-01-02 (L110). La región está en `vercel.json` de `pwa`; para volver, es `iad1`, Virginia, donde corrían antes. Los previews también corren allá, lejos de la base de datos de desarrollo (`us-east-1`), así que son algo más lentos.
- Los secretos (service role key de Supabase) son variables de entorno de Vercel, nunca expuestas al cliente.
- Cada pull request tiene un deploy de preview en Vercel.
