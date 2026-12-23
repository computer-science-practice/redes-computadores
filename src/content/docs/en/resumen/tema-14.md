---
title: 'Topic 14. Communication paradigms and data encoding'
description: Summary of topic 14 of Computer Networks for revision.
sidebar:
  label: '14. Paradigms and encoding'
  order: 14
---

## Paradigms

- [[paso-de-mensajes|Message passing]]: send and receive (sockets). Synchronous or asynchronous; receiving, blocking.
- [[cola-de-mensajes|Message queue]]: send to a queue; the receiver takes in order; if it is off, they wait; each message, to a single receiver.
- [[memoria-compartida|Shared memory]]: a common data space; tuple space (searched by content). Consistency is hard.
- [[invocacion-remota|Remote invocation]]: calling a function on another machine; request-reply underneath.
- [[publicacion-suscripcion|Publish-subscribe]]: publish on a topic; the broker forwards to subscribers. They do not know each other.
- [[eventos|Events]]: a change is announced and those interested react.
- [[acoplamiento|Coupling]]: in space (knows the other?) and in time (at once?). Sockets and remote invocation, coupled; queues and tuples, not.

## Encoding

- [[orden-de-bytes|Byte order]]: big-endian (most significant first, network order) and little-endian. 40 → `00 00 00 28` / `28 00 00 00`.
- [[serializacion|Serialisation]]: data ↔ bytes with an agreed format; text or binary; with or without names and types.
- [[xml|XML]]: text with tags; well-formed (one root, properly nested); schemas.
- [[json|JSON]]: text; objects `{}`, lists `[]`, names in double quotes; no comments or trailing commas.
- [[xdr|XDR]]: binary without names; big-endian; multiples of 4 bytes; text = length + characters + padding.
- [[asn1|ASN.1]]: describes structures; BER/DER as TLV (`02` integer, `01` boolean, `0C` text, `30` sequence).
