---
title: Brief de diseño · Fase 1
description: Pantallas, layouts, componentes y todos los casos de uso (éxito, error, vacío, carga, modales y formularios) que Claude Design debe diseñar para la fase 1.
sidebar:
  order: 3
---

Brief para pegar en Claude Design. Fuente: ADRs de la fase 1 (ADR-0023). Ya diseñado: sistema, componentes base, landing y login.

## Reglas para todas las pantallas

- **Mobile-first** en tres tamaños: **móvil 390**, **tablet 768**, **escritorio 1440**.
- Sistema existente: tema oscuro, Archivo Black itálica + Inter, componentes shadcn/ui.
- Colores de texto accesibles (ADR-0031): links `#4D94FF`, errores `#FF6B7A`, bordes de campos `#4A6494`. Contraste WCAG 2.2 AA en todo.
- Español de Colombia, precios en COP (`$45.000`), fechas `lunes 12 de enero`, horas `4:00 p. m.`.
- Login con **usuario**, nunca correo. Ningún formulario pide email.
- Recordatorios solo por **push de la app**; no hay opción de WhatsApp para recordatorios.
- "Torneos" no está en el menú de la app hasta que exista (L90).

### Estados obligatorios en cada pantalla

| Estado | Qué mostrar |
| --- | --- |
| Cargando | Skeleton con la forma del contenido; botones con spinner y texto en gerundio ("Guardando…") |
| Vacío | Ilustración o ícono, título, explicación y acción principal |
| Error de carga | Alerta con mensaje claro y botón "Reintentar" |
| Sin conexión | Banner superior persistente; acciones que requieren red deshabilitadas con explicación |
| Éxito | Toast de confirmación (y "Deshacer" cuando aplique) o pantalla de éxito en flujos largos |
| Sin permiso | Mensaje "No tienes acceso a esta sección" con botón a Inicio |

### Patrones de formulario (aplican a todos)

- Etiqueta visible arriba de cada campo; texto de ayuda debajo cuando haga falta.
- Marca de campo **obligatorio** u **opcional** consistente.
- Validación al salir del campo y al enviar: borde en color de error, mensaje debajo del campo, ícono.
- Al enviar con errores: **resumen de errores** arriba del formulario con links a cada campo, y foco en el primero.
- Botón principal deshabilitado solo mientras se envía (con spinner), nunca por validación.
- Error del servidor: alerta arriba del formulario conservando lo escrito.
- **Cambios sin guardar:** modal "¿Salir sin guardar?" con "Seguir editando" y "Salir sin guardar".

### Patrones de modales y avisos

- **Modal de confirmación:** título, consecuencia, "Cancelar" + acción.
- **Modal destructivo:** botón rojo, consecuencia explícita y, si es irreversible, escribir el nombre para confirmar.
- **Sheet:** panel lateral en escritorio, hoja inferior en móvil, para formularios cortos y detalles.
- **Toasts:** éxito, error, información y advertencia; con acción opcional ("Deshacer", "Ver").
- **Alertas en línea:** información, éxito, advertencia y error.

## 1. Layouts y estructura

1. **App con sesión:** barra inferior en móvil; barra lateral + encabezado (nombre, rol, menú de usuario) en tablet y escritorio.
2. **Barra inferior por rol:**
   - Deportista: Inicio · Mis clases · Pagos · Mi plan · Documentos. Torneos vuelve cuando exista (L90)
   - Entrenador: Inicio · Asistencia · Deportistas · Agenda · Documentos (L90)
   - Admin: Inicio · Deportistas · Pagos · Horarios · Más
3. **"Más" (admin, móvil):** Entrenadores, Paquetes, Personalizados, Asistencia, Configuración.
4. **Menú de usuario:** nombre, rol, "Mi cuenta", "Cerrar sesión" → modal de confirmación.
5. **Páginas de sistema:** 404, error general (500), sin conexión, sesión expirada ("Tu sesión terminó, ingresa de nuevo").

## 2. Login (ya diseñado: agregar estados)

