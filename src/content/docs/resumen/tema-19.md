---
title: 'Tema 19. Amenazas y cifrado'
description: Resumen del tema 19 de Redes de Computadores para repasar.
sidebar:
  label: '19. Amenazas y cifrado'
  order: 19
---

## Seguridad y ataques

- [[propiedades-de-seguridad|Propiedades]]: confidencialidad, integridad, autenticación, disponibilidad.
- [[malware|Malware]]: virus (se pega a un archivo), gusano (se extiende solo), troyano (parece útil), ransomware (cifra y pide un pago), spyware (espía).
- [[botnet|Botnet]]: equipos infectados controlados de lejos.
- [[denegacion-de-servicio|Denegación de servicio]]: aprovechar un fallo, inundar el enlace, agotar las conexiones (inundación de SYN). DDoS: desde muchos equipos.
- [[escuchas|Escuchas]]: capturar paquetes; pasivo, casi indetectable. Defensa: cifrar.
- [[suplantacion|Suplantación]]: IP de origen falsa, remitente falso, DNS falso. Defensa: autenticar.
- [[intermediario|Intermediario]]: el intruso en medio; cifrar no basta sin autenticar.

## Cifrado

- [[cifrado|Cifrado]]: texto en claro, texto cifrado, algoritmo y clave. Kerckhoffs: lo único secreto, la clave.
- [[ataques-al-cifrado|Ataques]]: solo cifrado, texto en claro conocido o elegido; fuerza bruta: 2<sup>*n*</sup> claves, de media la mitad.
- [[cifrado-cesar|César]]: desplazar *k*; 25 claves útiles.
- [[cifrado-monoalfabetico|Monoalfabético]]: una tabla; 26! claves, pero cada letra siempre igual.
- [[analisis-de-frecuencias|Análisis de frecuencias]]: la letra más común del cifrado es probablemente la E o la A.
- [[cifrado-polialfabetico|Polialfabético]] (Vigenère): un desplazamiento por letra de la clave, que se repite.

## Simétrico

- [[cifrado-simetrico|Simétrico]]: la misma clave para cifrar y descifrar; rápido, pero hay que repartir la clave; *n*(*n* − 1)/2 claves para *n* personas.
- [[cifrado-por-bloques|Por bloques]]: bloques fijos, rondas de sustitución y permutación, relleno al final.
- [[aes|DES y AES]]: DES, clave de 56 bits, rota; AES, bloques de 128 y claves de 128, 192 o 256. Un bit más, el doble de tiempo.
- [[modo-ecb|ECB]]: bloques iguales, cifrados iguales.
- [[cbc|CBC]]: c<sub>i</sub> = E(m<sub>i</sub> ⊕ c<sub>i−1</sub>), con un IV al azar que va sin cifrar.
