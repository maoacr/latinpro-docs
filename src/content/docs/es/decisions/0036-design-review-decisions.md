---
title: 'ADR-0036: Decisiones de la revisión del diseño de gestión'
description: El diseño del sistema de gestión es la guía visual; las reglas de negocio salen de los ADR. Respuestas de la revisión del diseño.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-27
- **Engram**: latinpro/design
- **Log**: L45, L46, L49, L50, L54, L56, L60, L65, L67, L69, L80, L82, L83, L86, L92, L93, L94, L96, L97, L99, L102, L104

## Contexto

El export de Claude Design del dueño para el sistema de gestión (187 artboards) se revisó contra los ADR. Regla del dueño:

> ESTOS DISEÑOS SON UNA GUIA IMPORTANTE PERO LA LOGICA DE NEGOCIO Y FUNCIONAMIENTO DEL SISTEMA ES EL QUE HEMOS PLANTEADO AQUI

## Decisión

- **Las reglas de negocio de los ADR prevalecen sobre el diseño**; el diseño es la guía visual. Donde el diseño muestra correo electrónico, "Pronto", "Pagado", una sola llave Bre-B, retención de 5 años, "Mi cuenta" de solo lectura o solicitudes de cambio de plan, aplican los ADR: usuario (ADR-0006); "Próximamente" (ADR-0031); "Confirmado" (ADR-0012); varias llaves (ADR-0034); retención de comprobantes en meses (ADR-0014); "Mi cuenta" editable (ADR-0035); cambio de plan directo (ADR-0013).
- **No hay "Elige tu disciplina" en el onboarding:** el admin asigna disciplina, modalidad y nivel. Porras quedó en la fase 2; desde L65 la app ya la permite, y si sale en la fase 1 es un [tema abierto](/es/project/open-topics/) (ADR-0008, ADR-0023).
- **El alta de una deportista por el admin** exige solo primer nombre, primer apellido, y tipo y número de documento de identidad. Por lo demás ADR-0006 no cambia: segundo nombre y segundo apellido son opcionales. Si el admin ya tiene otros datos personales, puede registrarlos al crearla; la deportista completa el resto en el onboarding (ADR-0022). El formulario los ofrece en "Datos adicionales", todos menos los de salud (log L92). Esto reemplaza la respuesta "No precargar" del formulario, según el comentario del dueño.
- **No hay descuento por pronto pago.** Los recordatorios de pago empiezan el día siguiente al último para pagar (ADR-0012).
- **Los documentos de la deportista no vencen.** La deportista puede eliminar sus propios documentos, con confirmación (ADR-0033).
- **No hay salones en los horarios.**
- **La subida del comprobante** es la imagen o el PDF, con dos campos opcionales desde L60: la fecha del pago y la referencia de la transferencia (ADR-0034). Nunca pide el monto.
- **Dos estados de la deportista además de activa:** "Retirada" e "Inactiva", cada uno con un motivo; el admin puede reactivarla. Esto precisa ADR-0014: los documentos se eliminan de inmediato solo en "Retirada", y se conservan en "Inactiva" (L46, abajo).
- **La entrenadora ve, de sus deportistas:** datos de contacto y de emergencia, salud, documentos y asistencia. No ve pagos. Sus deportistas son las que están ese día en uno de sus grupos, con la cuenta activa; compartir el nivel no basta (log L69).
- **El admin ve, de cada deportista:** contacto, acudientes, dirección, contacto de emergencia y fecha de nacimiento en "Datos"; la salud en "Salud"; y cada versión aceptada en "Términos", con la fecha y quién aceptó. La deportista los cambia en "Mi cuenta" (ADR-0035, log L92).
- **El admin corrige, desde "Datos" (log L96):** el celular y la dirección, el contacto de emergencia, el celular del acudiente principal y el segundo acudiente, que puede agregar, cambiar y quitar. También de una deportista inactiva o retirada, que no puede entrar a hacerlo.
  - Nunca el nombre ni el parentesco del acudiente que aceptó los términos (ADR-0021), la fecha de nacimiento, la salud ni las aceptaciones.
  - Otro acudiente principal es un cambio que esa persona tiene que aceptar: "Cambiar acudiente principal", en "Datos" (ADR-0021, log L102). No tiene artboard: usa el formulario de "Corregir" y las opciones de "elegir plan". "Auditoría" dice quién lo pidió, quién lo canceló y cuándo ocurrió, sin nombres.
  - Antes de su primer ingreso es lo que registró la academia, así que la dirección puede faltar, y ella lo revisa todo. Desde que acepta los términos hasta que termina el formulario, el admin solo lee.
  - Cada corrección queda en la auditoría con el admin y los campos, sin los valores. A ella no le llega un aviso: si debe llegarle es un [tema abierto](/es/project/open-topics/).
