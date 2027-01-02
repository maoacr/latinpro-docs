---
title: 'ADR-0041: Velocidad, esquemas de carga y lo que se guarda'
description: Cada toque tiene respuesta inmediata con la forma de lo que viene, los datos se piden mientras se comprueba la sesión, ningún dato queda en caché, y unas pruebas mantienen al día los esquemas de carga y lo que guarda el equipo con cada pantalla.
---

- **Estado**: Aceptado, construido
- **Fecha**: 2027-01-01
- **Engram**: latinpro/speed
- **Log**: L106, L110

## Contexto

Cambiar de vista se sentía muy lento: nada respondía al toque y los datos tardaban. El dueño pidió optimizar al máximo el
sistema y, antes de eso (L101), que los datos estén "100% sincronizado y actualizado todo el tiempo". Las pantallas van a
seguir cambiando, y lo que acompaña a cada una tiene que cambiar con ella.

Medido, cada vista comprobaba la sesión dos veces y pedía sus datos después: de 5 a 11 consultas en fila. Cada enlace de la
pantalla hacía lo mismo solo para preparar la siguiente, hasta 122 consultas por un toque. Los filtros, las pestañas y los días no respondían
nada hasta que llegaban los datos, y seis vistas quedaban en blanco mientras tanto.

## Decisión

- **El toque tiene respuesta inmediata.** Una vista abre con su esquema de carga (skeleton), que tiene la forma de la vista. Un filtro, una pestaña u otro día marcan lo que se tocó, con una barra arriba de la página.
- **Los datos se piden mientras se comprueba la sesión, no después.** La comprobación es la misma, y decide: sin una sesión válida, una cuenta activa y el rol correcto, lo leído se descarta. La base de datos responde en todo caso con los permisos de su token (RLS).
- **Lo que un enlace prepara por adelantado es el esquema de carga,** igual para todas las personas y sin datos. Ya no pasa por la comprobación de la sesión, que era lo que costaba las consultas. El toque siempre pasa.
- **Ningún dato queda en caché, ni en el servidor ni en el navegador.** Cada vista lee de nuevo, así que lo que cambia un admin se ve en el siguiente toque. Con las lecturas en paralelo, una caché ahorraría poco y podría mostrar algo viejo.
- **Las listas largas llegan por partes:** "Confirmados" y "Rechazados" de "Pagos", primero los 50 más recientes, con "Ver más", como en "Documentos". Lo que espera al admin nunca se corta.
- **Las lecturas pesadas de la base de datos** se reescribieron para dar la misma respuesta más rápido: los créditos de todas las deportistas, de 805 a 190 ms, y diez días de asistencia, de 123 a 12 ms.

## Cuando cambia una pantalla

Lo que acompaña a una pantalla cambia en el mismo trabajo. La regla está en `AGENTS.md` de pwa, y unas pruebas fallan si alguien lo olvida:

- **Los esquemas de carga** viven junto a su página y toman sus medidas de los mismos estilos. Una prueba le pide uno a cada página privada, y otra compara, en un navegador real, las pestañas, los campos, los días y las tarjetas del esquema con los de la página cuando ya tiene sus datos. Una página nueva entra sola.
- **Caché:** una prueba falla si alguien guarda datos en caché fuera del único archivo donde estarían su etiqueta y quién la borra.
- **Lo que guarda un equipo** está en una sola lista, con su versión y qué hacer cuando cambia. Una prueba falla si la app guarda algo que no está ahí.
- **Las páginas sin señal** (ADR-0027) traen su propio código, así que una vieja sigue abriendo bien, y se reemplazan completas en la siguiente visita con señal. Subir su versión borra las anteriores.
- **Las marcas de asistencia que esperan señal nunca se borran.** Cada una dice su versión, la app siguiente lee las anteriores, y una que el servidor no puede leer ya no frena a las demás.

## Cómo se midió

La app construida en un WebKit real (el motor de Safari), en un computador, con datos inventados de 160 deportistas, y con la distancia
puesta de nuevo: 120 ms entre el teléfono y el servidor, y 25 ms ("cerca") o 130 ms ("lejos") por cada consulta a Supabase. Nada se midió en producción,
que entonces estaba entre las dos: unos 70 ms de Virginia a Oregón, un estimado por la distancia.

| Lo que espera (31 toques, tres roles) | Antes, cerca | Ahora, cerca | Antes, lejos | Ahora, lejos |
| --- | --- | --- | --- | --- |
| Respuesta de un filtro, una pestaña u otro día | 311 a 541 ms | 6 a 13 ms | 702 a 1.349 ms | 5 a 8 ms |
| Respuesta de un módulo | 20 a 116 ms | 4 a 70 ms | 17 a 167 ms | 4 a 54 ms |
| Datos de la vista, mediana | 374 ms | 339 ms | 904 ms | 542 ms |
| Datos de la vista más lenta ("Personalizados") | 1.269 ms | 652 ms | 1.681 ms | 823 ms |
| Abrir la app | 606 a 719 ms | 543 a 686 ms | 1.139 a 1.417 ms | 664 a 811 ms |
| Consultas a Supabase al abrir | 166 a 250 | 15 a 34 | 166 a 190 | 15 a 34 |
| Consultas en fila, la vista que más | 11 | 3 | 9 | 3 |

Cerca, los datos llegan casi al mismo tiempo que antes: casi todo lo que queda es la distancia al teléfono, y React espera 300 ms
antes de cambiar un esquema de carga, para que no parpadee.

## Consecuencias

- **El servidor corre junto a la base de datos de producción**, en Oregón (`pdx1` y `us-west-2`), desde el L110. Hasta entonces corría en Virginia (`iad1`), y cada consulta cruzaba el país. Simulado, le quita unos 50 ms a cada vista. Crear `latin-prod` de nuevo en Virginia, más cerca de Colombia, además abriría la app antes; no se hizo. Ver el [ADR-0017](/es/decisions/0017-vercel-deploy/).
- Alguien sin sesión puede pedir los esquemas de carga: son cajas vacías, y una prueba comprueba que no tienen datos.
- La semana de "Mis clases" abre con el esquema de la lista cuando se abre por su dirección: el esquema no conoce la dirección.

## No se hizo a propósito

- **Confiar en la sesión sin preguntarle a Supabase.** Ahora corre al mismo tiempo que las lecturas, así que ahorraría poco, y una sesión cerrada en otro equipo seguiría abierta hasta una hora.
- **Mostrar lo último que se vio mientras se lee de nuevo.** Contradice que los datos estén siempre al día. Le toca al dueño decidirlo.
