---
title: 'Tema 21. Integridad y autenticación'
description: Resumen del tema 21 de Redes de Computadores para repasar.
sidebar:
  label: '21. Integridad y autenticación'
  order: 21
---

## Integridad

- [[funcion-hash|Función resumen]]: tamaño fijo; sentido único; resistente a colisiones; un cambio mínimo lo cambia todo. SHA-256, SHA-3; MD5 y SHA-1, rotas.
- [[mac|MAC]]: H(*m* + *s*) con una clave compartida; HMAC. Integridad y origen, entre los dos.

## Firmas

- [[firma-digital|Firma digital]]: el resumen cifrado con la clave privada; se comprueba con la pública. Ejemplo: privada (55, 27), resumen 13 → firma 7; 7³ mod 55 = 13.
- [[no-repudio|No repudio]]: la firma prueba ante cualquiera quién firmó; un MAC no.

## Certificados

- [[certificado|Certificado]]: nombre + clave pública + emisor + validez, firmado por el emisor. X.509.
- [[autoridad-de-certificacion|Autoridad de certificación]]: CA raíz en el navegador → CA intermedia → servidor. Revocación.

## Autenticación

- [[ataque-de-repeticion|Repetición]]: grabar y reenviar un mensaje bueno, aunque vaya cifrado.
- [[nonce|Nonce]]: desafío al azar, respuesta cifrada o firmada; una respuesta grabada no vale para otro nonce.
