---
title: 'Tema 3. Retardos y pérdidas'
description: Resumen del tema 3 de Redes de Computadores para repasar.
sidebar:
  label: '3. Retardos y pérdidas'
  order: 3
---

## Los cuatro retardos de cada salto

- [[retardo-de-procesado|Procesado]]: leer la cabecera, comprobarla y elegir el enlace. Microsegundos.
- [[retardo-de-cola|Cola]]: esperar en la cola de salida. Depende del tráfico de ese momento; cambia de un paquete a otro.
- [[retardo-de-transmision|Transmisión]]: L / R. Depende del tamaño y de la velocidad, no de la distancia.
- [[retardo-de-propagacion|Propagación]]: d / s. Fibra y cobre, unos 2 · 10⁸ m/s; aire, unos 3 · 10⁸ m/s. No depende del tamaño ni de la velocidad.
- [[retardo-nodal|Retardo nodal]] = procesado + cola + transmisión + propagación.
- Transmisión: sacar el paquete al enlace. Propagación: que cada bit llegue al otro lado. Más Mbit/s acortan la transmisión, no la propagación.

## Colas y pérdidas

- [[intensidad-de-trafico|Intensidad de tráfico]] = L · a / R.
  - Mucho menor que 1: casi sin cola.
  - Cerca de 1: colas largas y retardo de cola que crece muy deprisa.
  - Mayor que 1: la cola crece sin parar hasta llenarse.
- [[perdida-de-paquetes|Pérdida de paquetes]]: cola llena, paquete descartado. Crece con la intensidad. Una cola mayor pierde menos pero hace esperar más.

## De extremo a extremo

- [[retardo-de-extremo-a-extremo|Retardo de extremo a extremo]]: la suma de los retardos nodales de todos los saltos.
  - N enlaces iguales sin colas: N · (procesado + transmisión + propagación).
  - Enlaces distintos: cada uno con sus números.
- [[tiempo-de-ida-y-vuelta|Tiempo de ida y vuelta]] (RTT): ida, vuelta y respuesta. Lo mide ping. No es la propagación.

## Traceroute

- [[traceroute|Traceroute]] (`tracert`): routers hasta un destino y RTT a cada uno.
  - Envía tres paquetes con el contador de saltos a 1, luego a 2…; donde llega a cero, el router lo descarta y avisa con ICMP.
  - Un salto que sube mucho el RTT suele ser un enlace largo.
  - `* * *`: el router no avisa; si el siguiente contesta, los paquetes pasan.
  - Un RTT menor que el del salto anterior no quiere decir que esté más cerca.
