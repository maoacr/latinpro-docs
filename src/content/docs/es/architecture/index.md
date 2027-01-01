---
title: Arquitectura
description: Las piezas de la plataforma LatinPro, cómo se hablan entre sí y dónde vive cada regla.
sidebar:
  order: 0
---

Una aplicación Next.js y un proyecto de Supabase por entorno. Esta página es el mapa; cada decisión, con sus razones, está en su ADR.

## Piezas

| Pieza | Qué hace | ADR |
| --- | --- | --- |
| **Next.js (App Router) en Vercel** | Landing, login, las áreas privadas de los tres roles, server actions y unos pocos route handlers | 0017, 0018 |
| **Postgres de Supabase** | Todos los datos, las reglas de acceso (RLS), las funciones de negocio y las tareas programadas | 0016, 0028 |
| **Supabase Auth** | Las cuentas. El usuario corresponde a un correo interno que nadie ve; el registro público está apagado | 0006, 0007, 0015 |
| **Supabase Storage** | Buckets privados `receipts`, `profile-photos`, `documents` y `document-inbox`, que se abren con enlaces firmados de corta duración | 0014 |
| **Service worker** | Guarda "Sin conexión" y "Asistencia" para leerlas sin señal, y muestra los avisos del celular | 0027, 0039 |
| **Servicios push** | Google, Apple, Mozilla y Microsoft llevan cada aviso cifrado hasta su celular | 0039 |

## Cómo funciona una petición

1. El proxy de Next.js renueva la sesión y lleva a cada persona a donde le corresponde: login, primer ingreso (términos, permiso de fotos y videos, datos personales, plan) o el área de su rol (ADR-0022, ADR-0036).
2. Las páginas se arman en el servidor y leen con la sesión de quien ingresó, así que **RLS decide qué ve**, no la pantalla.
3. Un cambio que toca varias tablas, dinero o la agenda pasa por una función de la base de datos, que vuelve a revisar el rol y la regla, y guarda todo o nada.
4. La clave service role vive solo en el servidor. Crea cuentas, revisa el bloqueo del login, guarda las fotos de perfil, los documentos y los comprobantes más livianos, borra los vencidos, y envía los avisos.

## Dónde vive cada regla

- **Base de datos:** quién lee y escribe qué, precios y cobros, créditos, horas libres, cierres, a quién se le avisa qué. La pantalla puede estar vieja o equivocada; la base no.
- **Documento de identidad y contraseña:** los cambia una sola función de la base de datos, porque son el mismo número (ADR-0007, log L86).
- **Tabla de configuraciones:** los valores de negocio (ADR-0036).
- **Aplicación:** formularios, textos y lo que se muestra. Cuando repite una regla para explicarla antes de guardar, como el valor del primer mes, las dos corren los mismos casos de prueba.

Las tablas están en [Modelo de datos](/es/architecture/data-model/).

## Tareas programadas

Corren en la base de datos con pg_cron (ADR-0028). Las horas son de Bogotá.

| Tarea | Cuándo | Qué hace |
| --- | --- | --- |
| `apply-scheduled-level-changes` | Cada día a las 00:01 | Aplica los cambios de nivel de ese día |
| `create-monthly-charges` | El día 1 a las 00:05 | Genera los cobros del mes |
| `run-notices` | Cada minuto | Escribe los recordatorios que tocan y, si algo espera, llama a `/api/avisos` |
| `document-cleanup` | Cada hora, en el minuto 23 | Llama a `/api/documentos/limpieza`, que borra los archivos que ningún documento ni permiso usa |
| `receipt-retention` | Cada hora, en el minuto 43 | Si venció un comprobante, llama a `/api/pagos/limpieza`, que borra su archivo; el pago queda |
| `trim-run-notices-log` | Cada día a las 00:20 | Borra el registro de `run-notices` con más de 7 días |

## Entornos

| | Vercel | Supabase |
| --- | --- | --- |
| **Producción** | `main`, en <https://somoslatinpro.com> | `latin-prod` |
| **Preview** | Cada pull request | `latin-dev`, con datos inventados |
| **CI** | — | Un Supabase local que nace y muere con cada ejecución |

Las migraciones van primero a `latin-dev`, y a `latin-prod` cuando ya están en `main`, con el workflow "Database migrations" (ADR-0020). La CI corre lint,
tipos, pruebas unitarias, pruebas de base de datos (pgTAP) y pruebas end-to-end con revisión de accesibilidad en cada pull request (ADR-0025, ADR-0026).

## Seguridad y privacidad

- La mayoría de las deportistas son menores. Los datos de salud, los documentos, los pagos y las fotos tienen cada uno su regla de quién los abre, y esa regla está en la base de datos (ADR-0014, ADR-0036).
- Un entrenador lee solo a las deportistas de sus grupos, y nunca sus pagos (log L69).
- Los datos de salud quedan fuera de la copia que guarda el celular, de la caché del navegador, de las direcciones y de los registros (log L82).
- La auditoría y las aceptaciones de los términos solo crecen: nadie las edita ni las borra.
- Los riesgos conocidos hoy están en [Temas abiertos](/es/project/open-topics/).
