---
title: Resumen
description: Qué es LatinPro, cómo se organizan los repositorios y las reglas de trabajo.
sidebar:
  order: 1
---

## Producto

Un sistema de gestión para una academia de gimnasia artística y porras: deportistas,
entrenadores, grupos y horarios, planes y pagos del mes, asistencia, clases personalizadas y avisos.
Los torneos llegan en la fase 2 (ADR-0023).

## Repositorios

`/latinpro` es un folder paraguas. Cada hijo es un repositorio Git independiente con su propio remoto.

| Repositorio | Propósito | Remoto |
| --- | --- | --- |
| `docs` | Este sitio (Astro Starlight): decisiones técnicas y arquitectura | `https://github.com/maoacr/latinpro-docs.git` |
| `pwa` | La aplicación | `https://github.com/maoacr/latinpro-pwa.git` |

## Reglas de trabajo

1. **Primero la arquitectura.** La arquitectura se acordó antes de la primera línea de código. Un cambio de arquitectura pasa por un ADR antes que por el código.
2. **Sincronización triple.** La memoria de Engram, `docs` y `pwa` siempre deben coincidir. Cada decisión
   queda en Engram y como ADR acá; el código de `pwa` sigue los ADR.
3. **Requerimientos textuales.** Los requerimientos del dueño se registran palabra por palabra en el
   [Registro de requerimientos](/es/log/) antes de interpretarlos.
4. **Los remotos los crea el dueño.** En `docs`, los agentes suben cada commit a `main` (aprobación permanente del dueño). En `pwa`, subir, unir y
   tocar producción esperan cada vez el visto bueno del dueño.
5. **Nada queda suelto.** El trabajo que se publica llega hasta producción y no deja ramas ni worktrees sueltos (log L85).
6. **Bilingüe.** Cada página existe en inglés y en español (ADR-0004).

## Estado de la fase 1

Revisado el 2027-01-02, con el log en L109. Producción es <https://somoslatinpro.com>. Está cerrada al público hasta resolver los puntos de
[Temas abiertos](/es/project/open-topics/).

| Área | En producción | Todavía sin construir |
| --- | --- | --- |
| Entrada | Landing, login con bloqueo, términos, permiso de fotos y videos firmado, datos personales, plan y avisos en el primer ingreso | Textos legales definitivos; publicar una versión nueva desde la app |
| Deportistas | Alta, editar nombres, corregir el documento, nivel con historial, grupo, estado con motivos, foto, su ficha completa para el admin, a quién no se puede publicar en fotos y videos, y lo que la academia ya sabe de ella en el alta; el admin corrige su contacto, sus acudientes y su contacto de emergencia | — |
| Entrenadores | Alta, edición, corregir el documento, foto, horario, baja, reactivación y eliminación; sus "Deportistas" con emergencia y salud | Ficha del entrenador (sin diseño) |
| Planes y pagos | Paquetes mensuales, precio y paquetes de personalizadas, plan del mes y del siguiente, cobro mensual y del primer mes, Bre-B, comprobantes, confirmar, rechazar, pago manual, borrado de los comprobantes vencidos | — |
| Horarios | Grupos con uno o más niveles, horario de la academia, cierres, reposiciones, semana de los tres roles | — |
| Personalizadas | Agendar por fecha en un calendario, asignar el entrenador, mover, cancelar y asistencia | — |
| Asistencia | Entrenador y admin, también sin señal | — |
| Sin señal | Las clases hasta el domingo de la semana siguiente y el plan de la deportista, con la fecha de los datos | — |
| Avisos | Clases, horarios, pagos, precios nuevos y documentos solicitados, en el celular y en el centro de notificaciones; recordatorios y su historial | — |
| Cuentas | "Mi cuenta" de los tres roles: sus datos, su foto y los avisos del celular; cuentas de admin; desbloquear una cuenta; cambiar el acudiente principal, que acepta los términos | — |
| Documentos | Lo que el admin pide a deportistas y entrenadores, con un PDF o foto por cada uno: cada persona los suyos, el admin todos, la entrenadora lee los de sus deportistas | — |
| Configuración | Reglas de la academia (último día para pagar, plazo para marcar asistencia, aviso de una personalizada y cuántas caben a la misma hora, meses que se conserva un comprobante), recordatorios y llaves Bre-B; "Auditoría", quién cambió qué y cuándo | — |
