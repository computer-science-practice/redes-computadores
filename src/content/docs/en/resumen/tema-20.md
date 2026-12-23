---
title: 'Topic 20. Public-key cryptography'
description: Summary of topic 20 of Computer Networks for revision.
sidebar:
  label: '20. Public-key cryptography'
  order: 20
---

## Public key

- [[criptografia-de-clave-publica|Public key]]: one pair per person; encrypt with the receiver's public key and only their private key decrypts. *n* people, *n* pairs.
- [[aritmetica-modular|Modular arithmetic]]: *a* mod *n*, the remainder; reduced at each step.

## RSA

- [[rsa|RSA]]: *n* = *p* · *q*, *z* = (*p* − 1)(*q* − 1), *e* with no common divisors with *z*, (*e* · *d*) mod *z* = 1. Public (*n*, *e*), private (*n*, *d*). *c* = *m*<sup>*e*</sup> mod *n*; *m* = *c*<sup>*d*</sup> mod *n*.
- Example: *p* = 11, *q* = 13 → *n* = 143, *z* = 120, *e* = 7, *d* = 103; 9 → 48 → 9.
- [[seguridad-de-rsa|Security]]: factorising *n* is hard; *n* of 2048 bits or more. Slow. The keys work in both orders (signatures, topic 21).

## Agreeing on a key

- [[clave-de-sesion|Session key]]: a random AES key, sent with RSA; the rest, with AES.
- [[diffie-hellman|Diffie-Hellman]]: *A* = *g*<sup>*a*</sup> mod *p*, *B* = *g*<sup>*b*</sup> mod *p*; both compute *g*<sup>*ab*</sup> mod *p*. It does not authenticate: certificates are needed.
