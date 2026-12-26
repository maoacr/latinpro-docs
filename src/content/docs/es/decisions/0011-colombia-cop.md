---
title: 'ADR-0011: País y moneda — Colombia, COP'
description: La academia opera en Colombia y cobra en pesos colombianos.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L11

## Decisión

La academia opera en Colombia. Todos los precios y cobros son en pesos colombianos (COP), guardados como enteros (en la práctica el COP no usa centavos).

## Consecuencias

- El tratamiento de datos personales debe cumplir la Ley 1581 de 2012 (habeas data), incluidos los datos de menores y la autorización de sus tutores.
- Si hace falta facturación electrónica DIAN se decide con el tema de pagos.
- Las pasarelas de pago se limitan a las que operan en Colombia (se decide con pagos).
- Fechas, horas y recordatorios usan la zona horaria `America/Bogota`.
