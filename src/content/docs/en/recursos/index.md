---
title: Resources
description: "External resources for Computer Networks: open books, documentation and tools to watch packets, make HTTP requests, query DNS and try ciphers."
sidebar:
  order: 0
tableOfContents: false
---

Books, documentation and tools outside this website that are useful for the subject. All are free. Each
one shows its language and the topics where it helps most.

## Open books

- **[Computer Networks: A Systems Approach, Larry Peterson and Bruce Davie](https://book.systemsapproach.org/)**
  · English. The open version (Creative Commons BY 4.0) of one of the books in the references. It covers
  almost the whole subject; it is most useful to go further into the network and transport. Topics 5 to 8.
- **[High Performance Browser Networking, Ilya Grigorik](https://hpbn.co/)** · English. A book you can
  read free on the web, about why a page takes as long as it does: latency, TCP, TLS and HTTP. It is from
  2013, so the TLS part predates TLS 1.3. Topics 3, 8, 10 and 22.

## Documentation

- **[HTTP, MDN Web Docs](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/Overview)** · English
  and Spanish. Mozilla's guide to HTTP: what a message looks like, the methods, the headers and the
  [status codes](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Status), one by one.
  Topics 10, 16 and 17.
- **[RFC Editor](https://www.rfc-editor.org/)** · English. The RFCs from topic 1, in full. For looking
  things up, not for reading cover to cover: for example, [RFC 9110](https://www.rfc-editor.org/rfc/rfc9110)
  defines HTTP and [RFC 8446](https://www.rfc-editor.org/rfc/rfc8446), TLS 1.3. Topics 1, 10 and 22.
- **[Custom Networking, The Java Tutorials](https://docs.oracle.com/javase/tutorial/networking/)**
  · English. Oracle's tutorial on URLs and sockets in Java. It was written for old versions of Java, but
  the socket part still holds. Topic 15.
- **[How Let's Encrypt works](https://letsencrypt.org/how-it-works/)** · English and Spanish. How a
  certification authority checks that a server controls its domain before giving it a certificate, with
  no human involved. Topics 21 and 22.

## Tools

- **[Wireshark](https://www.wireshark.org/)** · English. A free program (GPL) that captures the packets
  going through your network card and shows each header, layer by layer. It must be installed; it has a
  [user's guide](https://www.wireshark.org/docs/wsug_html_chunked/). Topics 4, 8, 10 and 12.
- **[curl](https://curl.se/)** · English. Makes HTTP requests from the terminal; with `curl -v` you see
  the request and response headers, and the TLS handshake. It comes installed on most systems. Topics
  10, 17 and 22.
- **[Dig, Google Admin Toolbox](https://toolbox.googleapps.com/apps/dig/)** · English. DNS queries from
  the browser: type a name, choose the record type (A, AAAA, MX, NS…) and it shows the answer. Topic 12.
- **[CyberChef](https://gchq.github.io/CyberChef/)** · English. Try the Caesar cipher (ROT13), Vigenère,
  AES and digests such as SHA-256 in the browser, chaining operations. Topics 19 to 21.
- **[SSL Server Test, Qualys SSL Labs](https://www.ssllabs.com/ssltest/)** · English. Analyses an HTTPS
  server: which TLS versions it supports, its certificate chain and whether it offers forward secrecy.
  Topic 22.