- Campos vacíos al enviar → errores por campo.
- "Usuario o contraseña incorrectos." (sin decir cuál).
- Cuenta bloqueada: "Demasiados intentos. Intenta de nuevo en 15 minutos." con cuenta regresiva.
- Sin conexión: "No pudimos conectar. Revisa tu conexión e inténtalo de nuevo."
- Cargando: botón "Ingresando…".
- Éxito: redirección (primer ingreso → onboarding; si no → Inicio del rol).
- Cuenta dada de baja: "Tu cuenta no está activa. Escríbenos por WhatsApp."

## 3. Primer ingreso (onboarding)

### 3.1 Modal de Términos y Condiciones (bloqueante)

- **Variante menor:** primer nombre, segundo nombre, primer apellido y segundo apellido del acudiente (L72), tipo (CC o TI) y número de documento, y parentesco (select: Madre, Padre, Tutor legal, Otro) + declaración "Acepto como representante legal de {nombre}".
- **Variante adulto:** acepta por sí mismo.
- **Variante nueva versión:** "Actualizamos los términos" con resumen de cambios.
- Dos casillas: **Términos y condiciones** y **Política de tratamiento de datos**, cada una con link "Leer" que abre el texto completo en un sheet con scroll.
- Errores: casilla sin marcar, datos del acudiente incompletos o documento inválido.
- No se puede cerrar con X ni tocando afuera; opción "Cerrar sesión".
- Éxito: pasa al formulario de datos.

### 3.2 Formulario de datos personales (por pasos)

Indicador "Paso 2 de 5", botones "Atrás" y "Siguiente", progreso guardado al avanzar.

1. **Identidad:** fecha de nacimiento (obligatoria; selector de fecha), foto de perfil (opcional; cámara o galería, recorte circular, vista previa, quitar).
2. **Contacto:** celular de la deportista (opcional), dirección por partes (L71; ADR-0022), barrio, ciudad.
3. **Acudiente:** celular (obligatorio si es menor); "Agregar segundo acudiente" (nombre en cuatro campos, parentesco, celular).
4. **Emergencia:** nombre en cuatro campos y celular (obligatorios).
5. **Salud (opcional, datos sensibles):** EPS, tipo de sangre (select), alergias, medicamentos; lesiones, con un interruptor y el nombre y la fecha de cada una; condiciones médicas, con un interruptor y cuál (L104). Nota: "Es opcional. Solo lo ven la administración y tus entrenadoras."
6. **Resumen:** todos los datos con "Editar" por sección y "Confirmar".

Casos: fecha inválida o futura; celular con formato inválido; foto muy pesada o formato no soportado; error al subir la foto con "Reintentar"; **fecha de nacimiento que indica mayoría de edad en una cuenta marcada como menor** (aviso informativo: "La academia revisará tus datos"); éxito → elegir plan.

### 3.3 Elegir plan

- Tarjetas de paquetes de **su modalidad y nivel** (de ambas si tiene las dos): nombre, clases por mes, precio; seleccionada / no seleccionada.
- Interruptor **"Agregar clases personalizadas"** → selector de cantidad (+/−) con precio unitario y paquetes por cantidad destacados ("Ahorra $X").
- **Resumen del mes:** paquete + personalizados = total en COP; nota "Pagas del 1 al 5 de cada mes".
- Casos: sin paquetes configurados para su nivel ("La academia aún no configuró tu plan. Escríbenos por WhatsApp"); no eligió paquete; error al guardar; éxito → instalar app.

### 3.4 Instalar la app y activar notificaciones

- Guía iPhone ("Compartir → Agregar a pantalla de inicio", con capturas ilustrativas) y Android ("Instalar app").
- Pedido de permiso de notificaciones con explicación ("Te avisamos de tus clases y pagos").
- Casos: permiso concedido (éxito); **permiso denegado** (cómo activarlo desde ajustes); navegador no compatible; "Ahora no" → recordatorio discreto en Inicio.

## 4. Deportista

### 4.1 Inicio

