---
title: 'Tema 15. Sockets en Java'
description: Resumen del tema 15 de Redes de Computadores para repasar.
sidebar:
  label: '15. Sockets en Java'
  order: 15
---

## Direcciones y UDP

- [[inetaddress|InetAddress]]: `getByName` busca con DNS; `UnknownHostException` si no existe; `"localhost"` es el propio equipo.
- [[socket-udp-java|Socket UDP]]: `DatagramSocket` (puerto fijo en el servidor, libre en el cliente) y `DatagramPacket`; `send` y `receive` (espera).
- [[limites-del-datagrama|Límites del datagrama]]: llega entero o no llega; lo que no cabe en el búfer se pierde; lo recibido son los `getLength()` primeros bytes.

## TCP

- [[serversocket|ServerSocket]]: escucha; `accept()` espera y devuelve un `Socket` por cliente. `BindException` si el puerto está en uso.
- [[socket-tcp-java|Socket]]: el constructor conecta (`ConnectException` si nadie escucha); flujos de entrada y salida; cerrar = FIN.
- [[flujos|Flujos]]: `BufferedReader.readLine()` (`null` si el otro cerró) y `PrintWriter.println` (con `true`, vacía el búfer).
- [[delimitar-mensajes|Delimitar mensajes]]: TCP es un flujo de bytes; separador, longitud delante o cerrar. UDP no lo necesita.

## Esperas y errores

- [[llamada-bloqueante|Bloqueantes]]: `receive`, `accept`, `new Socket`, `readLine`. Dos lados leyendo a la vez: cuelgue.
- [[tiempo-de-espera|Tiempo de espera]]: `setSoTimeout(ms)` → `SocketTimeoutException`.
- [[servidor-concurrente|Servidor concurrente]]: un hilo por cliente; uno lento no retrasa a los demás.
- [[excepciones-de-red|Excepciones]]: `UnknownHostException`, `ConnectException`, `BindException`, `SocketTimeoutException` (todas `IOException`).
- [[cliente-http-con-sockets|Cliente HTTP]]: petición a mano con `\r\n`, `Host` y línea en blanco; con `Connection: close`, leer hasta `null`.
