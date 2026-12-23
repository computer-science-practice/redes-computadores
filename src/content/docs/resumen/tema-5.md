---
title: 'Tema 5. La capa de red y el router'
description: Resumen del tema 5 de Redes de Computadores para repasar.
sidebar:
  label: '5. La capa de red y el router'
  order: 5
---

## Reenvío y encaminamiento

- [[reenvio|Reenvío]]: cada datagrama, a su enlace de salida según la tabla. Local, nanosegundos.
- [[encaminamiento|Encaminamiento]]: calcular los caminos y rellenar las tablas. Toda la red, segundos; se repite si cambia algo.
- [[plano-de-datos|Plano de datos]]: hace el reenvío. [[plano-de-control|Plano de control]]: hace el encaminamiento, en cada router o en un controlador (SDN).

## Qué promete IP

- [[modelo-de-servicio|Modelo de servicio]] de IP: mejor esfuerzo. Sin garantía de entrega, de orden, de retardo ni de velocidad.
- Ventajas: routers sencillos, cualquier red se puede unir, lo demás se añade en los extremos (TCP).

## Cómo es un router por dentro

- [[partes-del-router|Partes]]: puertos de entrada (buscan en la tabla), entramado de conmutación, puertos de salida (con la cola) y procesador de encaminamiento.
- Las colas, sobre todo a la salida: retardo de cola y, si se llenan, pérdidas.

## La tabla de reenvío

- [[prefijo|Prefijo]]: direcciones que empiezan por los mismos bits. `10.20.0.0/16` = las que empiezan por `10.20.`. `0.0.0.0/0` = todas.
- [[tabla-de-reenvio|Tabla de reenvío]]: una fila por prefijo, con su enlace. `0.0.0.0/0`, la ruta por defecto.
- [[prefijo-mas-largo|Prefijo más largo]]: si encajan varios, gana el que encaja con más bits. El orden de las filas no importa.

## Quién sale antes

- [[planificacion-de-colas|Planificación de colas]]: elige el siguiente cuando el enlace queda libre; no interrumpe al que sale.
- [[fifo|FIFO]]: por orden de llegada.
- [[cola-de-prioridad|Prioridad]]: primero la clase más alta con algo esperando; las bajas, solo si las altas están vacías.
- [[turno-rotatorio|Turno rotatorio]]: las clases se turnan; una vacía se salta.
- [[cola-equitativa-ponderada|Cola equitativa ponderada]] (WFQ): cada clase con tráfico, R · wᵢ / (suma de los pesos de las que tienen tráfico).
