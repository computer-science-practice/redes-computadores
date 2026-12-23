---
title: 'Topic 1. What the Internet is'
description: Summary of topic 1 of Computer Networks for revision.
sidebar:
  label: '1. What the Internet is'
  order: 1
---

## The pieces

- [[internet|Internet]]: a network of networks. By its pieces, hosts, links, switches and providers; by what it offers, the infrastructure through which programs on different devices communicate.
- [[equipo-final|Hosts]] (end systems): at the edges, where programs run. Clients, which ask; servers, which provide.
- [[paquete|Packet]]: a chunk of the data with a header (destination, source, chunk number). The destination puts the packets together.
- [[conmutador-de-paquetes|Packet switches]]: forward packets from one link to another. Routers, between networks; switches, within a local network. Route: a packet's path.
- [[proveedor-de-internet|Internet service provider]] (ISP): gives devices access and runs its network; providers connect to one another.

## Protocols

- [[protocolo|Protocol]]: which messages, in what format, in what order, and what is done on sending, on receiving or when something happens.
- IP carries packets from one device to another; TCP makes sure data arrives complete and in order. Hence TCP/IP.
- [[rfc|RFC]]: numbered public IETF documents; never changed, replaced. The IEEE standardises local networks: 802.3 (Ethernet) and 802.11 (Wi-Fi).

## The network edge

- [[borde-de-la-red|Edge]]: hosts and access networks. Core: the mesh of routers between providers.
- [[red-de-acceso|Access network]]: from the device to the provider's edge router.
  - Fibre to the home (FTTH): the most common in Spain.
  - DSL: the telephone copper pair; further from the exchange, lower speed.
  - Cable: coaxial on the last stretch, shared among neighbours.
  - Ethernet: cable to a switch, in companies and universities.
  - Wi-Fi: radio to an access point; drops with distance and walls.
  - Mobile networks (4G, 5G) and satellite.
- The home router usually acts as router, switch and access point at once.

## Media and rate

- [[medios-fisicos|Physical media]]: guided (twisted pair, coaxial, optical fibre) and unguided (terrestrial radio, satellite).
  - Twisted pair with Ethernet: up to about 100 m. Fibre: light, very fast, kilometres, no electrical interference.
  - Geostationary satellite: about 36 000 km; almost a quarter of a second to go up and down.
- [[velocidad-de-transmision|Transmission rate]]: bit/s, with decimal prefixes (1 Mbit/s = 1 000 000 bit/s).
  - 1 byte = 8 bits: convert the size to bits before dividing.
  - Minimum time to send a file = size in bits / rate.
  - Asymmetric: different upload and download; for uploading, the upload rate counts.
  - 1 MiB = 1 048 576 bytes; 1 MB = 1 000 000 bytes.

## MAC addresses

- [[direccion-mac|MAC address]]: 48 bits, six bytes in hexadecimal; identifies an interface on its local network.
  - One per interface, not per device.
  - The first three bytes are the OUI, the manufacturer's.
  - Second digit 2, 6, A or E: address made up by the device; the OUI says nothing.
- To reach another network the IP address is needed, which changes with the network; the MAC does not.

## History

- [[arpanet|ARPANET]]: packet switching, funded by ARPA; four nodes in 1969.
- 1974, Cerf and Kahn: joining different networks (TCP and IP). 1 January 1983: ARPANET switches to TCP/IP.
- The nineties: the web (Berners-Lee, CERN) and the opening up to companies and homes.
