---
title: 'Topic 10. The web and HTTP'
description: Summary of topic 10 of Computer Networks for revision.
sidebar:
  label: '10. The web and HTTP'
  order: 10
---

## Pages and HTTP

- A page = an HTML + the objects it references. [[url|URL]]: scheme, server and path; with no port, 443 (`https`) or 80 (`http`).
- [[http|HTTP]]: client-server, over TCP or QUIC, **stateless**.
- [[peticion-http|Request]]: request line (method, path, version), headers (`Host`…), blank line, body.
- [[metodos-http|Methods]]: `GET`, `POST` (data in the body), `HEAD` (headers only), `PUT`, `DELETE`.
- [[respuesta-http|Response]]: status line, headers (`Last-Modified`, `Content-Length`, `Content-Type`…), body.
- [[codigos-de-estado|Codes]]: 2xx success (200), 3xx redirection (301, 304), 4xx client (400, 404), 5xx server (500, 503).

## Connections

- [[conexion-persistente|Non-persistent]]: 2 RTT per object. Persistent: 2 RTT for the first and 1 for each of the rest; with back-to-back requests, all in 1 more RTT.

## Remembering and saving

- [[cookie|Cookies]]: `Set-Cookie` in the response, `Cookie` on each request. Session, basket, tracking.
- [[cache-web|Web cache]]: copies near the user; less time and less outbound traffic. Average time = hit × cache + miss × origin.
- [[get-condicional|Conditional GET]]: `If-Modified-Since` (or `If-None-Match` with `ETag`) → 304 with no body or 200 with the new one. `Cache-Control: max-age`.

## Versions

- [[http2|HTTP/2]]: binary, streams over one TCP connection, compressed headers, priorities. Head-of-line blocking from TCP.
- [[http3|HTTP/3]]: over QUIC (UDP). Per-stream losses, connection and encryption in 1 RTT, survives a network change.
