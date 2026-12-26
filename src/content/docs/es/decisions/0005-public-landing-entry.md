---
title: 'ADR-0005: Landing pública como punto de entrada'
description: La raíz del sitio es la landing pública de la academia, con un link de login para usuarios registrados.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/auth-provisioning
- **Log**: L5, L7

## Contexto

La academia necesita una cara pública y un sistema de gestión privado.

## Decisión

- El index (punto de entrada) es la landing pública de la academia.
- El navbar, y al menos otro lugar visible, enlazan al login para usuarios registrados.
- El diseño de la landing se hace con **Claude Design** y después se implementa en `pwa`.

## Consecuencias

- La landing es pública e indexable; el sistema de gestión queda detrás de autenticación.
- El SEO y la estrategia de renderizado de las páginas públicas se deciden en un ADR posterior.
