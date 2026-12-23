---
title: 'Tema 12. DNS'
description: Resumen del tema 12 de Redes de Computadores para repasar.
sidebar:
  label: '12. DNS'
  order: 12
---

## Nombres y servidores

- [[nombre-de-dominio|Nombre de dominio]]: etiquetas separadas por puntos, de derecha (lo general) a izquierda. La última, el dominio de primer nivel (`.com`, `.es`).
- [[dns|DNS]]: base de datos repartida y su protocolo; UDP, puerto 53. Sin servidor central: fallos, carga, distancia, cambios.
- [[jerarquia-dns|Jerarquía]]: cada nivel sabe a quién preguntar en el de abajo.
  - [[servidor-raiz|Raíz]]: sabe quién lleva cada dominio de primer nivel; 13 nombres, más de mil copias.
  - [[servidor-tld|De primer nivel]]: sabe quién lleva cada dominio de dentro.
  - [[servidor-autoritativo|Autoritativo]]: tiene los datos de verdad del dominio; al menos dos.
- [[servidor-dns-local|Servidor local]]: pregunta en nombre de su red; cada equipo lo conoce por DHCP.

## Consultas y caché

- Sin caché: equipo → local → raíz → TLD → autoritativo → local → equipo: 8 mensajes. Tiempo: RTT al local + un RTT por cada servidor preguntado.
- [[consulta-recursiva|Recursiva]]: pide la respuesta final (equipo → local). [[consulta-iterativa|Iterativa]]: contesta lo que sabe o una referencia (local → raíz, TLD, autoritativo).
- [[cache-dns|Caché]]: cada respuesta se guarda su TTL en segundos. Con la respuesta guardada, 2 mensajes; con los servidores del dominio guardados, 4. Los cambios tardan hasta un TTL en verse.

## Registros

- [[registro-dns|Registro]]: nombre, tipo, valor, TTL.
- [[registro-a|A]] (IPv4) y AAAA (IPv6); varios A reparten la carga.
- [[registro-ns|NS]]: el autoritativo de un dominio; va con el A de ese servidor.
- [[registro-cname|CNAME]]: alias → nombre canónico; luego hay que buscar su A.
- [[registro-mx|MX]]: servidor de correo, con preferencia (primero el número más bajo); luego, su A.
- [[registro-ptr|PTR]]: dirección → nombre; 203.0.113.10 se busca como `10.113.0.203.in-addr.arpa`.
- [[mensaje-dns|Mensaje]]: cabecera (identificador de 16 bits, marcas), pregunta, respuestas, autoridad, adicional.
- [[alta-de-dominio|Alta de un dominio]]: con un registrador, que pone en el TLD los NS y sus A.
