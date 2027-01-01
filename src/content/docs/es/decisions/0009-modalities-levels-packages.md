---
title: 'ADR-0009: Modalidades, niveles y paquetes de clases'
description: Modalidades competitiva y recreativa, Prenivel y niveles 1-5, paquetes mensuales y clases personalizadas.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L9, L10, L52, L57, L65, L84, L93, L98

## Decisión

**Modalidades.**

| Modalidad | Niveles | Reglas |
| --- | --- | --- |
| Competitivo | Prenivel y 1 a 5 | Promociones de nivel cada año; el admin puede cambiar el nivel de una deportista en cualquier momento. |
| Recreativo | Ninguno | — |

Una deportista puede tener **ambas** modalidades a la vez.

**Prenivel (L65, dueño)** va antes del nivel 1. **Nivel 1** se divide en **novato** y **avanzado**, que entrenan en horarios distintos:
son dos grupos del nivel 1 (ADR-0010) y comparten sus paquetes. Pasar de novato a avanzado es cambiar de grupo.

**El nivel es de la deportista, no de su grupo (L84).** Ella tiene un nivel por modalidad, y los paquetes son de un solo nivel. Un grupo puede
tener varios (ADR-0010), pero cada deportista sigue viendo y comprando solo los paquetes del suyo.

**Paquetes mensuales estándar.** Un paquete da X clases por mes. Hay paquetes estándar para Recreativo y
para cada nivel de Competitivo (Prenivel y 1-5). El admin los crea, consulta, edita y borra (CRUD).
Las clases sin usar **se pierden al cerrar el mes** (no se acumulan). La única excepción es una personalizada que cancela la academia (ADR-0037, log L52).
Hoy la app desactiva un paquete en vez de borrarlo: deja de ofrecerse, y quien ya lo tiene lo conserva.

**Clases personalizadas (Personalizados).** Clases exclusivas uno a uno entre entrenador y deportista,
con objetivos muy específicos, que se cobran aparte del paquete base mensual.

- Una deportista puede facturar la cantidad de personalizados que quiera por mes.
- Precio de la clase personalizada suelta: valor inicial 45.000, configurable por el admin.
- El admin puede hacer CRUD de paquetes de personalizados; los paquetes más grandes pueden tener mejor precio por clase. Una cantidad sin un paquete de ese mismo tamaño cuesta el precio unitario × la cantidad (ADR-0037, log L57).
- **"Paquetes" tiene los dos (log L93):** los paquetes mensuales y, debajo, el precio por clase y sus paquetes. El admin cambia el precio y crea, edita, activa y desactiva paquetes; ninguno se borra, igual que los mensuales.
- **Un paquete activo siempre cuesta menos que sus clases sueltas (L93).** Un precio que rompe esto se rechaza, en el paquete y en el precio por clase. Un paquete tiene de 2 a 99 clases, que es lo que puede elegir una deportista, y una clase cuesta hasta 1.000.000.
- **Desde cuándo cuenta un precio nuevo (L93):** en los cobros que se crean después de guardarlo. Los siguientes mensuales se crean el día 1 (ADR-0037). A las deportistas que van a pagar otro total se les avisa (ADR-0039, L98).

**Precios.** El precio se congela en el cobro al momento de la compra. Editar un paquete o un precio nunca cambia cobros pasados.

La moneda es COP (ADR-0011, log L11).