- Estado de la suscripción y periodo vigente.
- **Tarjeta de pago del mes** en cada estado: Pendiente (con días restantes hasta el 5), Vencido (después del 5), Por confirmar, Confirmado, **Rechazado** (motivo + "Subir de nuevo").
- Clases **compradas, tomadas y restantes** con barra de progreso.
- Próximas clases (grupales y personalizadas).
- Personalizados comprados sin agendar, con "Agendar clase" (ADR-0038).
- **"Cambios en tus clases"**: clases canceladas, su motivo y su reposición (ADR-0038).
- Vacíos: sin plan, sin próximas clases. Aviso si las notificaciones están desactivadas.

### 4.2 Mis clases

- Vista lista y vista semana; filtros: grupales, personalizadas.
- Detalle de clase: grupo o entrenador, fecha y hora; si una clase de grupo no se da, por qué y cuándo se repone (L76). Sin lugar (ADR-0036), y la asistencia todavía no se le muestra a la deportista.
- Vacío: "No tienes clases programadas".

### 4.3 Pagos

- **Mes actual:** total con desglose (paquete + personalizados), **llaves Bre-B activas** (una o varias, cada una con su etiqueta y, si lo tiene, su "Titular" con su propio botón de copiar, L60) con **ícono de copiar** al lado (al tocarlo: el ícono pasa a check y toast "Llave copiada"; ADR-0034), fecha límite, estado.
- **Subir comprobante:** cámara o archivo, con "Fecha del pago" y "Referencia de la transferencia" opcionales (L60) → vista previa → compresión → subida con progreso → éxito "Comprobante enviado. Queda Por confirmar".
  - Errores: formato no soportado, archivo muy pesado, falló la subida ("Reintentar"), sin conexión, ya existe un comprobante por confirmar.
  - Modal "¿Reemplazar comprobante?" si sube otro mientras está por confirmar.
- **Historial** por mes con badges de estado; vacío "Aún no tienes pagos".
- **Detalle de pago:** línea de tiempo de estados con fecha y hora, comprobante (o "Comprobante eliminado por antigüedad"), motivo del rechazo.

### 4.4 Mi plan

- Plan actual del mes.
- **Cambiar plan para el próximo mes:** mismo selector que el onboarding; aviso "Aplica desde el 1 de {mes}".
- Cambio programado visible con opción "Cancelar cambio" (modal de confirmación).
- Éxito: toast "Tu plan cambia el 1 de {mes}".

### 4.5 Mi cuenta

Módulo **"Mi cuenta"** (ADR-0035), igual para deportista, entrenador y admin:

- **Ver y editar** sus datos personales por secciones (identidad, contacto, acudiente y emergencia para deportistas, salud opcional), cada una con su formulario, "Guardar" y "Cancelar". Lo que registró la academia es de solo lectura, con "Cargado por el club"; en ADR-0035 está quién cambia qué (L89).
- **Foto de perfil:** cambiar (cámara o galería, recorte) y quitar (modal de confirmación).
- **Usuario y contraseña:** visibles como solo lectura con la nota "Tu usuario y contraseña los gestiona la academia" (ADR-0006, ADR-0007).
- **Notificaciones:** estado del permiso y "Activar".
- Casos: validación por campo, error del servidor, "¿Salir sin guardar?", éxito con toast "Datos actualizados"; si cambia la fecha de nacimiento y no coincide con la marca de menor, aviso "La academia revisará este cambio".

### 4.6 Documentos (ADR-0033)

- **"Mis documentos"**: lo que pide la academia, "Pendiente" o "Entregado", con cuántos faltan. Uno pendiente tiene "Subir"; uno entregado, su archivo (PDF o foto, tamaño, fecha) con "Ver", "Reemplazar" y "Eliminar". Uno que ya no se pide conserva su archivo, con "Ya no se pide" (L88).
- **Subir documento:** elegir PDF o foto para ese documento → compresión → progreso → éxito "Documento subido".
  - Errores: formato no soportado, archivo muy pesado, falló la subida ("Reintentar"), sin conexión.
  - Modal "¿Reemplazar documento?" si ese documento ya tiene un archivo.
