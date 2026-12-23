---
title: 'Topic 5. The network layer and the router'
description: Summary of topic 5 of Computer Networks for revision.
sidebar:
  label: '5. The network layer and the router'
  order: 5
---

## Forwarding and routing

- [[reenvio|Forwarding]]: each datagram to its outgoing link according to the table. Local, nanoseconds.
- [[encaminamiento|Routing]]: computing the paths and filling in the tables. Network-wide, seconds; repeated when something changes.
- [[plano-de-datos|Data plane]]: does the forwarding. [[plano-de-control|Control plane]]: does the routing, in each router or in a controller (SDN).

## What IP promises

- IP's [[modelo-de-servicio|service model]]: best effort. No guarantee of delivery, order, delay or rate.
- Advantages: simple routers, any network can join, the rest is added at the edges (TCP).

## What a router looks like inside

- [[partes-del-router|Parts]]: input ports (they look up the table), switching fabric, output ports (with the queue) and routing processor.
- Queues, mostly at the output: queuing delay and, if they fill up, losses.

## The forwarding table

- [[prefijo|Prefix]]: addresses starting with the same bits. `10.20.0.0/16` = those starting with `10.20.`. `0.0.0.0/0` = all.
- [[tabla-de-reenvio|Forwarding table]]: one row per prefix, with its link. `0.0.0.0/0`, the default route.
- [[prefijo-mas-largo|Longest prefix]]: if several match, the one matching more bits wins. The order of the rows does not matter.

## Who goes first

- [[planificacion-de-colas|Queue scheduling]]: chooses the next one when the link is free; it does not interrupt the one leaving.
- [[fifo|FIFO]]: in order of arrival.
- [[cola-de-prioridad|Priority]]: first the highest class with something waiting; low ones only if the high ones are empty.
- [[turno-rotatorio|Round robin]]: classes take turns; an empty one is skipped.
- [[cola-equitativa-ponderada|Weighted fair queuing]] (WFQ): each class with traffic, R · wᵢ / (sum of the weights of those with traffic).
