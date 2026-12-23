---
title: 'Tema 22. Protocolos seguros: PGP, TLS e IPsec'
description: Resumen del tema 22 de Redes de Computadores para repasar.
sidebar:
  label: '22. Protocolos seguros'
  order: 22
---

## Capas

- [[seguridad-en-cada-capa|Seguridad en cada capa]]: PGP en la aplicación (un mensaje), TLS sobre TCP (una conexión), IPsec en la red (todos los datagramas).

## Correo

- [[pgp|PGP]]: firma con la privada del emisor; cifra mensaje y firma con una clave de sesión; cifra esa clave con la pública del receptor.
- [[red-de-confianza|Red de confianza]]: los usuarios firman las claves de otros; sin CA. Con CA: S/MIME.

## TLS

- [[handshake-tls|Negociación]]: ClientHello (algoritmos, Diffie-Hellman, número al azar); ServerHello, certificado, firma, Finished; Finished del cliente. Un RTT tras el de TCP.
- [[registros-tls|Registros]]: hasta 16 KB, cifrado autenticado (AES-GCM), número de secuencia, cierre propio.
- [[secreto-hacia-adelante|Secreto hacia adelante]]: Diffie-Hellman nuevo en cada conexión; robar la privada no descubre el pasado.

## Red

- [[ipsec|IPsec]]: IKE acuerda las claves (una SA por sentido); ESP cifra y protege. Modo transporte (la carga útil) o túnel (el datagrama entero dentro de otro).
- [[vpn|VPN]]: túnel cifrado por Internet; de sitio a sitio o de acceso remoto. Cifra hasta la pasarela.
