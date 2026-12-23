---
title: 'Topic 22. Secure protocols: PGP, TLS and IPsec'
description: Summary of topic 22 of Computer Networks for revision.
sidebar:
  label: '22. Secure protocols'
  order: 22
---

## Layers

- [[seguridad-en-cada-capa|Security at each layer]]: PGP at the application (one message), TLS over TCP (one connection), IPsec at the network (all datagrams).

## Email

- [[pgp|PGP]]: signs with the sender's private key; encrypts message and signature with a session key; encrypts that key with the receiver's public key.
- [[red-de-confianza|Web of trust]]: users sign others' keys; no CA. With CAs: S/MIME.

## TLS

- [[handshake-tls|Handshake]]: ClientHello (algorithms, Diffie-Hellman, random number); ServerHello, certificate, signature, Finished; client's Finished. One RTT after TCP's.
- [[registros-tls|Records]]: up to 16 KB, authenticated encryption (AES-GCM), sequence number, own closing alert.
- [[secreto-hacia-adelante|Forward secrecy]]: fresh Diffie-Hellman for each connection; stealing the private key does not uncover the past.

## Network

- [[ipsec|IPsec]]: IKE agrees on the keys (one SA per direction); ESP encrypts and protects. Transport mode (the payload) or tunnel mode (the whole datagram inside another).
- [[vpn|VPN]]: encrypted tunnel across the Internet; site-to-site or remote access. Encrypts up to the gateway.
