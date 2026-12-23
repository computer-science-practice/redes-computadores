---
title: 'Topic 3. Delay and loss'
description: Summary of topic 3 of Computer Networks for revision.
sidebar:
  label: '3. Delay and loss'
  order: 3
---

## The four delays of each hop

- [[retardo-de-procesado|Processing]]: reading the header, checking it and choosing the link. Microseconds.
- [[retardo-de-cola|Queuing]]: waiting in the outgoing queue. It depends on the traffic at that moment; it changes from one packet to another.
- [[retardo-de-transmision|Transmission]]: L / R. It depends on size and rate, not on distance.
- [[retardo-de-propagacion|Propagation]]: d / s. Fibre and copper, about 2 · 10⁸ m/s; air, about 3 · 10⁸ m/s. It does not depend on size or rate.
- [[retardo-nodal|Nodal delay]] = processing + queuing + transmission + propagation.
- Transmission: pushing the packet onto the link. Propagation: each bit reaching the other side. More Mbit/s shorten transmission, not propagation.

## Queues and losses

- [[intensidad-de-trafico|Traffic intensity]] = L · a / R.
  - Much less than 1: hardly any queue.
  - Close to 1: long queues and a queuing delay that grows very fast.
  - Greater than 1: the queue grows without stopping until it is full.
- [[perdida-de-paquetes|Packet loss]]: full queue, packet dropped. It grows with intensity. A larger queue loses less but makes packets wait longer.

## End to end

- [[retardo-de-extremo-a-extremo|End-to-end delay]]: the sum of the nodal delays of every hop.
  - N identical links with no queues: N · (processing + transmission + propagation).
  - Different links: each with its own numbers.
- [[tiempo-de-ida-y-vuelta|Round-trip time]] (RTT): going, coming back and answering. Ping measures it. It is not propagation.

## Traceroute

- [[traceroute|Traceroute]] (`tracert`): the routers to a destination and the RTT to each.
  - It sends three packets with the hop counter at 1, then at 2…; where it reaches zero, the router drops it and warns with ICMP.
  - A hop that raises the RTT a lot is usually a long link.
  - `* * *`: the router does not warn; if the next one answers, packets go through.
  - An RTT lower than the previous hop's does not mean it is closer.
