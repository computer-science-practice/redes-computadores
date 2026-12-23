---
title: 'Tema 16. Invocación remota'
description: Resumen del tema 16 de Redes de Computadores para repasar.
sidebar:
  label: '16. Invocación remota'
  order: 16
---

## RPC

- [[rpc|RPC]]: llamar a una función de otro equipo como si fuera local; petición-respuesta por debajo; el cliente, bloqueado.
- [[representantes|Representantes]]: el del cliente (stub) serializa, envía y espera; el del servidor (skeleton) deserializa y llama. Los genera la interfaz.
- [[interfaz-remota|Interfaz]]: en un IDL; lo único que comparten cliente y servidor.
- [[local-frente-a-remota|Local frente a remota]]: al menos un RTT; parámetros por valor; fallos a medias.

## Fallos

- [[semanticas-de-invocacion|Semánticas]]: quizá (0 o 1), al menos una vez (1 o más), como mucho una vez (0 o 1, con identificador y respuestas guardadas). Exactamente una vez, imposible de garantizar.
- [[idempotente|Idempotente]]: repetirla no cambia más. Basta "al menos una vez"; si no, "como mucho una vez".

## Objetos y nombres

- [[objeto-remoto|Objeto remoto]]: referencia remota (equipo, puerto, objeto). RMI: interfaz que hereda de `Remote`, `RemoteException`.
- [[servicio-de-nombres|Servicio de nombres]]: nombre → dirección; el servidor se registra, el cliente busca. DNS; `rmiregistry` (1099).
- [[servicio-de-localizacion|Localización]]: dónde está ahora; directorio: buscar por atributos.

## REST

- [[rest|REST]]: recursos con URL; métodos de HTTP (`GET`, `POST`, `PUT`, `DELETE`); JSON; sin estado; caché. `GET`, `PUT` y `DELETE` son idempotentes; `POST`, no.
