---
title: 'Topic 6. IPv4 addresses'
description: Summary of topic 6 of Computer Networks for revision.
sidebar:
  label: '6. IPv4 addresses'
  order: 6
---

## Interface addresses

- [[interfaz|Interface]]: a device's connection to a link. A router has one per link.
- [[direccion-ip|IP address]]: 32 bits per interface, in dotted decimal (four bytes from 0 to 255). To binary, subtracting 128, 64, 32, 16, 8, 4, 2, 1.

## Subnets and masks

- [[subred|Subnet]]: interfaces that reach one another without a router. Common network part (first bits) and different host part.
- [[cidr|CIDR]]: `a.b.c.d/x`, x network bits, any number from 0 to 32.
- [[mascara|Mask]]: ones in the network part, zeros in the host part. `/24` = `255.255.255.0`, `/26` = `255.255.255.192`, `/28` = `255.255.255.240`.
- [[direccion-de-red|Network address]]: host part set to zero, the first. [[direccion-de-difusion|Broadcast]]: host part set to one, the last. Neither is assigned.
- With h host bits: 2ʰ addresses and 2ʰ − 2 interfaces. A `/26` starts every 64 and has 62.
- [[puerta-de-enlace|Default gateway]]: the router's interface in the subnet; it receives what goes outside it.

## Where blocks come from

- [[clases-de-direcciones|Classes]] (until 1993): A (0–127, /8), B (128–191, /16), C (192–223, /24). They wasted addresses; CIDR ended them.
- [[registro-regional|Regional registries]]: IANA gives blocks to RIPE NCC, ARIN, LACNIC, APNIC and AFRINIC; these, to providers; providers, to customers. IPv4 ran out in the 2010s.
- [[agregacion-de-rutas|Aggregation]]: a short prefix announces many blocks inside it. A block that leaves is announced separately and wins by longest prefix.
- [[direcciones-especiales|Special]]: `127.0.0.0/8` the device itself; `255.255.255.255` local broadcast; `0.0.0.0` no address; `169.254.0.0/16` no DHCP; three documentation `/24`s.

## DHCP

- [[dhcp|DHCP]]: address, mask, gateway and DNS, over UDP.
- Four messages: discover (from `0.0.0.0` to `255.255.255.255`), offer, request (by broadcast) and acknowledgement. The address is used after the acknowledgement.
- Lease for a time; renewed before it ends.
