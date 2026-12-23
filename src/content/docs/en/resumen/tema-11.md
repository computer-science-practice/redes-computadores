---
title: 'Topic 11. Email'
description: Summary of topic 11 of Computer Networks for revision.
sidebar:
  label: '11. Email'
  order: 11
---

## Pieces and path

- [[agente-de-usuario|User agent]]: the mail program; hands to its server and reads its mailbox.
- [[servidor-de-correo|Mail server]]: mailboxes and outgoing queue; always on, retries for days.
- Path: agent → (SMTP) → sender's server → (SMTP) → recipient's server → mailbox → (IMAP or web) → agent.

## SMTP

- [[smtp|SMTP]]: over TCP; 25 between servers, 587 from the agent (with login and TLS). Push, text-based, persistent.
- Commands: `EHLO`, `MAIL FROM`, `RCPT TO` (one per recipient), `DATA` (ends with a line with `.`), `QUIT`. Codes: 2xx fine, 3xx more data, 4xx temporary, 5xx permanent (550: does not exist).
- [[sobre-y-cabeceras|Envelope and headers]]: the envelope (`MAIL FROM`, `RCPT TO`) delivers; the headers (`From`, `To`) are shown. Blind copy: envelope only. `From` can be forged: SPF, DKIM.

## The message

- [[formato-del-mensaje|Format]]: headers (`From`, `To`, `Cc`, `Subject`, `Date`, `Received`), blank line, body.
- [[mime|MIME]]: `Content-Type` (`multipart/mixed` with attachments), base64: 3 bytes → 4 characters; the attachment grows ×4/3.

## Reading

- [[imap|IMAP]]: the mailbox stays on the server; folders and read flags in sync. 993 with TLS. POP3: download and delete.
- [[correo-web|Webmail]]: browser ↔ server over HTTPS; between servers, SMTP.
