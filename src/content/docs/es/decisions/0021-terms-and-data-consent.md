---
title: 'ADR-0021: Términos y autorización de datos en el primer login'
description: Un modal bloqueante recoge la aceptación versionada, dada por el acudiente en el caso de menores, y la registra con evidencia.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/consent
- **Log**: L22, L23, L24, L72, L83, L89, L92, L95, L101, L102

## Contexto

La Ley 1581 de 2012 y el Decreto 1377 de 2013 (art. 12) exigen autorización para tratar datos personales y, en el caso
de menores, esa autorización la da su representante legal. Los acudientes no tienen cuenta (ADR-0006).

## Decisión

- En el primer login, antes que cualquier otra cosa, aparece un modal bloqueante de **"Términos y Condiciones"**. No se puede usar la app sin aceptarlo.
- El modal tiene **dos casillas separadas**: Términos y Condiciones, y Política de Tratamiento de Datos Personales.
- **Cuentas de menores:** el modal pide el nombre del acudiente en cuatro campos (log L72), su documento (CC o TI, log L83) y su parentesco, y el acudiente acepta
  con una declaración explícita de actuar como representante legal de la deportista.
- **Cuentas de adultos** (entrenadores, deportistas mayores de edad) aceptan por sí mismos.
- Cada aceptación guarda: usuario, versiones aceptadas de los documentos, fecha y hora (America/Bogota), IP, dispositivo (user agent)
  y, para menores, los datos del acudiente.
- Los documentos están **versionados**; cuando se publica una versión nueva, se vuelve a pedir la aceptación en el siguiente login.
- Los registros de aceptación solo se agregan (nunca se editan ni se borran mientras exista la cuenta).

## Consecuencias

- **Menor por defecto (L24):** toda cuenta de deportista se crea como menor de edad, salvo que el admin la marque como adulta en el alta.
  La fecha de nacimiento se pide después, en el formulario de datos personales (ADR-0022); el admin puede escribirla en el alta si la academia la tiene (log L92). Las cuentas de entrenadores son de adultos.
- **El acudiente que aceptó queda como aceptó (log L89):** su nombre y su parentesco no cambian en "Mi cuenta", solo el celular. Otro acudiente lo reemplaza como se dice abajo.
- **Quien acepta dice quién es (log L101):** la hoja muestra los acudientes que registró la academia, y "Otra persona". Un registrado solo escribe su documento, y puede corregir su nombre o su parentesco. No aparece nadie elegido ni ninguna casilla marcada, y elegir a otra persona limpia las casillas. Sin acudientes registrados, la hoja pide todo.
- **Quien acepta es el acudiente principal (log L92, L101):** el registrado que era el primero queda como segundo, así que nadie se pierde ni se repite. Una deportista tiene máximo dos acudientes: con dos registrados y otra persona que acepta, ella dice cuál de los dos queda. A la persona se la reconoce por su registro y nunca por cómo está escrito su nombre.
- **Solo se acepta lo que está en la pantalla (log L101):** si los documentos, los acudientes o la marca de menor cambiaron mientras la hoja estaba abierta, no se registra nada y ella lo lee de nuevo. Aceptar dos veces lo registra una sola vez.
- **Una versión nueva después del primer ingreso (log L101):** quien acepta queda como evidencia, y los acudientes registrados no cambian.
- **Otro acudiente principal después del primer ingreso (log L102):**
  - Lo inicia el admin desde la ficha de la deportista: quién será, el segundo acudiente registrado u otra persona, y quién queda como segundo. No aparece nadie elegido.
  - **Nada cambia hasta que esa persona acepte.** El de ahora sigue siendo el acudiente principal, el admin ve el cambio como pendiente y lo puede cancelar, y no vence. Solo hay uno a la vez.
  - Acepta en la cuenta de la deportista, la próxima vez que se abra la app: los términos y la política de datos vigentes, con su documento y la declaración. No aparece ninguna casilla marcada. "Hacerlo después" deja entrar a la deportista, porque el nuevo acudiente puede no estar ahí; entonces espera en "Inicio" y en "Mi cuenta".
  - Con la aceptación, y en el mismo paso, pasa a ser el acudiente principal, y el de antes queda como segundo o deja de serlo, según eligió el admin. Las aceptaciones anteriores nunca cambian.
  - Mientras espera, nadie agrega, quita ni renombra a un acudiente; sus celulares sí pueden cambiar. Si algo cambió mientras la hoja estaba abierta, o el admin lo canceló, no se acepta nada y la pantalla lo dice.
  - El permiso de fotos se pregunta otra vez (ADR-0040). El contacto de emergencia no cambia solo, y las pantallas lo dicen cuando es la persona que sale.
  - Solo es para una menor activa que terminó su primer ingreso y tiene acudiente principal. Cuando el admin la marca como adulta, el cambio pendiente se cierra.
  - Un cambio hecho por error se deshace con otro cambio, que también necesita la aceptación.
  - De un cambio aceptado o cancelado solo se guarda cuándo, quién lo pidió y cómo terminó, sin los datos de la persona.
- **El admin lee las aceptaciones y nunca acepta por nadie (log L92):** la ficha de la deportista muestra cada documento con su versión, la fecha y quién aceptó, o que está pendiente.
- Las categorías de torneo por edad, si hacen falta, se deciden con el tema de torneos.
- Los textos legales los revisa un abogado; este ADR define el mecanismo, no el contenido legal. La app todavía tiene un texto provisional, y producción sigue cerrada al público hasta publicar el revisado (log L62).
- **Las fotos y los videos no van en los términos (log L95):** tienen su propio permiso, con sí y no (ADR-0040).
- Publicar una versión nueva todavía no tiene pantalla en el admin.
