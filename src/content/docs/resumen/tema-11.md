---
title: 'Tema 11. Correo electrónico'
description: Resumen del tema 11 de Redes de Computadores para repasar.
sidebar:
  label: '11. Correo electrónico'
  order: 11
---

## Piezas y camino

- [[agente-de-usuario|Agente de usuario]]: el programa de correo; entrega a su servidor y lee su buzón.
- [[servidor-de-correo|Servidor de correo]]: buzones y cola de salida; siempre encendido, reintenta días.
- Camino: agente → (SMTP) → servidor del remitente → (SMTP) → servidor del destinatario → buzón → (IMAP o web) → agente.

## SMTP

- [[smtp|SMTP]]: sobre TCP; 25 entre servidores, 587 del agente (con usuario y TLS). De empuje, de texto, persistente.
- Órdenes: `EHLO`, `MAIL FROM`, `RCPT TO` (uno por destinatario), `DATA` (acaba con una línea con `.`), `QUIT`. Códigos: 2xx bien, 3xx más datos, 4xx pasajero, 5xx definitivo (550: no existe).
- [[sobre-y-cabeceras|Sobre y cabeceras]]: el sobre (`MAIL FROM`, `RCPT TO`) entrega; las cabeceras (`From`, `To`) se ven. Copia oculta: solo en el sobre. `From` falsificable: SPF, DKIM.

## El mensaje

- [[formato-del-mensaje|Formato]]: cabeceras (`From`, `To`, `Cc`, `Subject`, `Date`, `Received`), línea en blanco, cuerpo.
- [[mime|MIME]]: `Content-Type` (`multipart/mixed` con adjuntos), base64: 3 bytes → 4 caracteres; el adjunto crece ×4/3.

## Leer

- [[imap|IMAP]]: el buzón se queda en el servidor; carpetas y leídos sincronizados. 993 con TLS. POP3: descarga y borra.
- [[correo-web|Correo web]]: navegador ↔ servidor por HTTPS; entre servidores, SMTP.
