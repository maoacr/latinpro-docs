---
title: 'ADR-0019: Sitio de docs desplegado en Vercel'
description: El sitio de docs en Starlight también se despliega en Vercel.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L20

## Decisión

El sitio Starlight de `docs` se despliega en **Vercel**, igual que la aplicación (ADR-0017).

## Consecuencias

- Cada pull request de docs tiene un deploy de preview.
- Cuando exista la URL de producción, se configura la opción `site` de Astro para que se genere el sitemap.