- **Recordatorio de clase 1 hora antes** (ADR-0010).
- **Se agrega al alcance de la fase 1:** centro de notificaciones, visor del registro de auditoría para el admin, gestión de cuentas de admin, historial de recordatorios enviados, desbloquear una cuenta bloqueada por intentos fallidos (ADR-0007), reactivar deportista y la vista de créditos de clases personalizadas de la deportista.
- **Parámetros configurables por el admin** (comentario del dueño): los valores de negocio deben ser configuraciones, no código. Todos son configuraciones en la base de datos, y lo que el admin puede cambiar está en "Configuración", con los límites y desde cuándo cuenta cada uno (log L94, abajo), y el precio de la clase personalizada en "Paquetes" (log L93). Como mínimo:
  - ventana de pago (días 1–5);
  - frecuencia y hora de los recordatorios después de la ventana de pago;
  - anticipación del recordatorio de clase (por defecto 1 hora);
  - meses de retención de comprobantes (por defecto 12);
  - precio de la clase personalizada individual (por defecto 45.000);
  - llaves Bre-B;
  - días que tiene un entrenador para marcar una clase (por defecto 7, log L67);
  - duración de una clase personalizada (60 minutos por defecto) y anticipación de los cambios de la deportista (24 horas por defecto), y cuántas caben a la misma hora (3 por defecto) (ADR-0038).

## Resuelto (log L97)

- **Las cuentas de admin** están en "Configuración › Cuentas de admin": lista, cuenta nueva con su tarjeta de credenciales, dar de baja con un motivo (log L56) y reactivar.
- **La academia siempre tiene un admin activo.** La base de datos se niega a dejarla sin ninguno, también cuando dos admins se dan de baja el uno al otro en el mismo instante: uno lo logra y el otro lee qué pasó.
- **Nadie se da de baja a sí mismo** ni corrige su propio documento. Su propia fila abre "Mi cuenta".
- **Un admin dado de baja** pierde el acceso de inmediato, se cierran sus sesiones abiertas y sus dispositivos dejan de recibir avisos. Lo que hizo queda en la auditoría con su nombre. Si vuelve, mantiene su usuario y su contraseña.
- **Otro admin corrige el documento de un admin,** con la misma pantalla y las mismas reglas que para un entrenador (ADR-0007). El nombre, el celular y la foto los cambia solo esa persona (ADR-0035).
- **No hay "Eliminar" ni niveles de admin:** todos los admins ven y cambian todo, y el formulario de una cuenta nueva lo dice. Los dos son [temas abiertos](/es/project/open-topics/).
- **Desbloquear una cuenta** está en el ADR-0007.
- **Diferencias con los artboards:** el diseño no dibuja cómo llegar a ninguna de las dos pantallas y pone "Cuentas bloqueadas" en "Deportistas"; las dos van en "Configuración", porque las cuentas bloqueadas son de los tres roles. Dar de baja es una página y no una ventana, porque pide un motivo, como con un entrenador. La lista lleva la foto, como "Entrenadores".
- Cada uno de estos cambios queda en la auditoría con el admin que lo hizo. Ningún número de documento queda en la auditoría.

## Resuelto (log L99)

- **El registro de cambios** es "Auditoría", y se abre desde "Configuración" ("Ver los cambios"). Lee la auditoría que la app guarda desde el primer día, así que también muestra lo que pasó antes de que existiera la pantalla.
- **Solo lo ven los admins.** Entrenadores y deportistas no tienen cómo entrar, y la base de datos también se lo niega.
- **Cada paso de una persona es una línea** que dice quién, qué, sobre quién y cuándo, y debajo el valor de antes y el de después: "Precio: $180.000 → $195.000". Lo que la app guarda de una vez en varias filas se lee junto; las marcas de una clase, por día. Guardar otra vez sin cambiar nada no aparece.
- **Filtros:** persona (quien lo hizo o de quien se trata, por nombre o usuario), sección del menú, y desde y hasta un día de Bogotá.
- **Nunca muestra más de lo que el admin ya ve.** Del contacto, los acudientes, la emergencia y la salud dice qué campos cambiaron, nunca lo que dicen; de un documento, que el número cambió. Ninguna contraseña ni ningún número de documento queda en la auditoría.
- **Motivos que se muestran:** los de un pago o un cobro (ADR-0037) y los de un cierre de la academia. **No se muestran:** el de un estado, porque puede ser una lesión; el de una ausencia de un entrenador; ni el de una clase personalizada cancelada.
- **Lo que la pantalla no sabe nombrar** dice "hizo un cambio", sin sus valores, para que una tabla nueva nunca muestre algo por accidente.
- **Nadie lo edita ni lo borra, y no tiene fecha de vencimiento.** No se puede descargar: una copia por fuera de la app quedaría sin su control. Cuánto tiempo guardarlo es un [tema abierto](/es/project/open-topics/).
- **Diferencias con los artboards:** el diseño no dibuja cómo llegar, tiene tres secciones y no tiene fechas, aunque su "Sin resultados" habla de una fecha. Aquí están todas las secciones, y las fechas que pide el brief de diseño.

