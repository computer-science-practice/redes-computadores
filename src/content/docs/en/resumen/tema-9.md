---
title: 'Topic 9. Network applications'
description: Summary of topic 9 of Computer Networks for revision.
sidebar:
  label: '9. Network applications'
  order: 9
---

## Protocols and architectures

- Applications run on end devices; routers do not run them.
- [[protocolo-de-aplicacion|Application protocol]]: message types, fields, meaning and when to reply. Open (RFC) or proprietary.
- [[cliente-servidor|Client-server]]: always-on server with a known address; clients do not talk to each other. Data centres.
- [[p2p|P2P]]: peers ask and offer; scales by itself; hard to manage, peers come and go, NAT.

## Processes and sockets

- [[proceso|Process]]: running program. Client = the one that starts; server = the one that waits. Reached with IP + port.
- [[socket|Socket]]: boundary between application and transport. Create, bind to a port, send and receive, close. Only TCP or UDP is chosen.

## What it needs

- [[necesidades-de-una-aplicacion|Needs]]: losses, throughput (elastic ones use whatever there is), delay, security.
- [[tasa-de-transferencia|Throughput]]: set by the slowest link (bottleneck). Shared link: each gets its share. Time = size × 8 / rate.

## Transport and security

- [[eleccion-de-transporte|Choice]]: TCP if nothing can be lost; UDP if timing matters or messages are short. Neither guarantees speed or delay. QUIC: its own reliability over UDP.
- [[tls|TLS]]: encryption, integrity and authentication with a certificate, over TCP, in the application. HTTPS = HTTP over TLS, port 443.
