---
title: 'Tema 14. Paradigmas de comunicación y codificación de datos'
description: Resumen del tema 14 de Redes de Computadores para repasar.
sidebar:
  label: '14. Paradigmas y codificación'
  order: 14
---

## Paradigmas

- [[paso-de-mensajes|Paso de mensajes]]: enviar y recibir (sockets). Síncrono o asíncrono; recibir, bloqueante.
- [[cola-de-mensajes|Cola de mensajes]]: se envía a una cola; el receptor saca en orden; si está apagado, esperan; cada mensaje, a un solo receptor.
- [[memoria-compartida|Memoria compartida]]: espacio de datos común; espacio de tuplas (se busca por contenido). Coherencia difícil.
- [[invocacion-remota|Invocación remota]]: llamar a una función de otro equipo; petición-respuesta por debajo.
- [[publicacion-suscripcion|Publicación-suscripción]]: se publica en un tema; el intermediario reenvía a los suscritos. No se conocen.
- [[eventos|Eventos]]: se avisa de un cambio y los interesados reaccionan.
- [[acoplamiento|Acoplamiento]]: en el espacio (¿conoce al otro?) y en el tiempo (¿a la vez?). Sockets e invocación remota, acoplados; colas y tuplas, no.

## Codificación

- [[orden-de-bytes|Orden de bytes]]: big-endian (el más significativo primero, el orden de red) y little-endian. 40 → `00 00 00 28` / `28 00 00 00`.
- [[serializacion|Serialización]]: datos ↔ bytes con un formato acordado; texto o binario; con o sin nombres y tipos.
- [[xml|XML]]: texto con etiquetas; bien formado (una raíz, bien anidado); esquemas.
- [[json|JSON]]: texto; objetos `{}`, listas `[]`, nombres con comillas dobles; sin comentarios ni comas finales.
- [[xdr|XDR]]: binario sin nombres; big-endian; múltiplos de 4 bytes; texto = longitud + caracteres + relleno.
- [[asn1|ASN.1]]: describe estructuras; BER/DER en TLV (`02` entero, `01` booleano, `0C` texto, `30` secuencia).
