---
title: 'ADR-0011: Country and currency — Colombia, COP'
description: The academy operates in Colombia and charges in Colombian pesos.
---

- **Status**: Accepted
- **Date**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L11, L12

## Decision

The academy operates in Colombia. All prices and charges are in Colombian pesos (COP), stored as integers (COP has no cents in practice).

## Consequences

- Personal data processing must comply with Colombia's Law 1581 of 2012 (habeas data), including minors' data and guardian authorization.
- There is no DIAN electronic invoicing and no payment gateway: athletes pay by bank transfer (ADR-0012, ADR-0034).
- Dates, times, and reminders use the `America/Bogota` time zone.
