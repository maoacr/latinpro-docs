---
title: 'ADR-0015: Supabase Auth con login por usuario'
description: La autenticación usa Supabase Auth; los usuarios entran con usuario y documento mediante un email interno.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/auth-provisioning
- **Log**: L17, L97

## Contexto

Supabase ya se usa para el almacenamiento de archivos (ADR-0014). Supabase Auth identifica usuarios por email o teléfono,
mientras que en LatinPro se entra con un usuario generado (ADR-0006) y el documento como contraseña (ADR-0007).

## Decisión

- La autenticación usa **Supabase Auth**.
- Cada cuenta tiene un email interno, que nunca se muestra, derivado de su usuario y bajo un dominio reservado para eso.
  La pantalla de login pide solo usuario y contraseña; la app traduce el usuario al email interno.
- Las cuentas, también las de otros admins, las crea solo el admin, del lado del servidor con el service role (sin registro público; sign-up desactivado en Supabase).
- Los roles (admin, entrenador, deportista) viven en la base de datos de la aplicación y se aplican con Row Level Security de Postgres.

## Consecuencias

- Los límites de Supabase Auth no alcanzan para el bloqueo por usuario de ADR-0007; el login pasa por un endpoint del
  servidor que aplica el bloqueo antes de llamar a Supabase Auth.
- El dominio de los emails internos nunca debe recibir correo; los flujos por email (recuperar contraseña, magic links) quedan desactivados.
- La service role key vive solo en el servidor, nunca en el bundle de la PWA.
- **Implementación (L47):** el dominio de los emails internos es `usuarios.somoslatinpro.com` (sin buzón). Un trigger de protección deja que solo un admin activo cambie rol, usuario, documento, marca de menor o estado de **otra** cuenta; nadie puede cambiar eso en su propia fila. Desde L86 el documento cambia solo con `correct_document()`, que cambia con él la contraseña (ADR-0007). El primer admin se crea una vez por entorno con `pnpm admin:bootstrap`, que se niega a correr si ya existe un admin; los demás se crean en la app. Desde L97 el rol de un admin nunca cambia, y su estado cambia solo con `retire_admin()` y `reactivate_admin()` (ADR-0036). Los números de documento tienen de 6 a 15 dígitos.