- **Eliminar un documento propio** (ADR-0036): modal de confirmación ("¿Eliminar documento?") → toast de éxito "Documento eliminado"; error con "Reintentar".
- Vacío: "Nada por entregar".

## 5. Entrenador

### 5.1 Inicio

- Clases de hoy (hora, grupo, cantidad de deportistas) con botón "Tomar asistencia".
- Personalizados asignados hoy y próximos, y los cancelados con quién los canceló (ADR-0038, L90).
- Vacío: "No tienes clases hoy".

### 5.2 Tomar asistencia

- Lista del grupo: foto, nombre, presente / ausente; "Marcar todas presentes"; contador "12 de 15".
- **Sin conexión:** banner; cada marca queda **"Pendiente de sincronizar"**; al volver la red, "Sincronizando…" y luego "Sincronizado".
- **Conflicto:** "Otra persona cambió esta asistencia" (se muestra el valor final y quién lo cambió).
- Guardar: éxito (toast), error (reintentar), modal "¿Salir sin guardar?".
- Vacío: grupo sin deportistas.

### 5.3 Mis deportistas

- Lista con búsqueda y filtro por nivel, llamada al contacto de emergencia y la marca de una alerta de salud; ficha con emergencia, salud, grupos, asistencia y contacto (ADR-0036, L82).
- La salud la ve solo el entrenador de uno de sus grupos ese día; para cualquier otro, la deportista no existe.

### 5.5 Mi cuenta

Mismo módulo que 4.5, con nombres, documento, celular, foto y avisos (L89), y la misma tarjeta de "Mis documentos" de la deportista (L90). "Mis documentos" es el de 4.6, con la lista de los entrenadores (L88).

### 5.4 Agenda

- Semana con clases grupales y personalizadas, cierres, clases canceladas y reposiciones.
- **"Mis horas" (L76):** las horas que le asignó el admin, solo lectura.

## 6. Admin

### 6.1 Inicio

- Indicadores: pagos por confirmar, pagos vencidos, deportistas activas, clases de hoy.
- Alertas: fecha de nacimiento que no coincide con la marca de menor; deportistas sin plan; aceptaciones de términos pendientes.

### 6.2 Deportistas

- **Tabla/lista:** búsqueda, filtros (modalidad, nivel, estado de pago, activa/inactiva), orden, paginación; vacío y "sin resultados".
- **Crear deportista (formulario, ADR-0036):** obligatorios solo **primer nombre**, **primer apellido**, **tipo de documento** (select: CC · Cédula de ciudadanía, TI · Tarjeta de identidad, RC · Registro civil) y **número de documento**; segundo nombre y segundo apellido opcionales; error si ya existe ese tipo + número; marca **"Es adulta"** (por defecto no), disciplina, modalidad, nivel y **grupo** asignados por el admin, todos opcionales (L50, L59); la segunda modalidad se agrega después en la ficha.
  - Sección plegable opcional **"Datos adicionales (opcional)"** con lo que la academia ya tiene: fecha de nacimiento, celular, dirección, uno o dos acudientes y contacto de emergencia. No la salud, que espera la autorización (L92). La deportista los revisa y completa el resto en el onboarding.
  - Errores: campos obligatorios, documento ya registrado, formato de documento.
  - **Éxito: tarjeta de credenciales** con usuario generado y contraseña, botón copiar, aviso "Entrégalas a la deportista. No se volverán a mostrar."
- **Ficha de la deportista** con pestañas: Datos · Salud · Plan y nivel · Pagos · Asistencia · Personalizados · Documentos · Términos (versión, fecha, quién aceptó). Salud y Términos son solo de lectura, y con Datos dicen cuándo ella todavía no los completa (L92). En Datos, "Corregir" abre el contacto, los acudientes o el contacto de emergencia (L96).
  - **Cambiar nivel o modalidad:** modal con nivel actual → nuevo, confirmación y toast.
  - **Editar datos:** formulario con "¿Salir sin guardar?".
  - **Pestaña Documentos:** subir documento a la deportista, ver, **eliminar uno** (modal de confirmación) y **eliminar todos los de la deportista** (modal destructivo con confirmación escrita); éxito y error para cada acción.
