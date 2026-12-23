---
title: 'Tema 7. NAT e IPv6'
description: Resumen del tema 7 de Redes de Computadores para repasar.
sidebar:
  label: '7. NAT e IPv6'
  order: 7
---

## Direcciones privadas

- [[direcciones-privadas|Privadas]]: `10.0.0.0/8`, `172.16.0.0/12` (172.16 a 172.31) y `192.168.0.0/16`. No se anuncian en Internet; cualquiera las usa dentro.

## NAT

- [[puerto|Puerto]]: 16 bits (0 a 65 535) en la cabecera de TCP o UDP; dice a qué programa va. Origen y destino.
- [[nat|NAT]]: al salir, dirección y puerto de origen privados → dirección pública del router y un puerto suyo. Al volver, al revés.
- [[tabla-nat|Tabla NAT]]: una fila por conexión, dentro (dirección, puerto) ↔ puerto de fuera. Dos equipos con el mismo puerto de dentro reciben puertos de fuera distintos.
- [[problemas-de-nat|Problemas]]: desde fuera no se llega (hace falta reenvío de puertos); toca puertos, que son de transporte; dificulta conectar dos equipos tras NAT. CGNAT: otro NAT en el operador, con `100.64.0.0/10`.

## IPv6

- [[direccion-ipv6|Dirección IPv6]]: 128 bits, ocho grupos de cuatro cifras hexadecimales. Abreviar: quitar ceros de la izquierda en cada grupo y, una sola vez, `::` por una serie de grupos a cero.
- Subredes de `/64`; autoconfiguración o DHCPv6.
- [[direcciones-ipv6-especiales|Especiales]]: `::1` propio equipo; `::` sin dirección; `fe80::/10` enlace local; `2001:db8::/32` documentación; `2000::/3` globales. Sin difusión.
- [[cabecera-ipv6|Cabecera]]: 40 bytes fijos. Versión, clase de tráfico, etiqueta de flujo, longitud, siguiente cabecera, límite de saltos, dos direcciones. Sin suma de comprobación ni opciones; los routers no parten datagramas.

## Convivencia

- [[doble-pila|Doble pila]]: las dos versiones a la vez; IPv6 si el otro extremo la tiene.
- [[tunel|Túnel]]: IPv6 dentro de IPv4 entre dos routers; los de en medio solo ven IPv4.
- Traducción (NAT64): de IPv6 a IPv4 en la frontera.
