---
title: 'Topic 21. Integrity and authentication'
description: Summary of topic 21 of Computer Networks for revision.
sidebar:
  label: '21. Integrity and authentication'
  order: 21
---

## Integrity

- [[funcion-hash|Hash function]]: fixed size; one-way; collision-resistant; a tiny change changes everything. SHA-256, SHA-3; MD5 and SHA-1, broken.
- [[mac|MAC]]: H(*m* + *s*) with a shared key; HMAC. Integrity and origin, between the two.

## Signatures

- [[firma-digital|Digital signature]]: the digest encrypted with the private key; checked with the public key. Example: private (55, 27), digest 13 → signature 7; 7³ mod 55 = 13.
- [[no-repudio|Non-repudiation]]: the signature proves to anyone who signed; a MAC does not.

## Certificates

- [[certificado|Certificate]]: name + public key + issuer + validity, signed by the issuer. X.509.
- [[autoridad-de-certificacion|Certification authority]]: root CA in the browser → intermediate CA → server. Revocation.

## Authentication

- [[ataque-de-repeticion|Replay]]: recording and resending a good message, even if encrypted.
- [[nonce|Nonce]]: random challenge, encrypted or signed response; a recorded response is no good for another nonce.
