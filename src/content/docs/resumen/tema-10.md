---
title: 'Tema 10. La web y HTTP'
description: Resumen del tema 10 de Redes de Computadores para repasar.
sidebar:
  label: '10. La web y HTTP'
  order: 10
---

## Páginas y HTTP

- Una página = un HTML + los objetos que cita. [[url|URL]]: esquema, servidor y ruta; sin puerto, 443 (`https`) u 80 (`http`).
- [[http|HTTP]]: cliente-servidor, sobre TCP o QUIC, **sin estado**.
- [[peticion-http|Petición]]: línea de petición (método, ruta, versión), cabeceras (`Host`…), línea en blanco, cuerpo.
- [[metodos-http|Métodos]]: `GET`, `POST` (datos en el cuerpo), `HEAD` (solo cabeceras), `PUT`, `DELETE`.
- [[respuesta-http|Respuesta]]: línea de estado, cabeceras (`Last-Modified`, `Content-Length`, `Content-Type`…), cuerpo.
- [[codigos-de-estado|Códigos]]: 2xx éxito (200), 3xx redirección (301, 304), 4xx cliente (400, 404), 5xx servidor (500, 503).

## Conexiones

- [[conexion-persistente|No persistente]]: 2 RTT por objeto. Persistente: 2 RTT el primero y 1 cada uno de los demás; con peticiones seguidas, todos en 1 RTT más.

## Recordar y ahorrar

- [[cookie|Cookies]]: `Set-Cookie` en la respuesta, `Cookie` en cada petición. Sesión, carrito, seguimiento.
- [[cache-web|Caché web]]: copias cerca del usuario; menos tiempo y menos tráfico al exterior. Tiempo medio = acierto × caché + fallo × origen.
- [[get-condicional|GET condicional]]: `If-Modified-Since` (o `If-None-Match` con `ETag`) → 304 sin cuerpo o 200 con el nuevo. `Cache-Control: max-age`.

## Versiones

- [[http2|HTTP/2]]: binario, flujos en una conexión TCP, cabeceras comprimidas, prioridades. Bloqueo en cabeza de cola por TCP.
- [[http3|HTTP/3]]: sobre QUIC (UDP). Pérdidas por flujo, conexión y cifrado en 1 RTT, sobrevive al cambio de red.
