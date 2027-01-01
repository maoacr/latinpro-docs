---
title: 'ADR-0039: Avisos y Web Push'
description: La base de datos escribe un aviso por cada cambio y recordatorio; cada quien lee los suyos en el centro de notificaciones, y el celular muestra casi todo, sin abrir la app.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-30
- **Engram**: latinpro/notices-web-push
- **Log**: L77, L78, L79, L91, L98, L102

## Contexto

El ADR-0010 eligió Web Push para los recordatorios de clase, el ADR-0012 y el ADR-0036 agregaron los recordatorios de pago, el centro de
notificaciones y el historial de lo enviado, y con el ADR-0038 las deportistas y los entrenadores solo leían una clase cancelada dentro de
la app. Muchas deportistas son menores, y cualquiera que esté cerca de un celular puede leer su pantalla bloqueada.

## Decisión

### A quién se le avisa qué

| Aviso | Quién lo recibe | Cuándo |
| --- | --- | --- |
| Clase cancelada, retomada o repuesta | Las deportistas del grupo y su entrenador | De inmediato |
| Personalizada agendada, cambiada o cancelada | La deportista y el entrenador | De inmediato |
| Recordatorio de clase | La deportista | 1 hora antes (ajuste `class_reminder_lead_minutes`) |
| Pago pendiente, con todos los meses que debe | La deportista | Desde el día 6, cada 2 días a las 9:00, hasta que suba el comprobante (ajustes `payment_reminder_every_days` y `payment_reminder_hour`) |
| Pago confirmado o comprobante rechazado | La deportista | De inmediato |
| Comprobante nuevo | Los admins | De inmediato |
| Se pide un documento (ADR-0033) | Las deportistas, o los entrenadores, a quienes les falta entregarlo | 5 minutos después del último cambio |
| Días u horas nuevas de un grupo | Quien está en el grupo o entra después, y su entrenador | 5 minutos después del último cambio |
| Un precio nuevo cambia lo que paga (ADR-0009) | Las deportistas a las que les cambia el próximo total | 5 minutos después del último cambio |
| La academia pide otro acudiente principal (ADR-0021) | La deportista | 5 minutos después |

- A nadie se le avisa de lo que hizo ella misma.
- Un cierre de varios días es un solo aviso con todas sus clases, no uno por clase.
- **Los cuatro últimos esperan 5 minutos** antes de salir al celular, porque un admin casi nunca cambia una sola cosa (L91, L98, L102). Lo que cambie mientras tanto va en el mismo aviso, y lo que se deshace sale de él. El centro de notificaciones lo tiene de inmediato.
- **Un documento solicitado:** corregir su nombre no le avisa a nadie y corrige el aviso ya escrito. "Volver a pedir" solo le avisa a quien no lo ha entregado, y a nadie que ya recibió ese aviso en el último día. Quien se registra o vuelve después no recibe avisos viejos.
- **Un horario:** no cuentan el nombre, los niveles ni el entrenador del grupo, y tampoco un grupo nuevo.
- **Un precio nuevo (L98):** compara el total del mes, antes y después, con su plan del próximo mes, sin importar qué lo movió: su paquete mensual, el precio por clase personalizada o un paquete de personalizadas. Con el mismo total no hay aviso, y si vuelve al precio de antes sin haber salido, tampoco. Si ella cambia su plan mientras tanto, el aviso se quita, porque "Mi plan" le muestra el total nuevo apenas lo guarda. A quien ya tiene un cobro del próximo mes se le dice el mes siguiente a ese. A una deportista que no está activa no se le avisa, tampoco cuando vuelve.
- **Otro acudiente principal (L102):** el aviso abre la pantalla donde acepta el nuevo acudiente. Se quita cuando acepta o cuando el admin cancela el cambio, y a nadie le llega uno de cómo terminó.
- El admin elige los tres tiempos de los recordatorios en "Configuración".

### Qué dice cada lugar

