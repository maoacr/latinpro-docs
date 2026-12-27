---
title: 'ADR-0018: Next.js App Router para la PWA'
description: El repositorio pwa es una aplicación Next.js con App Router.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L20

## Decisión

El repositorio `pwa` es una aplicación **Next.js** con **App Router**.

## Consecuencias

- La landing pública (ADR-0005) se renderiza de forma estática o en el servidor, pensando en SEO.
- El área privada de gestión vive en el mismo proyecto detrás de autenticación.
- La lógica solo de servidor (bloqueo de login, creación de cuentas por el admin) usa Route Handlers o Server Actions que corren como Vercel Functions (ADR-0017).
- Las capacidades PWA (manifest, service worker, Web Push para ADR-0010) se agregan sobre Next.js.
