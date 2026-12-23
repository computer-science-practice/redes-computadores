---
title: 'Tema 20. Criptografía de clave pública'
description: Resumen del tema 20 de Redes de Computadores para repasar.
sidebar:
  label: '20. Criptografía de clave pública'
  order: 20
---

## Clave pública

- [[criptografia-de-clave-publica|Clave pública]]: un par por persona; se cifra con la pública del receptor y solo su privada descifra. *n* personas, *n* pares.
- [[aritmetica-modular|Aritmética modular]]: *a* mod *n*, el resto; se reduce en cada paso.

## RSA

- [[rsa|RSA]]: *n* = *p* · *q*, *z* = (*p* − 1)(*q* − 1), *e* sin divisores comunes con *z*, (*e* · *d*) mod *z* = 1. Pública (*n*, *e*), privada (*n*, *d*). *c* = *m*<sup>*e*</sup> mod *n*; *m* = *c*<sup>*d*</sup> mod *n*.
- Ejemplo: *p* = 11, *q* = 13 → *n* = 143, *z* = 120, *e* = 7, *d* = 103; 9 → 48 → 9.
- [[seguridad-de-rsa|Seguridad]]: factorizar *n* es difícil; *n* de 2048 bits o más. Lento. Las claves funcionan en los dos órdenes (firmas, tema 21).

## Acordar una clave

- [[clave-de-sesion|Clave de sesión]]: clave AES al azar, enviada con RSA; el resto, con AES.
- [[diffie-hellman|Diffie-Hellman]]: *A* = *g*<sup>*a*</sup> mod *p*, *B* = *g*<sup>*b*</sup> mod *p*; los dos calculan *g*<sup>*ab*</sup> mod *p*. No autentica: hacen falta certificados.
