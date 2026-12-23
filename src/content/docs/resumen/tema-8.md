---
title: 'Tema 8. La capa de transporte'
description: Resumen del tema 8 de Redes de Computadores para repasar.
sidebar:
  label: '8. La capa de transporte'
  order: 8
---

## Qué hace

- [[servicio-de-transporte|Servicio de transporte]]: entre programas de dos equipos; solo en los extremos. Puede añadir fiabilidad y orden; no retardo ni velocidad garantizados.

## Puertos

- [[multiplexacion|Multiplexación]]: el emisor pone puertos a los datos de cada programa. Demultiplexación: el receptor entrega por el puerto de destino.
- [[puertos-conocidos|Puertos conocidos]]: 0–1023 (22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 443 HTTPS). 1024–49 151 registrados; 49 152–65 535 dinámicos, para el cliente.
- [[identificador-de-conexion|Identificador de conexión]]: TCP, cuatro valores (IP y puerto de origen y de destino). UDP, solo IP y puerto de destino.

## UDP

- [[udp|UDP]]: sin conexión, sin fiabilidad, sin orden, sin freno. Ventajas: sin espera, sin estado, cabecera pequeña, ritmo libre. DNS, DHCP, videollamadas, juegos.
- [[cabecera-udp|Cabecera]]: 8 bytes. Puertos, longitud (con cabecera) y suma de comprobación.
- [[suma-de-comprobacion|Suma de comprobación]]: sumar palabras de 16 bits, el acarreo vuelve por la derecha, invertir. El receptor, con todo, debe obtener `ffff`.

## TCP

- [[tcp|TCP]]: conexión, flujo de bytes fiable y en orden, en los dos sentidos. Control de flujo (receptor, ventana) y de congestión (red).
- [[cabecera-tcp|Cabecera]]: 20 bytes sin opciones (hasta 60). Puertos, secuencia, acuse, longitud (en palabras de 4 bytes), indicadores (SYN, ACK, FIN, RST), ventana, suma, urgentes, opciones.
- [[numero-de-secuencia|Secuencia y acuse]]: se numeran bytes. Secuencia = primer byte; acuse = siguiente esperado, acumulativo.
- [[retransmision|Retransmisión]]: temporizador algo mayor que el RTT; tres acuses repetidos, se repite sin esperar.

## Abrir y cerrar

- [[establecimiento-en-tres-pasos|Tres pasos]]: SYN (x) → SYN-ACK (y, acuse x + 1) → ACK (acuse y + 1, ya con datos). Un RTT.
- [[mss|MSS]]: máximo de datos por segmento. MTU 1500 − 20 − 20 = 1460.
- [[cierre-de-conexion|Cierre]]: FIN y ACK en cada sentido (cuatro segmentos). RST corta de golpe.