## Resuelto (log L56)

- Una tarea diaria a las 00:01 (America/Bogota) aplica los cambios de nivel programados en su fecha.
- "Aplica desde" no puede ser anterior a la fecha de alta de la deportista.
- El admin puede cancelar un cambio "Programado" desde el historial de nivel (con confirmación; auditado).
- Desactivar entrenadores y admins también pide un motivo de la misma lista.

## Resuelto (log L94)

**"Reglas de la academia" en "Configuración".** Ningún cambio altera un cobro, una clase agendada o un comprobante que ya existe. Cada cambio queda auditado, y la base de datos tiene los mismos límites que la pantalla.

| Regla | Valores | Desde cuándo cuenta |
| --- | --- | --- |
| Último día para pagar (5 por defecto) | Día 3 al 15 | El día 1 del mes siguiente. El mes en curso conserva su día, también para quien entra en él (ADR-0037) |
| Días del entrenador para marcar una clase (7 por defecto) | 1, 2, 3, 5, 7, 10 o 14, contando el de la clase | De una vez, para las clases de esos días. Lo marcado queda; después solo marca un admin (ADR-0013) |
| Aviso de la deportista para una personalizada (24 horas por defecto) | 24, 36, 48 o 72 horas, nunca menos de 24 (log L75) | De una vez para lo que se agende desde entonces. Una clase agendada conserva su aviso, o toma el nuevo si es más corto (ADR-0038) |
| Personalizadas a la misma hora, entre todas las deportistas (3 por defecto, log L109) | 1, 2, 3, 4, 5, 6, 8 o 10 | De una vez. Lo que ya está agendado se queda (ADR-0038) |
| Meses que se conserva un comprobante (12 por defecto) | 6, 12, 18, 24, 36, 48 o 60 | Los comprobantes que se suban desde entonces; los demás conservan su fecha (ADR-0014) |

- **No hay artboard** con estos campos: la tarjeta sigue la de los recordatorios, y cada campo dice qué hace y desde cuándo.
- El admin guarda solo lo que cambió, todo o nada. Si cambia el mes con el formulario abierto, no se guarda nada y el formulario pide revisar.
- **Fuera de la pantalla, a propósito:**
  - La **duración de una personalizada** sigue en 1 hora (log L74). Otra duración corre todas las horas que se ofrecen, una clase ya agendada cambiaría de duración al moverla, y el precio es por una hora.
  - El **primer día para pagar**: el cobro existe desde el día 1 y nada usa otro.
  - Los **5 días** de un cobro de primer mes (ADR-0037, log L64) son una regla fija, no una configuración.
  - El **peso de los archivos** es un límite técnico (ADR-0014).
  - El **bloqueo del ingreso** es seguridad de las cuentas (ADR-0007): el admin no lo ve.
  - El **precio** de las personalizadas va con los paquetes.

## Resuelto (log L83)

- El **registro civil (RC)** es el tercer tipo de documento de identidad: una niña no tiene tarjeta de identidad antes de los 7 años. Se suma a los dos tipos de L46 y sigue las mismas reglas: solo dígitos, entre 6 y 15, único por tipo + número.
- Solo lo puede tener una **deportista**. Los entrenadores, los admins y los acudientes son adultos, así que siguen con CC y TI. La base de datos tampoco lo acepta para ellos.

## Resuelto (log L86)

- El admin **corrige el documento** de una deportista o un entrenador, su tipo o su número, desde su página. Una niña que cumple 7 años pasa de RC a TI en la misma cuenta.
- No hay artboard: la pantalla tiene los dos campos del alta, una confirmación con el documento de antes y el de ahora y, si el número es nuevo, la tarjeta de credenciales del alta.
- Un tipo + número repetido recibe el mismo mensaje que en el alta. Lo que pasa con la contraseña está en el ADR-0007.

