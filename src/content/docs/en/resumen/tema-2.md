---
title: 'Topic 2. The network core'
description: Summary of topic 2 of Computer Networks for revision.
sidebar:
  label: '2. The network core'
  order: 2
---

## The core

- [[nucleo-de-la-red|Network core]]: the mesh of routers and links that joins access networks, within each provider and between providers.
- Two ways to cross it: packet switching and circuit switching.

## Packet switching

- [[conmutacion-de-paquetes|Packet switching]]: each packet travels on its own, with no reservations; it uses the link at its full rate.
  - Link busy: the packet waits in a queue. Queue full: it is dropped.
  - The router chooses the outgoing link with its forwarding table (topic 5).
- [[almacenamiento-y-reenvio|Store-and-forward]]: the router receives the whole packet before forwarding it.
  - One link: L / R. N links: N · L / R, not counting other waits.
  - Count links, not routers: two routers in between make three links.

## Circuit switching

- [[conmutacion-de-circuitos|Circuit switching]]: a circuit is established by reserving part of each link for the whole communication.
  - Guaranteed rate, no queues or losses.
  - You wait for the setup; the reservation is kept in the silences; if there is no room left, busy.
- [[multiplexacion-por-frecuencia|FDM]]: each circuit, its frequency band, all the time.
- [[multiplexacion-por-tiempo|TDM]]: frames divided into slots; each circuit, its slot in every frame. With n slots, R / n per circuit.
- Time of a transfer over a circuit = setup + size in bits / (R / n).

## Packets versus circuits

- [[multiplexacion-estadistica|Statistical multiplexing]]: the link is shared on demand. As hardly anyone sends all the time, many more users fit than with circuits.
- Advantages of packets: better use of links, simplicity, alternative paths if a router fails.
- Drawback: nothing guaranteed; with heavy traffic, queues, delays and losses.

## A network of networks

- [[jerarquia-de-proveedores|Provider hierarchy]]: access, regional and tier 1.
  - The customer pays the provider above to carry its traffic; tier-1 providers pay nobody.
  - Multi-homing: connecting to several providers. Point of presence (PoP): where customers connect.
  - Large content companies have their own networks that reach access providers.
- [[punto-de-intercambio|Exchange point]] (IXP): a building with switches where many networks connect. Peering: exchange between equals without payment.
