---
title: 'ADR-0029: SEO de la landing'
description: Landing renderizada estáticamente con metadatos, Open Graph, sitemap, robots.txt y JSON-LD; área privada con noindex.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: — (decisión técnica)

## Decisión

- La landing se renderiza estáticamente y usa la Metadata API de Next.js (título, descripción, canonical).
- Open Graph e imágenes para redes sociales.
- `sitemap.xml` y `robots.txt`.
- Datos estructurados JSON-LD de la academia (`SportsActivityLocation` / `LocalBusiness`).
- Contenido en español (`es-CO`).
- El área privada tiene `noindex` y está bloqueada en `robots.txt`.

## Consecuencias

- Se monitorean las Core Web Vitals (Vercel Speed Insights).

## Todavía sin construir

- La imagen para redes sociales y Speed Insights. Lo demás está en producción.