## Resuelto (log L82)

- **"Deportistas" del entrenador** está pensada para un accidente: desde la lista, un toque llama al contacto de emergencia y una marca dice que hay una alerta de salud. La lista nunca dice cuál; la ficha sí.
- **Una alerta** es cualquier lesión (log L104), o una alergia, una condición o una medicación que diga algo distinto de "ninguna" o parecido. Ante la duda, alerta. De una deportista que dejó vacío el paso de salud se dice que no respondió, no que no tiene nada.
- **Cada lesión** muestra su nombre, su fecha y hace cuánto fue, la más reciente primero, para el entrenador y el admin: "octubre de 2026 · hace unos 3 meses". Nunca es más exacta que lo que la deportista recuerda (log L104).
- **La ficha** tiene primero el contacto de emergencia, luego la salud (con la EPS y el tipo de sangre), sus grupos con ese entrenador, la asistencia del mes y sus datos de contacto.
- **Asistencia**: un entrenador lee solo las clases de los grupos que tiene a cargo, y nunca cuántas clases paga la deportista. Las corrige en "Asistencia", dentro de su plazo (ADR-0013).
- **La deportista de otro entrenador** muestra la misma "Página no encontrada" que una que no existe. El artboard "salud restringida", con "Solicitar acceso", no se usa: un entrenador sin permiso no es su entrenador.
- **Los datos de salud quedan fuera** de la copia que abre sin señal (ADR-0027), de la caché del navegador, de las direcciones y de los registros del servidor. Sin señal, el contacto de emergencia no se puede leer.
- No se muestran, siguen abiertos: su foto y su número de documento. Sus documentos se leen en "Resumen" (ADR-0033, log L87).

## Resuelto (log L80)

- **Un entrenador que se va** ("Dar de baja") pierde el acceso, sus dispositivos dejan de recibir avisos y sale de la lista y de todos los selectores. Su historial se conserva, con los documentos que entregó (log L88). El admin lo puede reactivar: mantiene su usuario y sus horas, y vuelve sin grupos.
- **Sus grupos** pasan a otro entrenador activo en el mismo paso (ADR-0010).
- **Eliminar a un entrenador** es solo para una cuenta sin historial: ninguna clase personalizada, tampoco cancelada, ninguna asistencia que haya marcado y ningún grupo. Borra su ingreso, sus datos personales, su foto, sus documentos, sus horas y sus avisos; la auditoría conserva su nombre y su usuario.
- Cada uno de estos cambios queda auditado con el admin que lo hizo.

## Resuelto (log L54)

- Los motivos de cambio de estado (Inactiva y Retirada) son una lista fija: Lesión, Cambio de ciudad, Motivos económicos, Cambio de academia, Otro. "Otro" abre un campo de texto obligatorio.
- Los cambios de nivel guardan historial; el admin define la fecha desde la que aplica ("Aplica desde"). El nivel vigente es el último registro con fecha de aplicación igual o anterior a hoy.

## Resuelto (log L50)

- Disciplina, modalidad y nivel son opcionales en el alta (el admin los asigna después).
- Una modalidad por alta; la segunda se agrega después desde la ficha.
- Búsqueda de la lista: solo nombre o usuario (no documento).
- Número de documento: solo dígitos, entre 6 y 15.
- El formulario muestra una vista previa del usuario, aclarando que puede cambiar si ya existe.
- Admin en tablet/escritorio mantiene la estructura actual; la barra lateral es un mismo componente en estado contraído (tablet) y extendido (escritorio).

## Resuelto (log L49)

- Puede haber varios grupos con la misma disciplina y nivel (distintas entrenadoras o días), y un grupo puede tener varios niveles (ADR-0010, L84); todo es configurable por el admin.
- Valores iniciales de recordatorios de pago: cada 2 días a las 9:00 desde el día 6 (configurables por el admin).

## Resuelto (log L46)

- El **tipo de documento de identidad** es obligatorio en el alta, con dos valores: **CC** (Cédula de ciudadanía) y **TI** (Tarjeta de identidad); L83 agrega el **RC** (Registro civil) para las deportistas. La unicidad es por tipo + número.
- **"Inactiva"** conserva los documentos de la deportista hasta que el admin los elimine o la deportista pase a "Retirada", que los borra de inmediato (ADR-0014).

## Pendientes

- Tipos de los documentos que se suben: lo cierra el log L88, los decide el admin (ADR-0033).
