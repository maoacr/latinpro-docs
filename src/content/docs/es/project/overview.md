---
title: Resumen
description: Qué es LatinPro, cómo se organizan los repositorios y las reglas de trabajo.
sidebar:
  order: 1
---

## Producto

Un sistema de gestión para una academia de gimnasia artística y porras: gestión de deportistas,
pagos, inscripción a torneos y otras funcionalidades por definir.

## Repositorios

`/latinpro` es un folder paraguas. Cada hijo es un repositorio Git independiente con su propio remoto.

| Repositorio | Propósito | Remoto |
| --- | --- | --- |
| `docs` | Este sitio (Astro Starlight): decisiones técnicas y arquitectura | `https://github.com/maoacr/latinpro-docs.git` |
| `pwa` | La aplicación | `https://github.com/maoacr/latinpro-pwa.git` |

## Reglas de trabajo

1. **Primero la arquitectura.** No se escribe código de la aplicación hasta cerrar la conversación de arquitectura.
2. **Sincronización triple.** La memoria de Engram, `docs` y `pwa` siempre deben coincidir. Cada decisión
   queda en Engram y como ADR acá; el código de `pwa` sigue los ADR.
3. **Requerimientos textuales.** Los requerimientos del dueño se registran palabra por palabra en el
   [Registro de requerimientos](/es/log/) antes de interpretarlos.
4. **Los remotos los crea el dueño.** Los agentes nunca crean ni hacen push a remotos por su cuenta.
5. **Bilingüe.** Cada página existe en inglés y en español (ADR-0004).
