---
title: 'Tema 4. Capas y encapsulado'
description: Resumen del tema 4 de Redes de Computadores para repasar.
sidebar:
  label: '4. Capas y encapsulado'
  order: 4
---

## Por qué en capas

- [[arquitectura-en-capas|Arquitectura en capas]]: cada capa ofrece un servicio a la de encima y usa el de la de debajo.
  - Sus protocolos hablan con la misma capa del otro equipo.
  - Ventaja: una capa se cambia sin tocar las demás. Precio: cabeceras en cada capa y trabajos repetidos.

## La pila de Internet

- [[pila-de-internet|Pila de Internet]]: cinco capas. Algunos textos juntan enlace y física y cuentan cuatro.

| Capa | Qué hace | Protocolos | Unidad |
|---|---|---|---|
| [[capa-de-aplicacion\|Aplicación]] | Los programas y lo que se dicen | HTTP, SMTP, DNS | [[mensaje\|Mensaje]] |
| [[capa-de-transporte\|Transporte]] | De programa a programa, entre equipos finales; puertos | TCP (todo y en orden), UDP (solo envía) | [[segmento\|Segmento]] |
| [[capa-de-red\|Red]] | De equipo a equipo, por routers; direcciones IP | IP, ICMP | [[datagrama\|Datagrama]] |
| [[capa-de-enlace\|Enlace]] | De un equipo al siguiente; direcciones MAC | Ethernet, Wi-Fi | [[trama\|Trama]] |
| [[capa-fisica\|Física]] | Los bits por el medio | Uno por medio | Bits |

## El modelo OSI

- [[modelo-osi|Modelo OSI]]: siete capas, ISO, 1984. Física, enlace de datos, red, transporte, sesión, presentación, aplicación.
  - Presentación (formato, compresión, cifrado) y sesión (organizar el diálogo): en Internet, dentro de la aplicación.
  - Se usan sus números: "capa 2", "capa 3", "capa 7".

## Encapsulado

- [[encapsulado|Encapsulado]]: al bajar, cada capa pone su cabecera delante de su carga útil; al subir, cada una quita la suya. Cada paquete es una PDU.
- La trama lleva además una cola con un código para detectar errores. La capa física no añade cabecera.

## Qué capas tiene cada equipo

- Equipo final: las cinco. Router: física, enlace y red. Switch: física y enlace.
- En cada salto, el router hace una trama nueva: las direcciones MAC cambian; las IP, no.

## Cuánto ocupan las cabeceras

- [[sobrecarga-de-cabeceras|Sobrecarga de las cabeceras]]: eficiencia = datos / (datos + cabeceras).
- Sin opciones: TCP 20 bytes, UDP 8, IPv4 20, Ethernet 18 (14 de cabecera y 4 de cola). Carga útil de Ethernet: hasta 1500.
- 1460 bytes por TCP en Ethernet: 1518 bytes, 96,18 %. 50 bytes por UDP: 96 bytes, 52,08 %.
