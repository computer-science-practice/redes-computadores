---
title: 'Tema 1. Qué es Internet'
description: Resumen del tema 1 de Redes de Computadores para repasar.
sidebar:
  label: '1. Qué es Internet'
  order: 1
---

## Las piezas

- [[internet|Internet]]: una red de redes. Por sus piezas, equipos, enlaces, conmutadores y proveedores; por lo que ofrece, la infraestructura con que se comunican los programas de equipos distintos.
- [[equipo-final|Equipos finales]] (hosts): en los extremos, donde se ejecutan los programas. Clientes, que piden; servidores, que dan.
- [[paquete|Paquete]]: un trozo de los datos con una cabecera (destino, origen, número de trozo). El destino junta los paquetes.
- [[conmutador-de-paquetes|Conmutadores de paquetes]]: reenvían paquetes de un enlace a otro. Routers, entre redes; switches, dentro de una red local. Ruta: el camino de un paquete.
- [[proveedor-de-internet|Proveedor de Internet]] (ISP): da acceso a los equipos y gestiona su red; los proveedores se conectan entre sí.

## Protocolos

- [[protocolo|Protocolo]]: qué mensajes, con qué formato, en qué orden, y qué se hace al enviar, al recibir o cuando pasa algo.
- IP lleva los paquetes de un equipo a otro; TCP cuida de que los datos lleguen enteros y en orden. De ahí TCP/IP.
- [[rfc|RFC]]: documentos numerados y públicos del IETF; no se cambian, se sustituyen. El IEEE normaliza las redes locales: 802.3 (Ethernet) y 802.11 (Wi-Fi).

## El borde de la red

- [[borde-de-la-red|Borde]]: equipos finales y redes de acceso. Núcleo: la malla de routers entre proveedores.
- [[red-de-acceso|Red de acceso]]: del equipo al router de acceso del proveedor.
  - Fibra hasta el hogar (FTTH): la más común en España.
  - DSL: par de cobre del teléfono; más lejos de la central, menos velocidad.
  - Cable: coaxial en el último tramo, compartido entre vecinos.
  - Ethernet: cable hasta un switch, en empresas y universidades.
  - Wi-Fi: radio hasta un punto de acceso; baja con la distancia y las paredes.
  - Redes móviles (4G, 5G) y satélite.
- El router de casa suele hacer de router, switch y punto de acceso a la vez.

## Medios y velocidad

- [[medios-fisicos|Medios físicos]]: guiados (par trenzado, coaxial, fibra óptica) y no guiados (radio terrestre, satélite).
  - Par trenzado con Ethernet: hasta unos 100 m. Fibra: luz, muy rápida, kilómetros, sin interferencias eléctricas.
  - Satélite geoestacionario: unos 36 000 km; casi un cuarto de segundo en subir y bajar.
- [[velocidad-de-transmision|Velocidad de transmisión]]: bit/s, con prefijos decimales (1 Mbit/s = 1 000 000 bit/s).
  - 1 byte = 8 bits: pasa el tamaño a bits antes de dividir.
  - Tiempo mínimo para enviar un archivo = tamaño en bits / velocidad.
  - Asimétrica: subida y bajada distintas; para subir, cuenta la de subida.
  - 1 MiB = 1 048 576 bytes; 1 MB = 1 000 000 bytes.

## Direcciones MAC

- [[direccion-mac|Dirección MAC]]: 48 bits, seis bytes en hexadecimal; identifica una interfaz en su red local.
  - Una por interfaz, no por equipo.
  - Los tres primeros bytes son el OUI, del fabricante.
  - Segundo dígito 2, 6, A o E: dirección inventada por el equipo; el OUI no dice nada.
- Para llegar a otra red hace falta la dirección IP, que cambia con la red; la MAC no.

## Historia

- [[arpanet|ARPANET]]: conmutación de paquetes, financiada por ARPA; cuatro nodos en 1969.
- 1974, Cerf y Kahn: unir redes distintas (TCP e IP). 1 de enero de 1983: ARPANET pasa a TCP/IP.
- Años noventa: la web (Berners-Lee, CERN) y la apertura a empresas y hogares.
