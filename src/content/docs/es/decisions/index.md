---
title: Índice de ADR
description: Architecture Decision Records de LatinPro.
sidebar:
  order: 0
---

Cada decisión técnica tiene un Architecture Decision Record (ADR).

## Convenciones

- Nombre de archivo: `NNNN-titulo-corto.md` (con ceros a la izquierda, nunca se reutiliza).
- Estado: `Propuesto`, `Aceptado`, `Reemplazado por ADR-NNNN` u `Obsoleto`.
- Un ADR aceptado nunca se reescribe; un cambio crea un ADR nuevo que lo reemplaza.
- Cada ADR nombra su topic key de Engram para mantener memoria y docs sincronizados.
- Cada ADR existe en inglés (`decisions/`) y en español (`es/decisions/`), con el mismo nombre de archivo.

## Plantilla

```text
---
title: 'ADR-NNNN: Título'
description: Resumen de una línea.
---

- **Estado**: Propuesto | Aceptado | Reemplazado por ADR-NNNN
- **Fecha**: AAAA-MM-DD
- **Engram**: latinpro/<tema>

## Contexto
## Decisión
## Consecuencias
```

## Registros

| ADR | Título | Estado |
| --- | --- | --- |
| [0001](/es/decisions/0001-multi-repo-umbrella/) | Folder paraguas multi-repo | Aceptado |
| [0002](/es/decisions/0002-pnpm/) | pnpm como package manager | Aceptado |
| [0003](/es/decisions/0003-starlight-docs/) | Astro Starlight para la documentación | Aceptado |
| [0004](/es/decisions/0004-bilingual-docs/) | Documentación bilingüe (inglés y español) | Aceptado |
