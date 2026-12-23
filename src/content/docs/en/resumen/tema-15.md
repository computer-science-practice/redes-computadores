---
title: 'Topic 15. Sockets in Java'
description: Summary of topic 15 of Computer Networks for revision.
sidebar:
  label: '15. Sockets in Java'
  order: 15
---

## Addresses and UDP

- [[inetaddress|InetAddress]]: `getByName` looks up with DNS; `UnknownHostException` if it does not exist; `"localhost"` is the machine itself.
- [[socket-udp-java|UDP socket]]: `DatagramSocket` (fixed port on the server, free on the client) and `DatagramPacket`; `send` and `receive` (waits).
- [[limites-del-datagrama|Datagram limits]]: it arrives whole or not at all; what does not fit in the buffer is lost; what was received is the first `getLength()` bytes.

## TCP

- [[serversocket|ServerSocket]]: listens; `accept()` waits and returns one `Socket` per client. `BindException` if the port is in use.
- [[socket-tcp-java|Socket]]: the constructor connects (`ConnectException` if nobody listens); input and output streams; closing = FIN.
- [[flujos|Streams]]: `BufferedReader.readLine()` (`null` if the other side closed) and `PrintWriter.println` (with `true`, it flushes).
- [[delimitar-mensajes|Message framing]]: TCP is a byte stream; separator, length first or closing. UDP does not need it.

## Waiting and errors

- [[llamada-bloqueante|Blocking]]: `receive`, `accept`, `new Socket`, `readLine`. Both sides reading at once: a hang.
- [[tiempo-de-espera|Timeout]]: `setSoTimeout(ms)` → `SocketTimeoutException`.
- [[servidor-concurrente|Concurrent server]]: one thread per client; a slow one does not delay the others.
- [[excepciones-de-red|Exceptions]]: `UnknownHostException`, `ConnectException`, `BindException`, `SocketTimeoutException` (all `IOException`).
- [[cliente-http-con-sockets|HTTP client]]: a hand-written request with `\r\n`, `Host` and a blank line; with `Connection: close`, read until `null`.