- **Cambiar estado (ADR-0036):** acción "Pasar a Inactiva" (modal de confirmación con motivo obligatorio) y "Retirar" (modal destructivo con motivo obligatorio: "Se borrarán sus documentos de inmediato. Esta acción no se puede deshacer.", escribiendo "RETIRAR" para confirmar); éxito con el nuevo estado "Inactiva" o "Retirada". Al pasar a Inactiva los documentos se conservan; el admin puede eliminarlos desde la pestaña Documentos.

### 6.3 Entrenadores

- Lista, alta (mismos campos de nombre y documento; siempre adulto) con tarjeta de credenciales, ficha con grupos y personalizados asignados, dar de baja (modal destructivo), reactivar, y eliminar cuando no hay historial (ADR-0036).

### 6.4 Paquetes

- **Paquetes estándar:** lista por modalidad y nivel; crear/editar en sheet (nombre, modalidad, nivel (Prenivel, 1–5) o Recreativo, clases por mes, precio); borrar con modal ("Las deportistas con este plan…").
- **Personalizados:** precio unitario (inicia en $45.000) y paquetes por cantidad (X clases → precio, con ahorro calculado).
- Casos: precio inválido, paquete duplicado para el mismo nivel, borrar un paquete en uso (bloqueado con explicación), éxito con toast.

### 6.5 Grupos y horarios

- Grupos por disciplina, con uno o más niveles (ADR-0010, L84); días y horas; entrenador.
- **Vista semanal** de todos los grupos y personalizadas, con cierres, clases canceladas y reposiciones, semana por semana (L76).
- Casos: varios grupos a la misma hora en una sola tarjeta, sin advertencia de choque (L65), grupo sin entrenador, borrar grupo con deportistas (modal), éxito.
- **Horario de la academia (ADR-0038):** semana habitual con varias franjas por día, cierres y horas extra por fecha, próximos festivos para cerrar o no, y clases por reponer. Cada entrenador sigue estas horas por defecto (L81): su pantalla las muestra, y el admin le puede dar horas propias o sacarlo de las personalizadas.
- **Cambios que afectan clases:** modal con las clases afectadas y "¿Se reponen?" antes de confirmar.

### 6.6 Personalizados

- **Agendar (el admin por una deportista, o ella misma; ADR-0038):** deportista (solo con créditos disponibles, muestra cuántos), entrenador, fecha y hora, ofreciendo solo las libres.
- Lista de próximos y pasados; reprogramar y cancelar (modal).
- Casos: sin créditos, una hora que alguien más acaba de tomar, menos de 24 horas de anticipación (deportista), éxito.

### 6.7 Pagos

- **Bandeja** con las pestañas "Por confirmar", "Confirmados" y "Rechazados" (L61).
- **Visor del comprobante:** imagen con zoom o PDF, datos del pago (deportista, mes, monto esperado, fecha de envío, y la fecha del pago y la referencia cuando ella las escribió).
- **Confirmar** (modal de confirmación → toast) y **Rechazar** (motivo obligatorio, con opciones rápidas: monto incorrecto, ilegible, no llegó la transferencia, otro).
- **"Registrar pago manual"** (ADR-0037, L61), aquí y en la ficha de la deportista: advertencia de que no hay comprobante y motivo obligatorio.
- Filtros por mes y vencidos; historial de cada pago.
- Vacío: "No hay pagos por confirmar".

### 6.8 Documentos de todas las deportistas

- Dos listas, "Deportistas" y "Entrenadores", con **lo que pide la academia**: agregar, corregir el nombre, "Dejar de pedir" y "Volver a pedir", y cuántos entregaron cada uno (L88).
- Debajo, todos los archivos entregados con búsqueda (persona o documento) y fecha.
- **Eliminar todos los documentos de todas las deportistas:** modal destructivo que muestra la cantidad ("Se eliminarán 128 documentos de 42 deportistas. No se puede deshacer.") y pide escribir "ELIMINAR"; resultado (todo o nada, ADR-0033).

### 6.9 Asistencia

