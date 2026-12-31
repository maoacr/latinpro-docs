---
title: 'ADR-0011: País y moneda — Colombia, COP'
description: La academia opera en Colombia y cobra en pesos colombianos.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L11, L12

## Decisión

La academia opera en Colombia. Todos los precios y cobros son en pesos colombianos (COP), guardados como enteros (en la práctica el COP no usa centavos).

## Consecuencias

- El tratamiento de datos personales debe cumplir la Ley 1581 de 2012 (habeas data), incluidos los datos de menores y la autorización de sus tutores.
- No hay facturación electrónica DIAN ni pasarela de pago: las deportistas pagan por transferencia (ADR-0012, ADR-0034).
- Fechas, horas y recordatorios usan la zona horaria `America/Bogota`.
