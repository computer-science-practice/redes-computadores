---
title: 'Topic 19. Threats and encryption'
description: Summary of topic 19 of Computer Networks for revision.
sidebar:
  label: '19. Threats and encryption'
  order: 19
---

## Security and attacks

- [[propiedades-de-seguridad|Properties]]: confidentiality, integrity, authentication, availability.
- [[malware|Malware]]: virus (attaches to a file), worm (spreads by itself), Trojan (looks useful), ransomware (encrypts and demands payment), spyware (spies).
- [[botnet|Botnet]]: infected machines controlled remotely.
- [[denegacion-de-servicio|Denial of service]]: exploiting a flaw, flooding the link, exhausting connections (SYN flood). DDoS: from many machines.
- [[escuchas|Eavesdropping]]: capturing packets; passive, almost undetectable. Defence: encryption.
- [[suplantacion|Spoofing]]: fake source IP, fake sender, fake DNS. Defence: authentication.
- [[intermediario|Man-in-the-middle]]: the intruder in between; encrypting is not enough without authenticating.

## Encryption

- [[cifrado|Encryption]]: plaintext, ciphertext, algorithm and key. Kerckhoffs: the only secret, the key.
- [[ataques-al-cifrado|Attacks]]: ciphertext only, known or chosen plaintext; brute force: 2<sup>*n*</sup> keys, on average half.
- [[cifrado-cesar|Caesar]]: shift by *k*; 25 useful keys.
- [[cifrado-monoalfabetico|Monoalphabetic]]: one table; 26! keys, but each letter always the same.
- [[analisis-de-frecuencias|Frequency analysis]]: the most common ciphertext letter is probably E or A.
- [[cifrado-polialfabetico|Polyalphabetic]] (Vigenère): one shift per key letter, which repeats.

## Symmetric

- [[cifrado-simetrico|Symmetric]]: the same key to encrypt and decrypt; fast, but the key must be distributed; *n*(*n* − 1)/2 keys for *n* people.
- [[cifrado-por-bloques|Block]]: fixed blocks, rounds of substitution and permutation, padding at the end.
- [[aes|DES and AES]]: DES, 56-bit key, broken; AES, 128-bit blocks and 128, 192 or 256-bit keys. One more bit, double the time.
- [[modo-ecb|ECB]]: equal blocks, equal ciphertexts.
- [[cbc|CBC]]: c<sub>i</sub> = E(m<sub>i</sub> ⊕ c<sub>i−1</sub>), with a random IV sent unencrypted.