- Consultar y corregir por clase o por deportista; registro de quién cambió qué.

### 6.11 Mi cuenta

Mismo módulo que 4.5, con nombres, documento, celular, foto y avisos. El admin corrige sus propios nombres (L89).

### 6.10 Configuración

Parámetros configurables por el admin (ADR-0036; los valores de negocio son configuraciones, no código):

- **Último día para pagar:** día del mes (5 por defecto), desde el mes siguiente (L94).
- **Recordatorios de pago:** frecuencia en días y hora, después de la ventana de pago.
- **Recordatorio de clase:** anticipación (por defecto 1 hora).
- **Retención de comprobantes:** meses (por defecto 12); **límites de tamaño:** comprobantes 5 MB, documentos 10 MB (L57).
- **Asistencia:** días que tiene un entrenador para marcar una clase (por defecto 7, L67).
- **Personalizadas:** anticipación de los cambios de la deportista (de 24 a 72 horas, 24 por defecto; ADR-0038). La duración sigue en 60 minutos (L94).
- **Precio de clase personalizada:** precio de la clase individual (por defecto $45.000; mismo valor que 6.4).
- **Llaves Bre-B:** lista de llaves (etiqueta opcional + llave); **agregar** (formulario con validación de formato y llave duplicada) y **eliminar** una o varias (modal de confirmación); no se puede eliminar la última (mensaje explicativo); éxito y error. Inicial `@3232940600`.
- **Términos y política:** versión vigente, publicar nueva versión (modal: "Todas las usuarias deberán aceptarla de nuevo").
- Cada sección con guardar, éxito y error.

## 7. Componentes nuevos

- Diálogo, diálogo de confirmación y diálogo destructivo con confirmación escrita.
- Sheet (lateral en escritorio, inferior en móvil).
- Stepper de pasos.
- Subida de archivo con cámara, vista previa, progreso y error.
- Visor de imagen (zoom) y PDF.
- Selector de fecha y de hora.
- Calendario semanal.
- Tabla de datos con filtros, orden y paginación.
- Tarjetas de indicadores con barra de progreso.
- Selector de cantidad (+/−).
- Resumen de precio en COP.
- Badges de estado de pago: Pendiente, Vencido, Por confirmar, Confirmado, Rechazado (colores de éxito y advertencia con contraste AA).
- Línea de tiempo de estados.
- Avatar con foto e iniciales.
- Tarjeta de credenciales con copiar.
- Banner sin conexión e indicador de sincronización.
- Avisos de instalar la app y de activar notificaciones.
- Menú de usuario, tooltip, buscador, resumen de errores de formulario.

## 8. Vistas agregadas al alcance (ADR-0036)

- **Centro de notificaciones** (todos los roles; ADR-0039), se abre desde la campana del encabezado: lista de notificaciones leídas y no leídas, marcar como leída; vacío, cargando y error.
- **Visor del registro de auditoría** (admin): quién cambió qué y cuándo, con filtros por usuario, entidad y fecha; vacío, sin resultados y error.
- **Gestión de cuentas de admin** (admin): lista, alta con tarjeta de credenciales, dar de baja (modal de confirmación); errores de validación, éxito y error.
- **Historial de recordatorios enviados** (admin): recordatorios enviados por tipo, deportista y fecha con hasta dónde llegó cada uno ("Enviado", "Solo en la app", "No salió"); vacío y error.
- **Desbloquear cuenta** (admin): cuentas bloqueadas por intentos fallidos (ADR-0007) con "Desbloquear" (modal de confirmación); toast de éxito y error.
- **Reactivar deportista** (admin): desde "Retirada" o "Inactiva" (mostrando el motivo), modal de confirmación; toast de éxito y error.
- **Créditos de personalizados** (deportista): clases personalizadas compradas, agendadas, tomadas y restantes del mes; vacío ("sin créditos") y error.

## Pendiente de definir antes de diseñar

- **Tipos de los documentos que se suben**: cerrado, los decide el admin (ADR-0033, L88). Quién los sube ya está definido (ADR-0033); la deportista puede eliminar los suyos (ADR-0036).