- **Celular:** lo necesario para saber de qué se trata sin abrir la app (L78). Una clase de grupo lleva su grupo, día, hora, motivo y si se repone; un cierre de varios días, sus fechas y grupos; una personalizada, su día y hora, su motivo cuando la cancela la academia y, para la deportista, el entrenador; un pago, su mes.
- **Motivos en el celular:** solo los de la lista del ADR-0038, el nombre de un festivo y los que escribe la app misma. De un motivo escrito a mano, el aviso dice que está en la app (L79).
- **Un horario nuevo** lleva el grupo, sus días y horas, y los de antes (L91).
- **Un precio nuevo** lleva desde qué día, y que el valor está en "Mi plan" (L98). "Notificaciones" tiene el total nuevo y el de antes, y abre "Mi plan".
- **Otro acudiente principal** dice que la academia pidió el cambio y que falta que el nuevo acudiente acepte, y nunca quién es (L102).
- **Nunca en el celular:** el nombre de un acudiente, el nombre de un documento solicitado, que el admin escribe a mano (dice cuántos son, L91), el nombre de una deportista, un valor, ni el motivo de un comprobante rechazado.
- Los días van con su fecha, porque el aviso se puede leer al día siguiente. Solo el recordatorio de una clase del mismo día dice "hoy".
- **Centro de notificaciones:** todo, solo para ella. La base de datos le entrega a cada persona únicamente sus avisos.
- **Historial del admin** ("Configuración › Recordatorios"): solo los recordatorios de clase y de pago, con hasta dónde llegó cada uno: "Enviado", "Solo en la app" (sin celular activado) o "No salió".

### Cómo se activan

- Cada dispositivo lo activa su dueña, con un toque. El navegador pide el permiso, y la app nunca lo pide por su cuenta.
- A la deportista se le ofrece como último paso del primer ingreso, y puede omitirlo. Todos pueden hacerlo después en "Notificaciones"; "Inicio" lo recuerda hasta que lo active u oculte la nota.
- **iPhone y iPad** solo reciben avisos desde la app instalada (iOS 16.4 o posterior), así que la app muestra cómo instalarla.
- Cerrar sesión detiene los avisos de ese dispositivo. Vuelven solo cuando entra la misma persona, porque un celular puede ser compartido.

### Cómo se envían

- El aviso se escribe en la misma transacción que el cambio: sin cambio no hay aviso, y al revés.
- Una tarea de pg_cron, cada minuto, escribe los recordatorios que ya tocan y, solo cuando algo espera, llama a la app (`/api/avisos`) con el secreto compartido (ADR-0028). La app los envía con el estándar Web Push y devuelve el resultado.
- La app le da a la base de datos su dirección y el secreto cuando se activa un dispositivo o se envía un comprobante (ADR-0028), y Supabase Vault los guarda cifrados. Nadie los copia a mano.
- Si el servicio está ocupado se intenta de nuevo, hasta tres veces. Un dispositivo que ya no existe se olvida. Un aviso de más de 12 horas ya no se envía al celular, y un recordatorio de clase nunca llega después de que la clase empieza.
- La app envía solo a los servicios push de los navegadores (Google, Apple, Mozilla y Microsoft). El texto viaja cifrado hasta el dispositivo.

## Consecuencias

- "Enviado" quiere decir que el servicio push recibió el aviso. Ningún servicio informa si el celular lo mostró o si ella lo leyó.
- Las previews no tienen llaves para enviar, así que los avisos al celular funcionan solo en producción. El centro de notificaciones funciona en todas partes.
- El entrenador no recibe recordatorio de clase: el ADR-0010 los tiene para las deportistas. Un artboard dibuja uno para él.
- Cambiar el entrenador de un grupo no envía aviso, salvo que también cambie su horario.
- Los avisos todavía no se borran solos.
- Los tutores no tienen cuenta (ADR-0006): leen lo que llega al celular donde está la cuenta de la deportista.
- La campana al lado del avatar no está en los artboards, que dibujan el centro y no cómo llegar a él.
