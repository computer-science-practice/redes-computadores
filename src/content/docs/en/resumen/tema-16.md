---
title: 'Topic 16. Remote invocation'
description: Summary of topic 16 of Computer Networks for revision.
sidebar:
  label: '16. Remote invocation'
  order: 16
---

## RPC

- [[rpc|RPC]]: calling a function on another machine as if it were local; request-reply underneath; the client, blocked.
- [[representantes|Stubs]]: the client's (stub) serialises, sends and waits; the server's (skeleton) deserialises and calls. Generated from the interface.
- [[interfaz-remota|Interface]]: in an IDL; the only thing client and server share.
- [[local-frente-a-remota|Local versus remote]]: at least one RTT; parameters by value; partial failures.

## Failures

- [[semanticas-de-invocacion|Semantics]]: maybe (0 or 1), at least once (1 or more), at most once (0 or 1, with identifier and stored replies). Exactly once cannot be guaranteed.
- [[idempotente|Idempotent]]: repeating it changes nothing more. "At least once" is enough; otherwise, "at most once".

## Objects and names

- [[objeto-remoto|Remote object]]: remote reference (machine, port, object). RMI: interface extending `Remote`, `RemoteException`.
- [[servicio-de-nombres|Naming service]]: name → address; the server registers, the client looks up. DNS; `rmiregistry` (1099).
- [[servicio-de-localizacion|Location]]: where it is now; directory: search by attributes.

## REST

- [[rest|REST]]: resources with URLs; HTTP methods (`GET`, `POST`, `PUT`, `DELETE`); JSON; stateless; caching. `GET`, `PUT` and `DELETE` are idempotent; `POST` is not.
