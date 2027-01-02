---
title: 'ADR-0013: Selección de plan por la deportista y asistencia'
description: La deportista elige su paquete mensual y sus clases personalizadas; entrenadores o el admin marcan la asistencia.
---

- **Estado**: Aceptado
- **Fecha**: 2026-12-26
- **Engram**: latinpro/payments
- **Log**: L13, L14, L57, L67, L68, L70, L73, L74, L93, L94

## Decisión

- La primera vez que ingresa, la deportista ve los paquetes configurados previamente por el admin y elige uno.
  Puede activar un toggle para agregar clases personalizadas y configurar la cantidad; el sistema le muestra el total de ese mes.
- Cada mes la deportista puede cambiar de plan y la cantidad de personalizadas, con efecto para el mes siguiente.
  La selección se mantiene de un mes a otro hasta que la cambie.
- El admin ve en su ficha ("Plan y nivel") el paquete que eligió y el cambio para el mes siguiente, sin poder cambiarlos (log L73).
- La asistencia la marca y la corrige un entrenador o el admin. Determina las clases tomadas y restantes
  (las clases sin usar se pierden al cerrar el mes, ADR-0009).

## Resuelto (log L14)

- (a) La deportista solo ve los paquetes de la modalidad y el nivel que le asignó el admin (los de ambas modalidades si tiene las dos).
- (b) Precio de personalizados, en palabras del dueño:

  > El administrador previamente va a configurar el valor de cada clase adicional de personalizados, además de crear los diferentes precios por X cantidades o llamados paquetes de clases, para que a la deportista le haga ir más económico.

  El admin define un precio unitario por clase personalizada adicional y tramos de precio por X cantidades (paquetes) más baratos por clase.
- (c) Las personalizadas compradas quedan como crédito del mes cuando el pago está confirmado; la deportista agenda su fecha y su hora, y el admin asigna el entrenador, según ADR-0038 (log L109). Hasta el log L74 las agendaba el admin.
- (d) Una cantidad que no coincide con ningún paquete activo cuesta el precio unitario × la cantidad; el precio del paquete aplica solo a su cantidad exacta (log L57, ADR-0037).
- (e) Al elegir, ve el precio por clase y los paquetes activos, cada uno con lo que ahorra, y escoge uno con un toque (log L93).
- (f) Su plan guarda la cantidad, no el paquete. Si el paquete se desactiva o cambia de precio, su cantidad se mantiene y el cobro siguiente usa los precios de ese día. "Mi plan" y su ficha muestran el total nuevo apenas es distinto del mes ya cobrado (log L93).

## Asistencia (log L67)

- La asistencia entra en el lanzamiento. Cada entrenador marca "Asiste" o "No asiste" a las deportistas de sus propios grupos; el admin puede hacerlo en cualquier grupo.
- Una clase se puede marcar desde su mismo día, nunca antes. El entrenador tiene 7 días, contando el de la clase (configuración `attendance_coach_days`, de 1 a 14 en "Configuración", ADR-0036); el admin no tiene límite.
- La lista trae a las deportistas que estaban en el grupo el día de la clase.
- El admin ve quién marcó o corrigió a cada deportista y cuándo. Borrar un grupo conserva su asistencia.
- En la ficha de la deportista, "Asistencias del mes" cuenta solo las clases ya marcadas, y "Clases tomadas" las que asistió de las que paga ese mes.
- En "Inicio" la deportista ve solo los totales de su mes: clases tomadas de las que paga y cuántas le quedan (log L68). Cuáles fueron y quién las marcó lo ven su entrenador y el admin.
- Una clase de grupo a la que falta gasta una de las que paga ese mes, igual que una personalizada (ADR-0037, log L70): "Inicio" la descuenta y dice a cuántas faltó. Una clase que nadie marcó no gasta nada hasta que alguien la marque.
