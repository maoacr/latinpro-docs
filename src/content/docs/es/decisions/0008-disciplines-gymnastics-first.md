---
title: 'ADR-0008: Disciplinas — primero gimnasia artística, porras después'
description: La disciplina se modela desde el día uno; primero se implementan las reglas de gimnasia.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/domain-training-packages
- **Log**: L10, L65

## Contexto

La academia enseña gimnasia artística y porras. Porras recién está comenzando.
Hoy se cobra como una mensualidad de clases, y la deportista puede sumar paquetes de personalizados igual que una gimnasta.

## Decisión

- `Disciplina` es una entidad propia desde el día uno (gimnasia artística, porras).
- La primera implementación cubre las reglas de gimnasia artística (ADR-0009).
- Porras llegó después de gimnasia; su regla es mensualidad más personalizados opcionales.
- **Porras (L65, dueño):** es un solo grupo, sin importar la edad, y no tiene niveles. La app no le pide modalidad ni nivel, y muestra solo "Porras". Sus paquetes y grupos se crean como los de gimnasia. La app ya está lista para porras; falta decidir si entra en el lanzamiento (ver [Temas abiertos](/es/project/open-topics/)).

## Consecuencias

- Paquetes, grupos y horarios referencian una disciplina, así que sumar las reglas de porras no requiere migrar datos.
