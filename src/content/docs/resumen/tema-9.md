---
title: 'Tema 9. Aplicaciones en red'
description: Resumen del tema 9 de Redes de Computadores para repasar.
sidebar:
  label: '9. Aplicaciones en red'
  order: 9
---

## Protocolos y arquitecturas

- Las aplicaciones corren en los equipos finales; los routers no las ejecutan.
- [[protocolo-de-aplicacion|Protocolo de aplicación]]: tipos de mensaje, campos, significado y cuándo responder. Abierto (RFC) o propio.
- [[cliente-servidor|Cliente-servidor]]: servidor siempre encendido y con dirección conocida; los clientes no hablan entre sí. Centros de datos.
- [[p2p|P2P]]: los pares piden y ofrecen; escala sola; difícil de gestionar, pares que entran y salen, NAT.

## Procesos y sockets

- [[proceso|Proceso]]: programa en marcha. Cliente = el que empieza; servidor = el que espera. Se llega con IP + puerto.
- [[socket|Socket]]: frontera entre aplicación y transporte. Crear, asociar a un puerto, enviar y recibir, cerrar. Solo se elige TCP o UDP.

## Qué necesita

- [[necesidades-de-una-aplicacion|Necesidades]]: pérdidas, tasa de transferencia (las elásticas usan la que haya), retardo, seguridad.
- [[tasa-de-transferencia|Tasa de transferencia]]: la marca el enlace más lento (cuello de botella). Enlace compartido: cada uno, su parte. Tiempo = tamaño × 8 / tasa.

## Transporte y seguridad

- [[eleccion-de-transporte|Elección]]: TCP si no se puede perder nada; UDP si importa el tiempo o los mensajes son cortos. Ninguno garantiza velocidad ni retardo. QUIC: fiabilidad propia sobre UDP.
- [[tls|TLS]]: cifrado, integridad y autenticación con certificado, sobre TCP, en la aplicación. HTTPS = HTTP sobre TLS, puerto 443.
