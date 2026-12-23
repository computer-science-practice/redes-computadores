---
title: 'Topic 8. The transport layer'
description: Summary of topic 8 of Computer Networks for revision.
sidebar:
  label: '8. The transport layer'
  order: 8
---

## What it does

- [[servicio-de-transporte|Transport service]]: between programs on two devices; only at the ends. It can add reliability and order; not guaranteed delay or speed.

## Ports

- [[multiplexacion|Multiplexing]]: the sender puts ports on each program's data. Demultiplexing: the receiver delivers by destination port.
- [[puertos-conocidos|Well-known ports]]: 0–1023 (22 SSH, 25 SMTP, 53 DNS, 80 HTTP, 443 HTTPS). 1024–49,151 registered; 49,152–65,535 dynamic, for the client.
- [[identificador-de-conexion|Connection identifier]]: TCP, four values (source and destination IP and port). UDP, only destination IP and port.

## UDP

- [[udp|UDP]]: no connection, no reliability, no order, no throttling. Advantages: no wait, no state, small header, free pace. DNS, DHCP, video calls, games.
- [[cabecera-udp|Header]]: 8 bytes. Ports, length (with header) and checksum.
- [[suma-de-comprobacion|Checksum]]: add 16-bit words, the carry comes back on the right, invert. The receiver, adding everything, must get `ffff`.

## TCP

- [[tcp|TCP]]: connection, reliable in-order byte stream, both directions. Flow control (receiver, window) and congestion control (network).
- [[cabecera-tcp|Header]]: 20 bytes without options (up to 60). Ports, sequence, ack, length (in 4-byte words), flags (SYN, ACK, FIN, RST), window, checksum, urgent, options.
- [[numero-de-secuencia|Sequence and ack]]: bytes are numbered. Sequence = first byte; ack = next expected, cumulative.
- [[retransmision|Retransmission]]: timer somewhat longer than the RTT; three duplicate acks, repeat without waiting.

## Opening and closing

- [[establecimiento-en-tres-pasos|Three-way handshake]]: SYN (x) → SYN-ACK (y, ack x + 1) → ACK (ack y + 1, already with data). One RTT.
- [[mss|MSS]]: maximum data per segment. MTU 1500 − 20 − 20 = 1460.
- [[cierre-de-conexion|Closing]]: FIN and ACK in each direction (four segments). RST cuts off at once.
