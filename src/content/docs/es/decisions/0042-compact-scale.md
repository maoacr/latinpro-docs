---
title: 'ADR-0042: Escala compacta'
description: Una sola escala de tamaños y espacios para los tres roles. El ancho de la pantalla decide qué tan densa es, lo que se toca conserva 44 px y la meta de accesibilidad sigue siendo WCAG 2.2 AA.
---

- **Estado**: Aceptado
- **Fecha**: 2027-01-02
- **Engram**: latinpro/design
- **Log**: L107

## Contexto

El dueño siente todo muy grande y con demasiado padding. Medido en 32 pantallas de los tres roles y en cinco anchos, el 35 %
del alto visible era contenido. La misma fila tenía dos tamaños, el radio de una tarjeta tenía tres, y un computador usaba más
espacio que un celular para mostrar lo mismo.

## Decisión

- **Una medida, un nombre.** Las medidas viven en el tema (`globals.css`), y las pantallas, sus esquemas de carga y los formularios usan el nombre. Una prueba falla cuando una pantalla escribe una a mano.
- **El ancho decide la densidad, nunca el rol.** Admin, entrenador y deportista comparten todas las medidas.
- **Desde 768 px el título comparte línea con la campana y el avatar.** En el celular sigue debajo de ellos.
- **Los colores, las letras, el vidrio y los botones de píldora se quedan.** La identidad del ADR-0030 y el ADR-0031 no cambia, cambian sus medidas.

| Medida | Antes | Celular | Tableta | Computador |
| --- | --- | --- | --- | --- |
| Lados de la pantalla | 16, 24, 32 | 16 | 20 | 24 |
| Entre las partes de una pantalla | 24 a 32 | 16 | 20 | 16 |
| Entre tarjetas | 16 a 24 | 12 | 16 | 12 |
| Dentro de una tarjeta | 24 a 28 | 16 | 20 | 20 |
| Arriba y abajo de una fila | 16 | 12 | 12 | 8 con mouse |
| Botones y campos | 52 a 56 | 48 | 48 | 44 con mouse |
| Esquina de una tarjeta, de lo de adentro | 24 a 28, 16 | 20, 12 | 20, 12 | 20, 12 |
| Título de una página | 28, 36 | 24 | 28 | 28 |
| Título de una tarjeta, texto, secundario, etiqueta | 18 a 20, 16, 14, 12 | 17, 15, 13, 12 | igual | igual |
| Barra lateral abierta | 272 | | | 240 |

En px, con el tamaño normal de la letra. Son relativas, así que crecen con la letra que la persona escogió.

## A lo que nunca renuncia

La meta sigue siendo WCAG 2.2 AA (ADR-0026). Lo revisan las pruebas, en los tres roles:

- **Lo que se toca responde en 44 x 44 px,** también cuando se ve más pequeño, y el área de uno nunca tapa a otro. Hay dos excepciones, las dos por encima de los 24 px de la norma: los nombres dentro de las tarjetas de la semana, que solo salen en un computador, y los días del mes en un celular de menos de 390 px, de 44 px de alto y tan anchos como la séptima parte de la pantalla.
- **Los campos conservan letra de 16 px** hasta 1280 px. Con menos, un iPhone hace zoom al tocar un campo.
- **Nada se sale a 320 px,** que también es un zoom del 400 % en una pantalla de 1280 px.
- El foco se ve, y ningún color cambió, así que el contraste tampoco.

## Resultado

La app compilada en un WebKit real (el motor de Safari), con datos inventados, en las mismas 32 pantallas:

| | Celular, 390 px | Computador, 1280 px |
| --- | --- | --- |
| Alto de las páginas | 12 % menos | 16 % menos |
| Dónde empieza la primera fila o tarjeta | 18 % más arriba | 34 % más arriba |
| Filas y tarjetas que se ven sin desplazarse | 96 a 117 | 135 a 169 |
| "Deportistas" del admin, alto | 2.537 a 1.989 px | 2.530 a 1.767 px |

## De dónde salen los criterios

De las guías de diseño que instaló el dueño: los 44 px, la letra relativa y el zoom de la de Apple, el ritmo de 4 px y la cercanía de Fluent 2, y
las medidas con nombre que bajan un paso con el ancho de Carbon. La de Ant Design quedó por fuera: ella misma se desaconseja en
un proyecto con Tailwind. La lista con su detalle al lado, de Material 3, es una propuesta (ver [Temas abiertos](/es/project/open-topics/)).

## Consecuencias

- Reemplaza las medidas de los artboards del ADR-0030 y el radio del ADR-0031. Todo lo demás de ellos sigue en pie.
- La landing conserva sus medidas, y el ingreso solo toma el alto de sus campos y botones: son la cara de la marca, no una herramienta de todos los días.
- Todavía no se ha visto en un celular real.
