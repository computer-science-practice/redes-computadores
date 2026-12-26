---
title: 'Topic 4. Layers and encapsulation'
description: Summary of topic 4 of Computer Networks for revision.
sidebar:
  label: '4. Layers and encapsulation'
  order: 4
---

## Why layers

- [[arquitectura-en-capas|Layered architecture]]: each layer offers a service to the layer above and uses the one below.
  - Its protocols talk to the same layer on the other machine.
  - Advantage: one layer can change without touching the others. Price: headers at each layer and repeated jobs.

## The Internet stack

- [[pila-de-internet|Internet stack]]: five layers. Some texts merge link and physical and count four.

| Layer | What it does | Protocols | Unit |
|---|---|---|---|
| [[capa-de-aplicacion\|Application]] | The programs and what they say | HTTP, SMTP, DNS | [[mensaje\|Message]] |
| [[capa-de-transporte\|Transport]] | Program to program, between end systems; ports | TCP (everything, in order), UDP (just sends) | [[segmento\|Segment]] |
| [[capa-de-red\|Network]] | Machine to machine, through routers; IP addresses | IP, ICMP | [[datagrama\|Datagram]] |
| [[capa-de-enlace\|Link]] | From one machine to the next; MAC addresses | Ethernet, Wi-Fi | [[trama\|Frame]] |
| [[capa-fisica\|Physical]] | The bits over the medium | One per medium | Bits |

## The OSI model

- [[modelo-osi|OSI model]]: seven layers, ISO, 1984. Physical, data link, network, transport, session, presentation, application.
  - Presentation (format, compression, encryption) and session (organising the dialogue): on the Internet, inside the application.
  - Its numbers are used: "layer 2", "layer 3", "layer 7".

## Encapsulation

- [[encapsulado|Encapsulation]]: going down, each layer puts its header in front of its payload; going up, each removes its own. Each packet is a PDU.
- The frame also carries a trailer with a code to detect errors. The physical layer adds no header.

## Which layers each machine has

- End system: all five. Router: physical, link and network. Switch: physical and link.
- At each hop, the router builds a new frame: MAC addresses change; IP addresses do not.

## How much space headers take

- [[sobrecarga-de-cabeceras|Header overhead]]: efficiency = data / (data + headers).
- Without options: TCP 20 bytes, UDP 8, IPv4 20, Ethernet 18 (14 of header and 4 of trailer). Ethernet payload: up to 1500.
- 1460 bytes over TCP on Ethernet: 1518 bytes, 96,18 %. 50 bytes over UDP: 96 bytes, 52,08 %.
