---
title: 'Topic 7. NAT and IPv6'
description: Summary of topic 7 of Computer Networks for revision.
sidebar:
  label: '7. NAT and IPv6'
  order: 7
---

## Private addresses

- [[direcciones-privadas|Private]]: `10.0.0.0/8`, `172.16.0.0/12` (172.16 to 172.31) and `192.168.0.0/16`. Not announced on the Internet; anyone uses them inside.

## NAT

- [[puerto|Port]]: 16 bits (0 to 65,535) in the TCP or UDP header; says which program it is for. Source and destination.
- [[nat|NAT]]: going out, private source address and port → the router's public address and a port of its own. Coming back, the reverse.
- [[tabla-nat|NAT table]]: one row per connection, inside (address, port) ↔ outside port. Two devices with the same inside port get different outside ports.
- [[problemas-de-nat|Problems]]: cannot be reached from outside (port forwarding needed); touches ports, which belong to transport; makes it hard to connect two devices behind NAT. CGNAT: another NAT at the operator, with `100.64.0.0/10`.

## IPv6

- [[direccion-ipv6|IPv6 address]]: 128 bits, eight groups of four hexadecimal digits. Shortening: drop leading zeros in each group and, only once, `::` for a run of zero groups.
- `/64` subnets; autoconfiguration or DHCPv6.
- [[direcciones-ipv6-especiales|Special]]: `::1` the device itself; `::` no address; `fe80::/10` link-local; `2001:db8::/32` documentation; `2000::/3` global. No broadcast.
- [[cabecera-ipv6|Header]]: fixed 40 bytes. Version, traffic class, flow label, length, next header, hop limit, two addresses. No checksum or options; routers do not split datagrams.

## Coexistence

- [[doble-pila|Dual stack]]: both versions at once; IPv6 if the other end has it.
- [[tunel|Tunnel]]: IPv6 inside IPv4 between two routers; those in between only see IPv4.
- Translation (NAT64): from IPv6 to IPv4 at the border.
