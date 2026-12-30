---
title: 'ADR-0025: Estrategia de pruebas y CI'
description: Vitest para pruebas unitarias y de integración, Playwright para pruebas end-to-end, GitHub Actions para CI.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/stack
- **Log**: L28

## Decisión

- **Vitest** para pruebas unitarias y de integración (por ejemplo, el generador de usuarios y sus colisiones, ADR-0006; los precios, ADR-0009 y ADR-0013; las transiciones de estado de los pagos, ADR-0012).
- **Playwright** para pruebas end-to-end de los flujos clave: login, onboarding del primer login, selección de plan, carga y confirmación de comprobantes, y asistencia.
- **GitHub Actions** ejecuta lint, verificación de tipos, pruebas unitarias y pruebas end-to-end en cada pull request.
- Para hacer merge, la CI debe estar en verde.

## Consecuencias

- Las pruebas end-to-end se ejecutan contra el proyecto de Supabase de desarrollo o un Supabase local, nunca contra producción (ADR-0020).
- La CI levanta su propio Supabase local en cada pull request: aplica las migraciones, corre las pruebas de base de datos (pgTAP) y después las pruebas end-to-end. No usa secretos ni se conecta a ningún proyecto remoto.
- Una prueba end-to-end omitida hace fallar la CI, así que un chequeo en verde significa que corrieron todas.
- Los cambios de comportamiento se escriben primero con su prueba.
