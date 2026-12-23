---
title: 'Tema 6. Direcciones IPv4'
description: Resumen del tema 6 de Redes de Computadores para repasar.
sidebar:
  label: '6. Direcciones IPv4'
  order: 6
---

## Direcciones de interfaz

- [[interfaz|Interfaz]]: la conexión de un equipo con un enlace. Un router tiene una por enlace.
- [[direccion-ip|Dirección IP]]: 32 bits por interfaz, en decimal con puntos (cuatro bytes de 0 a 255). A binario, restando 128, 64, 32, 16, 8, 4, 2, 1.

## Subredes y máscaras

- [[subred|Subred]]: interfaces que se llegan sin router. Parte de red común (primeros bits) y parte de equipo distinta.
- [[cidr|CIDR]]: `a.b.c.d/x`, x bits de red, cualquier número de 0 a 32.
- [[mascara|Máscara]]: unos en la parte de red, ceros en la de equipo. `/24` = `255.255.255.0`, `/26` = `255.255.255.192`, `/28` = `255.255.255.240`.
- [[direccion-de-red|Dirección de red]]: parte de equipo a cero, la primera. [[direccion-de-difusion|Difusión]]: parte de equipo a uno, la última. Ninguna se asigna.
- Con h bits de equipo: 2ʰ direcciones y 2ʰ − 2 interfaces. Un `/26` empieza cada 64 y tiene 62.
- [[puerta-de-enlace|Puerta de enlace]]: la interfaz del router en la subred; recibe lo que va fuera de ella.

## De dónde salen los bloques

- [[clases-de-direcciones|Clases]] (hasta 1993): A (0–127, /8), B (128–191, /16), C (192–223, /24). Desperdiciaban direcciones; CIDR acabó con ellas.
- [[registro-regional|Registros regionales]]: la IANA da bloques a RIPE NCC, ARIN, LACNIC, APNIC y AFRINIC; estos, a proveedores; los proveedores, a clientes. IPv4 se agotó en la década de 2010.
- [[agregacion-de-rutas|Agregación]]: un prefijo corto anuncia muchos bloques de dentro. Un bloque que se va se anuncia aparte y gana por prefijo más largo.
- [[direcciones-especiales|Especiales]]: `127.0.0.0/8` el propio equipo; `255.255.255.255` difusión local; `0.0.0.0` sin dirección; `169.254.0.0/16` sin DHCP; tres `/24` de documentación.

## DHCP

- [[dhcp|DHCP]]: dirección, máscara, puerta de enlace y DNS, sobre UDP.
- Cuatro mensajes: descubrimiento (de `0.0.0.0` a `255.255.255.255`), oferta, petición (por difusión) y confirmación. La dirección se usa tras la confirmación.
- Concesión por un tiempo; se renueva antes de que acabe.
