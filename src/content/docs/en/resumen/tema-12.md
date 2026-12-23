---
title: 'Topic 12. DNS'
description: Summary of topic 12 of Computer Networks for revision.
sidebar:
  label: '12. DNS'
  order: 12
---

## Names and servers

- [[nombre-de-dominio|Domain name]]: labels separated by dots, from right (general) to left. The last one, the top-level domain (`.com`, `.es`).
- [[dns|DNS]]: a spread-out database and its protocol; UDP, port 53. No central server: failures, load, distance, changes.
- [[jerarquia-dns|Hierarchy]]: each level knows whom to ask in the one below.
  - [[servidor-raiz|Root]]: knows who handles each top-level domain; 13 names, more than a thousand copies.
  - [[servidor-tld|Top-level]]: knows who handles each domain inside.
  - [[servidor-autoritativo|Authoritative]]: holds the domain's real data; at least two.
- [[servidor-dns-local|Local server]]: asks on behalf of its network; each host learns it through DHCP.

## Queries and cache

- No cache: host → local → root → TLD → authoritative → local → host: 8 messages. Time: RTT to the local server + one RTT per server asked.
- [[consulta-recursiva|Recursive]]: asks for the final answer (host → local). [[consulta-iterativa|Iterative]]: answers what it knows or a referral (local → root, TLD, authoritative).
- [[cache-dns|Cache]]: each answer is kept for its TTL in seconds. With the answer stored, 2 messages; with the domain's servers stored, 4. Changes take up to one TTL to show.

## Records

- [[registro-dns|Record]]: name, type, value, TTL.
- [[registro-a|A]] (IPv4) and AAAA (IPv6); several A records spread the load.
- [[registro-ns|NS]]: a domain's authoritative server; it comes with that server's A.
- [[registro-cname|CNAME]]: alias → canonical name; its A must then be looked up.
- [[registro-mx|MX]]: mail server, with preference (lowest number first); then, its A.
- [[registro-ptr|PTR]]: address → name; 203.0.113.10 is looked up as `10.113.0.203.in-addr.arpa`.
- [[mensaje-dns|Message]]: header (16-bit identifier, flags), question, answers, authority, additional.
- [[alta-de-dominio|Registering a domain]]: with a registrar, which puts the NS and their A in the TLD.
